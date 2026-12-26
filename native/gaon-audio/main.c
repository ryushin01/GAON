/*
 * GAON 비트 퍼펙트 재생기입니다. Electron 메인 프로세스가 실행하며, 표준 입력으로 명령을 받고
 * 표준 출력으로 JSON 이벤트를 한 줄씩 보냅니다.
 *
 *   load <경로> | next [경로] | play | pause | seek <초> | stop | quit
 *
 * 운영체제 믹서를 거치지 않도록 macOS는 hog 모드와 장치 샘플레이트 변경 후 HAL에 직접 쓰고, Windows는
 * 곡의 형식으로 WASAPI 독점 모드를 엽니다. 조건이 맞지 않으면 재생은 하되 bitPerfect=false와 이유를 알립니다.
 *
 * next로 다음 곡을 미리 알려 두면, 형식(샘플레이트, 채널, 비트 수)이 같을 때 지금 곡의 끝에 바로 이어 붙여
 * 장치를 다시 열지 않고 끊김 없이 재생합니다(갭리스). 다음 곡이 들리기 시작하면 advanced를 알립니다.
 * 형식이 다르면 지금처럼 ended를 알리고, 화면이 다음 곡을 불러옵니다.
 *
 *   --verify <파일> <출력> <형식> [다음 파일]  실제 콜백으로 장치에 쓸 버퍼를 만들어 PCM으로 되돌려 저장합니다.
 *                                              다음 파일을 주면 재생과 같은 길로 이어 붙입니다.
 *   --backend null                            소리 장치가 없는 환경에서 시험합니다.
 */
#ifdef _WIN32
#define COBJMACROS
#include <windows.h>
#include <objbase.h>
#include <mmdeviceapi.h>
#include <audioclient.h>
#include <avrt.h>
#include <mmreg.h>
#ifndef E_NOTFOUND
#define E_NOTFOUND HRESULT_FROM_WIN32(ERROR_NOT_FOUND)
#endif
#endif

#define MA_NO_ENCODING
#define MA_NO_GENERATION
#define MA_NO_MP3
#define MA_NO_WAV
#define MA_NO_VORBIS
#define MINIAUDIO_IMPLEMENTATION
#include "../vendor/miniaudio.h"

#include <signal.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#ifdef _WIN32
#include <windows.h>
typedef HANDLE thread_t;
static void thread_start(thread_t *t, DWORD(WINAPI *fn)(LPVOID)) { *t = CreateThread(NULL, 0, fn, NULL, 0, NULL); }
#define THREAD_FN(name) static DWORD WINAPI name(LPVOID unused)
#define THREAD_RET return 0
static void sleep_ms(unsigned ms) { Sleep(ms); }
#else
#include <pthread.h>
#include <unistd.h>
typedef pthread_t thread_t;
static void thread_start(thread_t *t, void *(*fn)(void *)) { pthread_create(t, NULL, fn, NULL); }
#define THREAD_FN(name) static void *name(void *unused)
#define THREAD_RET return NULL
static void sleep_ms(unsigned ms) { usleep(ms * 1000); }
#endif

#ifdef __APPLE__
#include <CoreAudio/CoreAudio.h>
#endif

#define RING_SECONDS 2
#define CHUNK_FRAMES 4096
/* 상태 스레드가 곡의 끝과 다음 곡으로 넘어간 것을 확인하는 간격과, 재생 위치를 알리는 간격입니다. */
#define TICK_MS 20
#define STATUS_TICKS 12
#define NO_CUT ((ma_uint64)-1)

static ma_context g_context;
static ma_bool32 g_nullBackend = MA_FALSE;
static ma_mutex g_outputLock; /* 표준 출력 */
static ma_mutex g_stateLock;  /* 디코더와 장치 상태 */

static ma_device g_device;
static ma_bool32 g_deviceOpen = MA_FALSE;
static ma_pcm_rb g_ring;
static ma_bool32 g_ringReady = MA_FALSE;

/* 지금 들리는 곡입니다. 재생 위치와 형식은 이 곡 기준입니다. */
static ma_dr_flac *g_flac = NULL;
/* 지금 곡 다음에 이어 재생할 곡입니다(next 명령). */
static ma_dr_flac *g_next = NULL;
/* 다음 곡의 파일 이름입니다. advanced 이벤트로 알려, 화면이 어느 곡으로 넘어갔는지 확인합니다. */
static char g_nextName[256] = "";
/* 디코더 스레드가 링에 쓰는 곡입니다. 지금 곡이거나, 이어 붙인 다음 곡이거나, 버린 뒤에는 NULL입니다. */
static ma_dr_flac *g_reading = NULL;
/* 디코더가 다음 곡을 지금 곡 뒤에 이어 붙였습니다. 아직 들리기 전일 수 있습니다. */
static ma_bool32 g_joined = MA_FALSE;
/* 위치는 모두 링을 비운 뒤(불러오기, 위치 이동) 센 프레임 수입니다. */
static ma_uint64 g_framesWritten = 0; /* 디코더가 링에 쓴 프레임 */
static ma_uint64 g_joinAt = 0;        /* 다음 곡을 이어 붙인 곳 */
static ma_uint64 g_trackStart = 0;    /* 지금 곡이 들리기 시작한 곳 */
/* 장치 콜백은 여기까지만 읽습니다. 이어 붙인 곡을 버릴 때 그 앞에서 끊습니다. */
static volatile ma_uint64 g_cutAt = NO_CUT;

static volatile ma_bool32 g_playing = MA_FALSE;
static volatile ma_bool32 g_decodedAll = MA_FALSE;
static volatile ma_bool32 g_endedPending = MA_FALSE;
static volatile ma_bool32 g_quit = MA_FALSE;
static volatile ma_uint64 g_framesPlayed = 0; /* 장치 콜백이 링에서 읽은 프레임 */
static volatile ma_uint64 g_underruns = 0;
static ma_uint64 g_baseFrame = 0; /* 지금 곡에서 링을 비운 위치(위치 이동한 곳) */

