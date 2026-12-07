// 검색 화면입니다. 입력하는 대로 곡·앨범·가수를 찾습니다.

import { router } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { MONO_FONT } from '@/shared/config';
import { matchesSearch } from '@/shared/lib';

import { useLocalTracks } from '@/entities/library';
import { AlbumCard, matchesQuery, TrackRow, useCatalog } from '@/entities/music';
import { playTracks, useCurrentTrack } from '@/features/player';
import { AppText, IconButton, LiveRegion, Rail, Screen, ScreenHeader, Section, StateView } from '@/shared/ui';
import { TrackActions } from '@/widgets/track-list';

// 곡 결과는 이 개수까지만 그립니다.
const TRACK_LIMIT = 30;

export function SearchPage() {
  const { theme } = useUnistyles();
  const { data: catalog, isError } = useCatalog();
  const local = useLocalTracks();
  const current = useCurrentTrack();
  // 입력 칸의 글자입니다. 입력 칸은 늘 이 값을 바로 보여 줍니다.
  const [query, setQuery] = useState('');
  // useDeferredValue는 값을 "급하지 않은 것"으로 한 박자 늦게 따라오게 합니다.
  // 입력 칸은 누른 글자를 바로 보여 주고, 무거운 결과 계산은 그 뒤에 따라오므로 빠르게 쳐도 입력이 밀리지 않습니다.
  const q = useDeferredValue(query).trim();

  // 내 FLAC과 카탈로그 곡에서 찾습니다. 검색어가 없으면 빈 배열입니다.
  const tracks = useMemo(
    () => (q ? [...local, ...(catalog?.tracks ?? [])].filter((t) => matchesQuery(t, q)) : []),
    [q, local, catalog],
  );
  // 앨범은 제목과 가수 이름에서, 가수는 이름에서 찾습니다.
  const albums = useMemo(
    () => (q ? (catalog?.albums ?? []).filter((a) => [a.title, ...a.artists].some((v) => matchesSearch(v, q))) : []),
    [q, catalog],
  );
  const artists = useMemo(
    () => (q ? (catalog?.artists ?? []).filter((a) => matchesSearch(a.name, q)) : []),
    [q, catalog],
  );
  // 검색어는 있는데 아무것도 찾지 못했는지입니다.
  const nothing = q && !tracks.length && !albums.length && !artists.length;

  return (
    <Screen>
      <ScreenHeader eyebrow="GAON / QUERY" title="검색" />
      <View style={styles.field}>
        {/* 명령줄 모양의 꾸밈 글자(`>`)입니다. */}
        <AppText aria-hidden variant="mono" style={styles.prompt}>{'>'}</AppText>
        <TextInput
          // 검색 칸임을 알리고 이름을 답니다. placeholder는 예시일 뿐 이름이 되지 못합니다.
          role="searchbox"
          aria-label="곡, 앨범, 가수 검색"
          placeholder="곡, 앨범, 가수, 작곡가"
          placeholderTextColor={theme.colors.textMuted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          // 가수 이름이 자동 고침으로 바뀌지 않게 합니다.
          autoCorrect={false}
          style={styles.input}
        />
        {/* 글자가 있을 때만 지우기 버튼을 보여 줍니다. */}
        {query ? <IconButton icon="close-circle" label="검색어 지우기" size={20} color={theme.colors.textMuted} onPress={() => setQuery('')} /> : null}
      </View>

      {/* 카탈로그를 받지 못했으면 내 FLAC에서만 찾는다는 것을 알립니다. */}
      <LiveRegion role="alert" style={styles.notice}>{isError ? <AppText tone="danger">카탈로그를 불러오지 못해 내 FLAC에서만 찾습니다.</AppText> : null}</LiveRegion>
      {!q && <StateView title="듣고 싶은 음악을 찾아보세요" description="예: 유신, 빛, 재즈. 띄어쓰기 없이, 초성(ㅇㅅ)으로도 찾을 수 있습니다." />}
      {nothing ? <StateView title="검색 결과가 없습니다" description="다른 검색어를 입력해 보세요." /> : null}

      {artists.length > 0 && (
        <Section eyebrow="ARTISTS" title="가수">
          <Rail>
            {artists.map((artist) => (
              <Pressable
                key={artist.name}
                role="link"
                style={styles.artist}
                onPress={() => router.push(`/artist/${encodeURIComponent(artist.name)}`)}
              >
                <AppText variant="subheading">{artist.name}</AppText>
                <AppText variant="caption" tone="muted">{artist.role}</AppText>
              </Pressable>
            ))}
          </Rail>
        </Section>
      )}
      {albums.length > 0 && (
        <Section eyebrow="ALBUMS" title="앨범">
          <Rail>
            {albums.map((album) => (
              <AlbumCard key={album.id} album={album} size={130} onPress={() => router.push(`/album/${album.id}`)} />
            ))}
          </Rail>
        </Section>
      )}
      {tracks.length > 0 && (
        <Section eyebrow="TRACKS" title={`곡 ${tracks.length}개`}>
          {/* 결과가 많으면 앞의 30곡만 그리고 그 사실을 알려 줍니다. */}
          {tracks.length > TRACK_LIMIT && <AppText variant="caption" tone="muted" style={styles.limit}>앞의 {TRACK_LIMIT}곡만 보여 줍니다. 검색어를 더 자세히 입력해 보세요.</AppText>}
          <View role="list">
            {tracks.slice(0, TRACK_LIMIT).map((track) => (
              <TrackRow
                key={track.id}
                listItem
                track={track}
                active={current?.id === track.id}
                // 누른 곡부터 검색 결과 전체를 큐로 재생합니다.
                onPress={() => void playTracks(tracks, track.id)}
                trailing={<TrackActions track={track} />}
              />
            ))}
          </View>
        </Section>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
    paddingLeft: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    backgroundColor: theme.colors.panel,
  },
  prompt: { color: theme.colors.signal, fontWeight: '700' },
  input: { flex: 1, minHeight: 52, fontFamily: MONO_FONT, fontSize: 16, color: theme.colors.text },
  notice: { padding: theme.spacing.lg },
  limit: { paddingHorizontal: theme.spacing.lg },
  artist: { minHeight: 44, minWidth: 140, justifyContent: 'center', gap: 2, padding: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.panel },
}));
