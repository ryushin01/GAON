// 검색 화면입니다. 입력하는 대로 곡·앨범·가수·가사를 찾고, 맞은 글자를 강조하며, 최근 검색어를 기억합니다.

import { router } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { Platform, Pressable, TextInput, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { MONO_FONT } from '@/shared/config';
import { matchesSearch } from '@/shared/lib';

import { useLocalTracks } from '@/entities/library';
import { AlbumCard, matchesQuery, TrackRow, useCatalog } from '@/entities/music';
import { playTracks, useCurrentTrack } from '@/features/player';
import { AppButton, AppText, IconButton, LiveRegion, Rail, RefreshButton, Screen, ScreenHeader, Section, StateView, useRefresh } from '@/shared/ui';
import { TrackActions } from '@/widgets/track-list';

import { useRecentSearches } from '../model/recentSearches';
import { Highlight } from './Highlight';

// 곡 결과는 이 개수까지만 그립니다.
const TRACK_LIMIT = 30;

// 웹에서 검색 영역임을 알리는 표식입니다. public/index.html이 이 상자 전체에 초점 선을 두릅니다.
// React Native의 역할 목록에 없는 값이라, 느슨한 객체로 만들어 웹에서만 펼칩니다.
const searchArea: Record<string, unknown> = Platform.OS === 'web' ? { role: 'search' } : {};

export function SearchPage() {
  const { theme } = useUnistyles();
  const { data: catalog, isError, refetch } = useCatalog();
  // 당김과 제목 줄의 새로 고침 버튼이 같은 동작을 씁니다.
  const refresh = useRefresh(refetch);
  const local = useLocalTracks();
  const current = useCurrentTrack();
  // 입력 칸의 글자입니다. 입력 칸은 늘 이 값을 바로 보여 줍니다.
  const [query, setQuery] = useState('');
  // useDeferredValue는 값을 "급하지 않은 것"으로 한 박자 늦게 따라오게 합니다.
  // 입력 칸은 누른 글자를 바로 보여 주고, 무거운 결과 계산은 그 뒤에 따라오므로 빠르게 쳐도 입력이 밀리지 않습니다.
  const q = useDeferredValue(query).trim();
  const recent = useRecentSearches((s) => s.queries);
  const { remember, forget, clear } = useRecentSearches.getState();
  // 결과를 고르거나 Enter를 누르면 "이 검색어를 썼다"고 보고 최근 검색어에 남깁니다(치는 도중의 글자는 남기지 않음).
  const keep = () => remember(query);
  // 제목 강조를 곡 줄에 넘기는 함수입니다.
  const highlight = (text: string) => <Highlight text={text} query={q} />;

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
  // 가사에서 찾은 곡입니다. 위의 곡 결과에 이미 있는 곡은 빼고, 처음 맞은 가사 한 줄을 함께 보여 줍니다.
  // flatMap은 map한 뒤 배열을 한 겹 펼칩니다. 맞은 줄이 없으면 빈 배열을 돌려 결과에서 빠지게 합니다.
  const lyricHits = useMemo(() => {
    if (!q) return [];
    const found = new Set(tracks.map((t) => t.id));
    return [...local, ...(catalog?.tracks ?? [])].flatMap((track) => {
      if (found.has(track.id)) return [];
      const line = track.lyrics.find((l) => matchesSearch(l.text, q));
      return line ? [{ track, line: line.text }] : [];
    });
  }, [q, tracks, local, catalog]);
  // 검색어는 있는데 아무것도 찾지 못했는지입니다.
  const nothing = q && !tracks.length && !albums.length && !artists.length && !lyricHits.length;

  return (
    <Screen refresh={refresh}>
      <ScreenHeader eyebrow="GAON / QUERY" title="검색" trailing={<RefreshButton refresh={refresh} />} />
      <View {...searchArea} style={styles.field}>
        {/* 명령줄 모양의 꾸밈 글자(`>`)입니다. */}
        <AppText aria-hidden variant="mono" style={styles.prompt}>{'>'}</AppText>
        <TextInput
          // 검색 칸임을 알리고 이름을 답니다. placeholder는 예시일 뿐 이름이 되지 못합니다.
          role="searchbox"
          aria-label="곡, 앨범, 가수, 가사 검색"
          placeholder="곡, 앨범, 가수, 작곡가, 가사"
          placeholderTextColor={theme.colors.textMuted}
          value={query}
          onChangeText={setQuery}
          // Enter(검색 단추)를 누르면 검색어를 기억합니다.
          onSubmitEditing={keep}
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
      {!q && <StateView title="듣고 싶은 음악을 찾아보세요" description="예: 유신, 빛, 재즈. 띄어쓰기 없이, 초성(ㅇㅅ)으로도, 가사로도 찾을 수 있습니다." />}
      {/* 검색어가 없을 때 최근 검색어를 보여 줍니다. 누르면 그 검색어로 다시 찾습니다. */}
      {!query && recent.length > 0 && (
        <Section eyebrow="RECENT" title="최근 검색어">
          <View role="list" style={styles.recent}>
            {recent.map((item) => (
              <View role="listitem" key={item} style={styles.recentRow}>
                <Pressable role="button" style={styles.recentItem} onPress={() => setQuery(item)}>
                  <AppText numberOfLines={1}>{item}</AppText>
                </Pressable>
                {/* 줄마다 같은 단추가 있어 이름에 검색어를 넣습니다. */}
                <IconButton icon="close" label={`${item} 지우기`} size={18} color={theme.colors.textMuted} onPress={() => forget(item)} />
              </View>
            ))}
          </View>
          <View style={styles.recentActions}>
            <AppButton label="최근 검색어 모두 지우기" variant="secondary" onPress={clear} />
          </View>
        </Section>
      )}
      {nothing ? <StateView title="검색 결과가 없습니다" description="다른 검색어를 입력해 보세요." /> : null}

      {artists.length > 0 && (
        <Section eyebrow="ARTISTS" title="가수">
          <Rail>
            {artists.map((artist) => (
              <Pressable
                key={artist.name}
                role="link"
                style={styles.artist}
                onPress={() => {
                  keep();
                  router.push(`/artist/${encodeURIComponent(artist.name)}`);
                }}
              >
                <AppText variant="subheading"><Highlight text={artist.name} query={q} /></AppText>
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
              <AlbumCard key={album.id} album={album} size={130} onPress={() => {
                  keep();
                  router.push(`/album/${album.id}`);
                }} />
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
                onPress={() => {
                  keep();
                  void playTracks(tracks, track.id);
                }}
                renderTitle={highlight}
                trailing={<TrackActions track={track} />}
              />
            ))}
          </View>
        </Section>
      )}
      {lyricHits.length > 0 && (
        <Section eyebrow="LYRICS" title={`가사 ${lyricHits.length}곡`}>
          {lyricHits.length > TRACK_LIMIT && <AppText variant="caption" tone="muted" style={styles.limit}>앞의 {TRACK_LIMIT}곡만 보여 줍니다. 검색어를 더 자세히 입력해 보세요.</AppText>}
          <View role="list">
            {lyricHits.slice(0, TRACK_LIMIT).map(({ track, line }) => (
              // 곡 줄 아래에 맞은 가사 한 줄을 붙입니다. 둘을 한 목록 항목으로 묶어 함께 읽히게 합니다.
              <View role="listitem" key={track.id}>
                <TrackRow
                  track={track}
                  active={current?.id === track.id}
                  onPress={() => {
                    keep();
                    void playTracks(lyricHits.map((hit) => hit.track), track.id);
                  }}
                  trailing={<TrackActions track={track} />}
                />
                <AppText variant="caption" tone="muted" numberOfLines={2} style={styles.lyric}>
                  {'“'}<Highlight text={line} query={q} />{'”'}
                </AppText>
              </View>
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
    marginTop: theme.spacing.sm,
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
  // 가사 줄은 곡 제목 글자 위치(앨범 아트 오른쪽)에 맞춰 들여 씁니다.
  lyric: { paddingLeft: theme.spacing.lg + 52 + theme.spacing.md, paddingRight: theme.spacing.lg, paddingBottom: theme.spacing.sm },
  recent: { paddingHorizontal: theme.spacing.lg },
  recentRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  // 누르는 영역을 줄 전체로 넓히고 높이를 44px 이상으로 둡니다.
  recentItem: { flex: 1, minHeight: 44, justifyContent: 'center' },
  recentActions: { flexDirection: 'row', paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.sm },
  artist: { minHeight: 44, minWidth: 140, justifyContent: 'center', gap: 2, padding: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.panel },
}));