/* ---------- 출력 ---------- */

static void emit(const char *fmt, ...) {
    va_list args;
    ma_mutex_lock(&g_outputLock);
    va_start(args, fmt);
    vprintf(fmt, args);
    va_end(args);
    putchar('\n');
    fflush(stdout);
    ma_mutex_unlock(&g_outputLock);
}

static void emit_error(const char *message) { emit("{\"event\":\"error\",\"message\":\"%s\"}", message); }

/* ---------- 샘플 변환 ---------- */

/* dr_flac은 샘플을 s32의 위쪽 비트에 맞춰 줍니다. 24비트 이하 값은 float32 가수에 그대로 들어가 손실이 없습니다. */
static void write_samples(const ma_int32 *in, void *out, ma_uint64 samples, ma_format format) {
    ma_uint64 i;
    switch (format) {
    case ma_format_s32:
        memcpy(out, in, (size_t)samples * 4);
        break;
    case ma_format_s24: {
        ma_uint8 *b = (ma_uint8 *)out;
        for (i = 0; i < samples; i += 1) {
            ma_uint32 v = (ma_uint32)in[i];
            b[i * 3 + 0] = (ma_uint8)(v >> 8);
            b[i * 3 + 1] = (ma_uint8)(v >> 16);
            b[i * 3 + 2] = (ma_uint8)(v >> 24);
        }
        break;
    }
    case ma_format_s16: {
        ma_int16 *s = (ma_int16 *)out;
        for (i = 0; i < samples; i += 1) s[i] = (ma_int16)(in[i] >> 16);
        break;
    }
    case ma_format_f32: {
        float *f = (float *)out;
        for (i = 0; i < samples; i += 1) f[i] = (float)((double)in[i] / 2147483648.0);
        break;
    }
    default:
        memset(out, 0, (size_t)samples * ma_get_bytes_per_sample(format));
    }
}

/* 이 비트 수를 해당 형식에 넣어도 값이 그대로인지 봅니다. */
static ma_bool32 format_holds(ma_format format, ma_uint32 bits) {
    switch (format) {
    case ma_format_s32: return MA_TRUE;
    case ma_format_f32: return bits <= 24;
    case ma_format_s24: return bits <= 24;
    case ma_format_s16: return bits <= 16;
    default: return MA_FALSE;
    }
}

static const char *format_name(ma_format format) {
    switch (format) {
    case ma_format_s32: return "s32";
    case ma_format_f32: return "f32";
    case ma_format_s24: return "s24";
    case ma_format_s16: return "s16";
    case ma_format_u8: return "u8";
    default: return "unknown";
    }
}

/* ---------- 음량 ---------- */

/* 화면이 고른 음량(0~1, 이미 귀에 맞춘 배율)입니다. 1이면 샘플을 건드리지 않아 비트 퍼펙트가 그대로입니다. */
static volatile double g_gain = 1.0;
/* 지금 내보내는 배율입니다. 장치 콜백만 씁니다. 한 번에 바꾸면 "툭" 소리가 나서 목표까지 조금씩 옮깁니다. */
static double g_gainNow = 1.0;
/* 0에서 1까지 옮기는 프레임 수입니다(48kHz에서 20ms, 192kHz에서 5ms). */
#define GAIN_RAMP_FRAMES 960

static void apply_gain(ma_int32 *samples, ma_uint32 frames, ma_uint32 channels) {
    double target = g_gain;
    double step = 1.0 / GAIN_RAMP_FRAMES;
    ma_uint32 i, c;
    if (g_gainNow == 1.0 && target == 1.0) return;
    for (i = 0; i < frames; i += 1) {
        if (g_gainNow < target) g_gainNow = g_gainNow + step < target ? g_gainNow + step : target;
        else if (g_gainNow > target) g_gainNow = g_gainNow - step > target ? g_gainNow - step : target;
        if (g_gainNow == 1.0) continue;
        for (c = 0; c < channels; c += 1) {
            samples[i * channels + c] = (ma_int32)((double)samples[i * channels + c] * g_gainNow);
        }
    }
}

static void cmd_volume(double gain) {
    /* 숫자가 아니거나(NaN) 범위를 벗어나면 받지 않습니다. */
    if (gain >= 0.0 && gain <= 1.0) g_gain = gain;
}

/* ---------- 장치 콜백 ---------- */

static void fill_output(void *output, ma_uint32 frameCount, ma_uint32 channels, ma_format format) {
    ma_uint32 bytesPerFrame = ma_get_bytes_per_frame(format, channels);
    ma_uint8 *cursor = (ma_uint8 *)output;
    ma_uint32 remaining = frameCount;

    while (remaining > 0 && g_ringReady) {
        ma_uint32 available = remaining;
        void *read = NULL;
        ma_uint64 cut = g_cutAt;
        if (cut != NO_CUT) {
            /* 이어 붙였다가 버린 곡은 읽지 않습니다. 끊은 뒤에는 링을 건드리지 않아, 상태 스레드가 링을 비울 수 있습니다. */
            if (g_framesPlayed >= cut) break;
            if ((ma_uint64)available > cut - g_framesPlayed) available = (ma_uint32)(cut - g_framesPlayed);
        }
        if (ma_pcm_rb_acquire_read(&g_ring, &available, &read) != MA_SUCCESS || available == 0) break;
        /* 읽기로 받은 구간은 돌려주기 전까지 이 스레드의 것이라 제자리에서 바꿔도 됩니다. */
        apply_gain((ma_int32 *)read, available, channels);
        write_samples((const ma_int32 *)read, cursor, (ma_uint64)available * channels, format);
        ma_pcm_rb_commit_read(&g_ring, available);
        cursor += (size_t)available * bytesPerFrame;
        remaining -= available;
        g_framesPlayed += available;
    }
    if (remaining > 0) {
        memset(cursor, 0, (size_t)remaining * bytesPerFrame);
        if (g_decodedAll) g_endedPending = MA_TRUE;
        else if (g_playing) g_underruns += 1;
    }
}

static void data_callback(ma_device *device, void *output, const void *input, ma_uint32 frameCount) {
    (void)input;
    fill_output(output, frameCount, device->playback.channels, device->playback.format);
}

#ifdef _WIN32
#include "wasapi.inc.h"
#endif

/* ---------- 장치 준비 (macOS) ---------- */

#ifdef __APPLE__
static AudioObjectID g_macDevice = kAudioObjectUnknown;
static Float64 g_macOriginalRate = 0;
static ma_bool32 g_macHogged = MA_FALSE;

static AudioObjectPropertyAddress mac_addr(AudioObjectPropertySelector selector) {
    AudioObjectPropertyAddress a = {selector, kAudioObjectPropertyScopeGlobal, kAudioObjectPropertyElementMain};
    return a;
}

static ma_bool32 mac_rate_available(AudioObjectID device, Float64 rate) {
    AudioObjectPropertyAddress a = mac_addr(kAudioDevicePropertyAvailableNominalSampleRates);
    AudioValueRange ranges[64];
    UInt32 size = sizeof(ranges);
    UInt32 i;
    if (AudioObjectGetPropertyData(device, &a, 0, NULL, &size, ranges) != noErr) return MA_FALSE;
    for (i = 0; i < size / sizeof(AudioValueRange); i += 1) {
        if (rate >= ranges[i].mMinimum && rate <= ranges[i].mMaximum) return MA_TRUE;
    }
    return MA_FALSE;
}

static Float64 mac_current_rate(AudioObjectID device) {
    AudioObjectPropertyAddress a = mac_addr(kAudioDevicePropertyNominalSampleRate);
    Float64 rate = 0;
    UInt32 size = sizeof(rate);
    AudioObjectGetPropertyData(device, &a, 0, NULL, &size, &rate);
    return rate;
}

/* 장치 샘플레이트 변경은 비동기로 끝나므로 바뀔 때까지 기다립니다. */
static ma_bool32 mac_set_rate(AudioObjectID device, Float64 rate) {
    AudioObjectPropertyAddress a = mac_addr(kAudioDevicePropertyNominalSampleRate);
    int i;
    if (mac_current_rate(device) == rate) return MA_TRUE;
    if (AudioObjectSetPropertyData(device, &a, 0, NULL, sizeof(rate), &rate) != noErr) return MA_FALSE;
    for (i = 0; i < 100; i += 1) {
        if (mac_current_rate(device) == rate) return MA_TRUE;
        sleep_ms(10);
    }
    return MA_FALSE;
}

/* hog 소유자를 확인한 뒤에만 바꿉니다. 다른 앱이 쥔 장치를 건드리지 않습니다. */
static ma_bool32 mac_hog(AudioObjectID device, ma_bool32 take) {
    AudioObjectPropertyAddress a = mac_addr(kAudioDevicePropertyHogMode);
    pid_t owner = -1;
    UInt32 size = sizeof(owner);
    pid_t self = getpid();
    if (AudioObjectGetPropertyData(device, &a, 0, NULL, &size, &owner) != noErr) return MA_FALSE;
    if (take) {
        if (owner == self) return MA_TRUE;
        if (owner != -1) return MA_FALSE;
        owner = self;
    } else {
        if (owner != self) return MA_TRUE;
        owner = -1;
    }
    if (AudioObjectSetPropertyData(device, &a, 0, NULL, sizeof(owner), &owner) != noErr) return MA_FALSE;
    size = sizeof(owner);
    AudioObjectGetPropertyData(device, &a, 0, NULL, &size, &owner);
    return take ? owner == self : owner == -1;
}

static void mac_close_hal(void);

static void mac_release(void) {
    if (g_macDevice == kAudioObjectUnknown) return;
    mac_close_hal();
    if (g_macHogged) mac_hog(g_macDevice, MA_FALSE);
    g_macHogged = MA_FALSE;
    /* 다른 앱이 쓰도록 원래 샘플레이트로 되돌립니다. */
    if (g_macOriginalRate > 0) mac_set_rate(g_macDevice, g_macOriginalRate);
    g_macOriginalRate = 0;
    g_macDevice = kAudioObjectUnknown;
}

static AudioDeviceIOProcID g_macIoProc = NULL;
static ma_uint32 g_macChannels = 0;
static ma_uint32 g_macPhysicalBits = 0;
static ma_uint32 g_macRate = 0;

static OSStatus mac_io_proc(AudioObjectID device, const AudioTimeStamp *now, const AudioBufferList *in, const AudioTimeStamp *inTime,
                            AudioBufferList *out, const AudioTimeStamp *outTime, void *user) {
    (void)device; (void)now; (void)in; (void)inTime; (void)outTime; (void)user;
    if (out->mNumberBuffers > 0 && g_macChannels > 0) {
        AudioBuffer *buffer = &out->mBuffers[0];
        fill_output(buffer->mData, buffer->mDataByteSize / (g_macChannels * 4), g_macChannels, ma_format_f32);
    }
    return noErr;
}

/* 믹서와 변환기를 거치지 않도록 HAL의 IOProc에 직접 씁니다. 성공하면 NULL을 돌려줍니다. */
static const char *mac_open_hal(void) {
    AudioObjectPropertyAddress a = {kAudioDevicePropertyStreams, kAudioObjectPropertyScopeOutput, kAudioObjectPropertyElementMain};
    AudioStreamID streams[16];
    UInt32 size = sizeof(streams);
    AudioStreamBasicDescription virtualFormat, physicalFormat;

    if (AudioObjectGetPropertyData(g_macDevice, &a, 0, NULL, &size, streams) != noErr || size < sizeof(AudioStreamID)) return "no_output_stream";
    a.mScope = kAudioObjectPropertyScopeGlobal;
    a.mSelector = kAudioStreamPropertyVirtualFormat;
    size = sizeof(virtualFormat);
    if (AudioObjectGetPropertyData(streams[0], &a, 0, NULL, &size, &virtualFormat) != noErr) return "no_stream_format";
    if (virtualFormat.mFormatID != kAudioFormatLinearPCM || !(virtualFormat.mFormatFlags & kAudioFormatFlagIsFloat) ||
        virtualFormat.mBitsPerChannel != 32 || (virtualFormat.mFormatFlags & kAudioFormatFlagIsNonInterleaved)) return "format_converted";
    if (virtualFormat.mChannelsPerFrame != g_flac->channels) return "channels_converted";
    if ((ma_uint32)virtualFormat.mSampleRate != g_flac->sampleRate) return "rate_converted";

    a.mSelector = kAudioStreamPropertyPhysicalFormat;
    size = sizeof(physicalFormat);
    if (AudioObjectGetPropertyData(streams[0], &a, 0, NULL, &size, &physicalFormat) != noErr) return "no_stream_format";
    g_macPhysicalBits = physicalFormat.mBitsPerChannel;
    /* IOProc는 float32로 씁니다. 24비트를 넘는 값은 정확히 담지 못합니다. */
    if (g_macPhysicalBits < g_flac->bitsPerSample || !format_holds(ma_format_f32, g_flac->bitsPerSample)) return "format_truncated";

    g_macChannels = virtualFormat.mChannelsPerFrame;
    g_macRate = (ma_uint32)virtualFormat.mSampleRate;
    if (AudioDeviceCreateIOProcID(g_macDevice, mac_io_proc, NULL, &g_macIoProc) != noErr) return "ioproc_failed";
    return NULL;
}

static void mac_close_hal(void) {
    if (!g_macIoProc) return;
    AudioDeviceStop(g_macDevice, g_macIoProc);
    AudioDeviceDestroyIOProcID(g_macDevice, g_macIoProc);
    g_macIoProc = NULL;
}

/* 내장 스피커인지 봅니다. 유선 이어폰 단자도 내장 장치지만 소리가 나가는 곳(data source)이 'hdpn'이라 구분됩니다. */
static ma_bool32 mac_is_speaker(AudioObjectID device) {
    AudioObjectPropertyAddress a = {kAudioDevicePropertyDataSource, kAudioObjectPropertyScopeOutput, kAudioObjectPropertyElementMain};
    UInt32 source = 0;
    UInt32 size = sizeof(source);
    return AudioObjectGetPropertyData(device, &a, 0, NULL, &size, &source) == noErr && source == 'ispk';
}

/* macOS가 음량을 바꿀 수 있는 장치인지 봅니다(내장 스피커, 이어폰 단자, 음량 조절이 되는 DAC). */
static ma_bool32 mac_volume_settable(AudioObjectID device) {
    AudioObjectPropertyAddress a = {'vmvc', kAudioObjectPropertyScopeOutput, kAudioObjectPropertyElementMain}; /* 주 음량 */
    Boolean settable = 0;
    return AudioObjectHasProperty(device, &a) && AudioObjectIsPropertySettable(device, &a, &settable) == noErr && settable;
}

/* 성공하면 NULL, 실패하면 이유를 돌려줍니다. 실패하면 장치를 쥐지 않습니다. */
static const char *mac_prepare(Float64 rate) {
    AudioObjectPropertyAddress a = mac_addr(kAudioHardwarePropertyDefaultOutputDevice);
    AudioObjectID device = kAudioObjectUnknown;
    UInt32 size = sizeof(device);
    if (AudioObjectGetPropertyData(kAudioObjectSystemObject, &a, 0, NULL, &size, &device) != noErr) return "default_device";
    g_macDevice = device;
    if (g_macOriginalRate == 0) g_macOriginalRate = mac_current_rate(device);
    if (!mac_rate_available(device, rate)) return "rate_unsupported";
    /*
     * 장치를 쥐면(hog) macOS가 음량을 다루지 못해 음량 키가 듣지 않습니다. 음량을 바꿀 수 있는 장치는 쥐지 않고,
     * 샘플레이트만 곡에 맞춰 HAL에 직접 씁니다. 변환을 거치지 않는 것은 같고, 다른 앱이 소리를 내면 섞입니다.
     * 음량 조절이 없는 장치는 음량 키가 원래 듣지 않으므로 쥡니다.
     */
    if (mac_volume_settable(device)) {
        AudioObjectPropertyAddress hog = mac_addr(kAudioDevicePropertyHogMode);
        pid_t owner = -1;
        size = sizeof(owner);
        if (AudioObjectGetPropertyData(device, &hog, 0, NULL, &size, &owner) == noErr && owner != -1 && owner != getpid()) return "device_busy";
    } else {
        g_macHogged = mac_hog(device, MA_TRUE);
        if (!g_macHogged) return "device_busy";
    }
    if (!mac_set_rate(device, rate)) {
        if (g_macHogged) mac_hog(device, MA_FALSE);
        g_macHogged = MA_FALSE;
        return "rate_change_failed";
    }
    return NULL;
}
#endif

/* ---------- 장치 열기와 닫기 ---------- */

/* miniaudio 장치를 썼는지 표시합니다. macOS 독점 출력은 HAL에 직접 씁니다. */
static ma_bool32 g_usesMiniaudio = MA_FALSE;

static void close_device(void) {
#ifdef __APPLE__
    mac_release();
#endif
#ifdef _WIN32
    wasapi_stop();
#endif
    if (g_deviceOpen && g_usesMiniaudio) ma_device_uninit(&g_device);
    g_usesMiniaudio = MA_FALSE;
    g_deviceOpen = MA_FALSE;
}

static ma_bool32 output_start(void) {
#ifdef __APPLE__
    if (g_macIoProc) return AudioDeviceStart(g_macDevice, g_macIoProc) == noErr;
#endif
#ifdef _WIN32
    if (!g_usesMiniaudio) {
        if (g_wasRunning) return MA_TRUE;
        return wasapi_start(g_flac->channels, g_flac->sampleRate, g_flac->bitsPerSample) == NULL;
    }
#endif
    return ma_device_start(&g_device) == MA_SUCCESS;
}

static void output_stop(void) {
#ifdef __APPLE__
    if (g_macIoProc) {
        AudioDeviceStop(g_macDevice, g_macIoProc);
        return;
    }
#endif
#ifdef _WIN32
    if (!g_usesMiniaudio) {
        wasapi_stop();
        return;
    }
#endif
    ma_device_stop(&g_device);
}

static ma_result init_device(ma_format format, ma_share_mode share) {
    ma_device_config config = ma_device_config_init(ma_device_type_playback);
    config.playback.format = format;
    config.playback.channels = g_flac->channels;
    config.playback.shareMode = share;
    config.sampleRate = g_flac->sampleRate;
    config.dataCallback = data_callback;
    config.noClip = MA_TRUE;
    config.noPreSilencedOutputBuffer = MA_TRUE;
    config.performanceProfile = ma_performance_profile_conservative;
    /* 공유 모드에서 시스템 출력 설정을 바꾸지 않습니다. 샘플레이트는 독점으로 쥔 뒤에만 직접 바꿉니다. */
    config.coreaudio.allowNominalSampleRateChange = MA_FALSE;
    return ma_device_init(&g_context, &config, &g_device);
}

static ma_bool32 open_device(void) {
    const char *reason = NULL;
    /* direct: 믹서의 변환 없이 장치에 바로 씁니다. exclusive: 거기에 더해 장치를 혼자 씁니다. */
    ma_bool32 direct = MA_FALSE;
    ma_bool32 exclusive = MA_FALSE;
    ma_uint32 deviceRate, deviceChannels;
    const char *deviceFormat;

    if (g_deviceOpen) return MA_TRUE;
    if (g_nullBackend) {
        reason = "simulated";
    } else {
#ifdef __APPLE__
        reason = mac_prepare((Float64)g_flac->sampleRate);
        if (!reason) reason = mac_open_hal();
        if (!reason) {
            direct = MA_TRUE;
            exclusive = g_macHogged;
            /* 스피커는 소리를 스스로 가공해, 그대로 보내도 비트 퍼펙트라고 하지 않습니다. */
            if (mac_is_speaker(g_macDevice)) reason = "builtin_output";
        } else mac_release();
#else
#ifdef _WIN32
        reason = wasapi_start(g_flac->channels, g_flac->sampleRate, g_flac->bitsPerSample);
        if (!reason) direct = exclusive = MA_TRUE;
#else
        reason = "exclusive_unavailable";
#endif
#endif
    }
    if (!direct) {
        /* 독점이 안 되면 공유 모드로라도 재생하고, 비트 퍼펙트가 아니라고 알립니다. */
        if (init_device(ma_format_s32, ma_share_mode_shared) != MA_SUCCESS) {
            emit_error("device_open_failed");
            return MA_FALSE;
        }
        g_usesMiniaudio = MA_TRUE;
    }
    g_deviceOpen = MA_TRUE;
#ifdef __APPLE__
    if (direct) {
        deviceRate = g_macRate;
        deviceChannels = g_macChannels;
        deviceFormat = "f32";
    } else
#endif
#ifdef _WIN32
    if (direct) {
        deviceRate = g_wasRate;
        deviceChannels = g_wasChannels;
        deviceFormat = g_wasFormatName;
    } else
#endif
    {
        deviceRate = g_device.playback.internalSampleRate;
        deviceChannels = g_device.playback.internalChannels;
        deviceFormat = format_name(g_device.playback.internalFormat);
    }
    emit("{\"event\":\"output\",\"bitPerfect\":%s,\"reason\":\"%s\",\"backend\":\"%s\",\"exclusive\":%s,"
         "\"fileRate\":%u,\"fileBits\":%u,\"fileChannels\":%u,\"deviceRate\":%u,\"deviceFormat\":\"%s\",\"deviceChannels\":%u}",
         reason ? "false" : "true", reason ? reason : "", ma_get_backend_name(g_context.backend), exclusive ? "true" : "false",
         g_flac->sampleRate, g_flac->bitsPerSample, g_flac->channels, deviceRate, deviceFormat, deviceChannels);
    return MA_TRUE;
}

/* ---------- 곡 이어 붙이기 ---------- */

static ma_bool32 same_format(const ma_dr_flac *a, const ma_dr_flac *b) {
    return a && b && a->sampleRate == b->sampleRate && a->channels == b->channels && a->bitsPerSample == b->bitsPerSample;
}

/* 다음 곡의 파일 이름을 JSON에 그대로 쓸 수 있는 글자로만 남깁니다. 앱은 해시 이름(0-9a-f.flac)만 넘깁니다. */
static void remember_next_name(const char *path) {
    const char *base = path;
    const char *p;
    size_t n = 0;
    for (p = path; *p; p += 1) {
        if (*p == '/' || *p == '\\') base = p + 1;
    }
    for (p = base; *p && n + 1 < sizeof(g_nextName); p += 1) {
        unsigned char c = (unsigned char)*p;
        if (c >= 0x20 && c != '"' && c != '\\') g_nextName[n++] = (char)c;
    }
    g_nextName[n] = '\0';
}

/*
 * 지금 곡을 끝까지 읽었으면, 형식이 같은 다음 곡을 링에서 바로 이어 읽게 합니다. 장치는 그대로라 곡 사이가 끊기지 않습니다.
 * 형식이 다르면 장치를 다시 열어야 하므로 이어 붙이지 않습니다. g_stateLock을 잡고 부릅니다.
 */
static ma_bool32 join_next(void) {
    if (g_joined || g_cutAt != NO_CUT || !same_format(g_flac, g_next)) return MA_FALSE;
    g_reading = g_next;
    g_joined = MA_TRUE;
    g_joinAt = g_framesWritten;
    g_decodedAll = MA_FALSE;
    g_endedPending = MA_FALSE;
    return MA_TRUE;
}

/* 이어 붙인 곡이 들리기 시작했으면 그 곡을 지금 곡으로 삼고 알립니다. g_stateLock을 잡고 부릅니다. */
static void check_advance(void) {
    if (!g_joined || g_framesPlayed < g_joinAt) return;
    ma_dr_flac_close(g_flac);
    g_flac = g_next;
    g_next = NULL;
    g_joined = MA_FALSE;
    g_trackStart = g_joinAt;
    g_baseFrame = 0;
    emit("{\"event\":\"advanced\",\"file\":\"%s\",\"duration\":%.3f,\"rate\":%u,\"bits\":%u,\"channels\":%u}", g_nextName,
         (double)g_flac->totalPCMFrameCount / (double)g_flac->sampleRate, g_flac->sampleRate, g_flac->bitsPerSample, g_flac->channels);
    g_nextName[0] = '\0';
}

/* ---------- 디코더 스레드 ---------- */

/* 링에 빈자리가 있으면 읽는 곡을 풀어 씁니다. 곡 끝이면 다음 곡을 이어 붙입니다. 할 일이 더 있으면 참입니다. */
static ma_bool32 decode_step(void) {
    ma_uint32 want;
    void *write = NULL;
    ma_uint64 got;
    if (!g_reading || !g_ringReady || g_decodedAll) return MA_FALSE;
    want = ma_pcm_rb_available_write(&g_ring);
    if (want > CHUNK_FRAMES) want = CHUNK_FRAMES;
    if (want == 0 || ma_pcm_rb_acquire_write(&g_ring, &want, &write) != MA_SUCCESS || want == 0) return MA_FALSE;
    got = ma_dr_flac_read_pcm_frames_s32(g_reading, want, (ma_int32 *)write);
    ma_pcm_rb_commit_write(&g_ring, (ma_uint32)got);
    g_framesWritten += got;
    if (got > 0) return MA_TRUE;
    if (join_next()) return MA_TRUE;
    g_decodedAll = MA_TRUE;
    return MA_FALSE;
}

THREAD_FN(decoder_thread) {
    (void)unused;
    while (!g_quit) {
        ma_bool32 more;
        ma_mutex_lock(&g_stateLock);
        more = decode_step();
        ma_mutex_unlock(&g_stateLock);
        if (!more) sleep_ms(5);
    }
    THREAD_RET;
}

/*
 * 장치 콜백이 링을 다 읽었습니다. 끊었던 곡이 있으면 링을 비우고, 다음 곡을 이어 붙일 수 있으면 장치를 그대로 두고 이어 갑니다.
 * 아니면 장치를 놓고 끝났다고 알립니다. g_stateLock을 잡고 부릅니다.
 */
static void finish_track(void) {
    g_endedPending = MA_FALSE;
    /* 그사이 다음 곡을 이어 붙였으면 끝난 것이 아닙니다. */
    if (!g_decodedAll) return;
    if (g_cutAt != NO_CUT) {
        /* 콜백은 끊은 곳에서 링을 읽지 않으므로 지금 비워도 됩니다. */
        ma_pcm_rb_reset(&g_ring);
        g_framesWritten = g_framesPlayed;
        g_cutAt = NO_CUT;
    }
    if (join_next()) return;
    g_playing = MA_FALSE;
    close_device();
    emit("{\"event\":\"ended\"}");
}

THREAD_FN(status_thread) {
    int ticks = 0;
    (void)unused;
    while (!g_quit) {
        sleep_ms(TICK_MS);
        ma_mutex_lock(&g_stateLock);
#ifdef _WIN32
        if (g_wasLost) {
            g_wasLost = MA_FALSE;
            g_playing = MA_FALSE;
            close_device();
        }
#endif
        check_advance();
        ticks += 1;
        if (g_flac && ticks >= STATUS_TICKS) {
            double rate = (double)g_flac->sampleRate;
            ma_uint64 frame = g_baseFrame + (g_framesPlayed - g_trackStart);
            ticks = 0;
            emit("{\"event\":\"status\",\"playing\":%s,\"time\":%.3f,\"duration\":%.3f,\"underruns\":%llu}",
                 g_playing ? "true" : "false", (double)frame / rate, (double)g_flac->totalPCMFrameCount / rate,
                 (unsigned long long)g_underruns);
        }
        if (g_flac && g_endedPending && g_playing) finish_track();
        ma_mutex_unlock(&g_stateLock);
    }
    THREAD_RET;
}

/* ---------- 명령 ---------- */

static void reset_position(ma_uint64 frame) {
    ma_pcm_rb_reset(&g_ring);
    g_baseFrame = frame;
    g_framesPlayed = 0;
    g_framesWritten = 0;
    g_trackStart = 0;
    g_cutAt = NO_CUT;
    g_decodedAll = MA_FALSE;
    g_endedPending = MA_FALSE;
}

static void cmd_stop(void) {
    g_playing = MA_FALSE;
    close_device();
    if (g_ringReady) {
        ma_pcm_rb_uninit(&g_ring);
        g_ringReady = MA_FALSE;
    }
    if (g_next) {
        ma_dr_flac_close(g_next);
        g_next = NULL;
    }
    if (g_flac) {
        ma_dr_flac_close(g_flac);
        g_flac = NULL;
    }
    g_reading = NULL;
    g_joined = MA_FALSE;
    g_cutAt = NO_CUT;
    g_nextName[0] = '\0';
}

static ma_dr_flac *open_flac(const char *path) {
#ifdef _WIN32
    wchar_t wide[4096];
    if (MultiByteToWideChar(CP_UTF8, 0, path, -1, wide, 4096) == 0) return NULL;
    return ma_dr_flac_open_file_w(wide, NULL);
#else
    return ma_dr_flac_open_file(path, NULL);
#endif
}

static void cmd_load(const char *path) {
    ma_dr_flac *flac = open_flac(path);
    if (!flac) {
        emit_error("not_flac");
        return;
    }
    ma_mutex_lock(&g_stateLock);
    cmd_stop();
    g_flac = flac;
    if (ma_pcm_rb_init(ma_format_s32, flac->channels, flac->sampleRate * RING_SECONDS, NULL, NULL, &g_ring) != MA_SUCCESS) {
        ma_dr_flac_close(flac);
        g_flac = NULL;
        ma_mutex_unlock(&g_stateLock);
        emit_error("out_of_memory");
        return;
    }
    g_ringReady = MA_TRUE;
    g_reading = flac;
    reset_position(0);
    g_underruns = 0;
    emit("{\"event\":\"loaded\",\"duration\":%.3f,\"rate\":%u,\"bits\":%u,\"channels\":%u}",
         (double)flac->totalPCMFrameCount / (double)flac->sampleRate, flac->sampleRate, flac->bitsPerSample, flac->channels);
    ma_mutex_unlock(&g_stateLock);
}

/*
 * 지금 곡 다음에 재생할 곡을 정합니다. 경로가 없으면 지웁니다. 열지 못한 곡은 없는 것으로 두어,
 * 지금 곡이 끝나면 ended를 알리고 화면이 다음 곡을 직접 불러오게 합니다.
 */
static void cmd_next(const char *path) {
    ma_dr_flac *flac = *path ? open_flac(path) : NULL;
    ma_mutex_lock(&g_stateLock);
    /* 이미 다음 곡이 들리기 시작했으면 먼저 알려, 이 명령이 그 곡 뒤의 곡을 정하게 합니다. */
    check_advance();
    if (g_joined) {
        /* 이어 붙인 곡이 바뀌었습니다. 이어 붙인 곳에서 끊고 그 뒤에 쓴 곡은 버립니다. */
        g_cutAt = g_joinAt;
        g_joined = MA_FALSE;
        g_reading = NULL;
        g_decodedAll = MA_TRUE;
    }
    if (g_next) ma_dr_flac_close(g_next);
    g_next = flac;
    if (flac) remember_next_name(path);
    else g_nextName[0] = '\0';
    /* 지금 곡을 이미 다 읽었으면 바로 이어 붙입니다. 링이 아직 비지 않았으면 끊김 없이 이어집니다. */
    if (g_flac && g_decodedAll) join_next();
    ma_mutex_unlock(&g_stateLock);
}

static void cmd_play(void) {
    ma_mutex_lock(&g_stateLock);
    if (g_flac && open_device()) {
        if (output_start()) g_playing = MA_TRUE;
        else emit_error("device_start_failed");
    }
    ma_mutex_unlock(&g_stateLock);
}

/* 멈춘 동안 다른 앱의 소리를 막지 않도록 장치를 놓아 줍니다. */
static void cmd_pause(void) {
    ma_mutex_lock(&g_stateLock);
    g_playing = MA_FALSE;
    close_device();
    ma_mutex_unlock(&g_stateLock);
}

static void cmd_seek(double seconds) {
    ma_uint64 frame;
    ma_bool32 wasPlaying;
    ma_mutex_lock(&g_stateLock);
    if (!g_flac) {
        ma_mutex_unlock(&g_stateLock);
        return;
    }
    /* 이미 다음 곡이 들리기 시작했으면 그 곡에서 옮깁니다. */
    check_advance();
    if (seconds < 0) seconds = 0;
    frame = (ma_uint64)(seconds * (double)g_flac->sampleRate);
    if (frame > g_flac->totalPCMFrameCount) frame = g_flac->totalPCMFrameCount;
    wasPlaying = g_playing;
    if (g_deviceOpen) output_stop();
    if (g_joined) {
        /* 이어 붙였던 다음 곡은 처음으로 되돌려, 지금 곡을 다 읽은 뒤에 다시 이어 붙입니다. */
        ma_dr_flac_seek_to_pcm_frame(g_next, 0);
        g_joined = MA_FALSE;
    }
    g_reading = g_flac;
    ma_dr_flac_seek_to_pcm_frame(g_flac, frame);
    reset_position(frame);
    if (wasPlaying && g_deviceOpen && !output_start()) {
        /* 다시 시작하지 못하면 소리 없이 재생 중으로 남지 않게 합니다. */
        g_playing = MA_FALSE;
        close_device();
        emit_error("device_lost");
    }
    ma_mutex_unlock(&g_stateLock);
}

/* ---------- 자체 검사 ---------- */

static ma_format parse_format(const char *name) {
    if (strcmp(name, "s32") == 0) return ma_format_s32;
    if (strcmp(name, "s24") == 0) return ma_format_s24;
    if (strcmp(name, "s16") == 0) return ma_format_s16;
    if (strcmp(name, "f32") == 0) return ma_format_f32;
    return ma_format_unknown;
}

/* 장치 버퍼에 쓴 값을 FLAC 원본 비트 수의 PCM으로 되돌립니다. 손실이 있으면 MD5가 달라집니다. */
static void read_back(const void *buffer, ma_uint64 samples, ma_format format, ma_uint32 bits, FILE *out) {
    ma_uint32 bytes = (bits + 7) / 8;
    ma_uint64 i;
    for (i = 0; i < samples; i += 1) {
        ma_int32 v = 0;
        ma_uint32 b;
        switch (format) {
        case ma_format_s32: v = ((const ma_int32 *)buffer)[i]; break;
        case ma_format_s16: v = (ma_int32)((const ma_int16 *)buffer)[i] * 65536; break;
        case ma_format_f32: v = (ma_int32)((double)((const float *)buffer)[i] * 2147483648.0); break;
        case ma_format_s24: {
            const ma_uint8 *p = (const ma_uint8 *)buffer + i * 3;
            v = (ma_int32)(((ma_uint32)p[0] << 8) | ((ma_uint32)p[1] << 16) | ((ma_uint32)p[2] << 24));
            break;
        }
        default: break;
        }
        v >>= (32 - bits);
        for (b = 0; b < bytes; b += 1) fputc((v >> (8 * b)) & 0xFF, out);
    }
}

/*
 * 재생과 같은 링 버퍼, 디코더(decode_step), data_callback을 거쳐 장치 없이 파일 끝까지 돌립니다.
 * 다음 파일을 주면 재생할 때처럼 이어 붙이고, 넘어간 곳(advancedAt, 첫 파일 기준 프레임)을 알립니다.
 */
static int run_verify(const char *path, const char *outPath, const char *formatName, const char *nextPath) {
    ma_format format = parse_format(formatName);
    FILE *out;
    ma_device fake;
    void *buffer;
    ma_uint32 bytesPerFrame, channels, bits, rate;
    ma_uint64 total = 0, first;
    long long advancedAt = -1;

    g_flac = open_flac(path);
    if (!g_flac || format == ma_format_unknown) {
        fprintf(stderr, "cannot open\n");
        return 2;
    }
    if (nextPath) {
        g_next = open_flac(nextPath);
        if (!g_next) {
            fprintf(stderr, "cannot open next\n");
            return 2;
        }
        remember_next_name(nextPath);
    }
    out = fopen(outPath, "wb");
    if (!out) return 2;
    channels = g_flac->channels;
    bits = g_flac->bitsPerSample;
    rate = g_flac->sampleRate;
    first = g_flac->totalPCMFrameCount;
    ma_pcm_rb_init(ma_format_s32, channels, rate * RING_SECONDS, NULL, NULL, &g_ring);
    g_ringReady = MA_TRUE;
    g_reading = g_flac;
    MA_ZERO_OBJECT(&fake);
    fake.playback.channels = channels;
    /* 음량 검사: 처음부터 그 배율로 내보냅니다. */
    if (getenv("GAON_VERIFY_GAIN")) {
        cmd_volume(atof(getenv("GAON_VERIFY_GAIN")));
        g_gainNow = g_gain;
    }
    fake.playback.format = format;
    bytesPerFrame = ma_get_bytes_per_frame(format, channels);
    buffer = malloc(CHUNK_FRAMES * bytesPerFrame);

    for (;;) {
        ma_uint64 before;
        ma_uint32 ready;
        decode_step();
        ready = ma_pcm_rb_available_read(&g_ring);
        if (ready == 0) {
            if (g_decodedAll) break;
            continue;
        }
        if (ready > CHUNK_FRAMES) ready = CHUNK_FRAMES;
        before = g_framesPlayed;
        data_callback(&fake, buffer, NULL, ready);
        if (g_framesPlayed - before != ready) {
            fprintf(stderr, "frame count mismatch\n");
            return 3;
        }
        read_back(buffer, (ma_uint64)ready * channels, format, bits, out);
        total += ready;
        if (g_joined && g_framesPlayed >= g_joinAt) {
            advancedAt = (long long)g_joinAt;
            check_advance();
        }
    }
    fclose(out);
    printf("{\"frames\":%llu,\"first\":%llu,\"advancedAt\":%lld,\"rate\":%u,\"bits\":%u,\"channels\":%u,\"format\":\"%s\",\"holds\":%s}\n",
           (unsigned long long)total, (unsigned long long)first, advancedAt, rate, bits, channels, formatName,
           format_holds(format, bits) ? "true" : "false");
    return 0;
}

/* ---------- 시작 ---------- */

static void on_signal(int sig) {
    (void)sig;
    /* 종료 신호를 받아도 장치를 쥔 채로 끝나지 않게 합니다. */
#ifdef __APPLE__
    mac_release();
#endif
    _Exit(0);
}

int main(int argc, char **argv) {
    char line[8192];
    thread_t decoder, status;
    ma_backend backends[1];
    ma_uint32 backendCount = 0;
    int i;

    ma_mutex_init(&g_outputLock);
    ma_mutex_init(&g_stateLock);
    if (argc >= 5 && strcmp(argv[1], "--verify") == 0) return run_verify(argv[2], argv[3], argv[4], argc >= 6 ? argv[5] : NULL);
    for (i = 1; i + 1 < argc; i += 1) {
        if (strcmp(argv[i], "--backend") == 0 && strcmp(argv[i + 1], "null") == 0) {
            g_nullBackend = MA_TRUE;
            backends[0] = ma_backend_null;
            backendCount = 1;
        }
    }
    if (ma_context_init(backendCount ? backends : NULL, backendCount, NULL, &g_context) != MA_SUCCESS) {
        emit_error("no_audio_backend");
        return 1;
    }
    signal(SIGINT, on_signal);
    signal(SIGTERM, on_signal);

    thread_start(&decoder, decoder_thread);
    thread_start(&status, status_thread);
    emit("{\"event\":\"ready\",\"backend\":\"%s\"}", ma_get_backend_name(g_context.backend));

    while (fgets(line, sizeof(line), stdin)) {
        size_t n = strlen(line);
        while (n > 0 && (line[n - 1] == '\n' || line[n - 1] == '\r')) line[--n] = '\0';
        if (strncmp(line, "load ", 5) == 0) cmd_load(line + 5);
        else if (strcmp(line, "next") == 0) cmd_next("");
        else if (strncmp(line, "next ", 5) == 0) cmd_next(line + 5);
        else if (strcmp(line, "play") == 0) cmd_play();
        else if (strcmp(line, "pause") == 0) cmd_pause();
        else if (strncmp(line, "volume ", 7) == 0) cmd_volume(atof(line + 7));
        else if (strncmp(line, "seek ", 5) == 0) cmd_seek(atof(line + 5));
        else if (strcmp(line, "stop") == 0) {
            ma_mutex_lock(&g_stateLock);
            cmd_stop();
            ma_mutex_unlock(&g_stateLock);
            /* 화면은 이 알림보다 먼저 온 이벤트를 멈추기 전 곡의 것으로 보고 버립니다. */
            emit("{\"event\":\"stopped\"}");
        } else if (strcmp(line, "quit") == 0) break;
    }
    /* 부모가 죽어 입력이 닫혀도 여기로 와서 장치를 놓습니다. */
    g_quit = MA_TRUE;
    ma_mutex_lock(&g_stateLock);
    cmd_stop();
    ma_mutex_unlock(&g_stateLock);
    ma_context_uninit(&g_context);
    return 0;
}
