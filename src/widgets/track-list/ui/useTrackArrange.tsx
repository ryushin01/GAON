// 곡 목록 화면에 정렬·가수 거르기를 붙입니다. 화면은 돌려받은 tracks를 그리고 controls를 머리말에 둡니다.

import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useLibraryStore } from '@/entities/library';
import type { Track } from '@/entities/music';
import { ChoiceButton } from '@/shared/ui';

import { ALL_ARTISTS, arrangeTracks, artistsIn, type TrackOrder } from '../model/trackOrder';

/** defaultLabel은 정렬하지 않은 순서의 이름이고, addedAt을 주면 "최근 담은 순"도 고를 수 있습니다. */
export function useTrackArrange(source: Track[], defaultLabel: string, addedAt?: Record<string, number>) {
  const playCounts = useLibraryStore((s) => s.playCounts);
  const [order, setOrder] = useState<TrackOrder>('default');
  const [picked, setPicked] = useState(ALL_ARTISTS);
  const artists = useMemo(() => artistsIn(source), [source]);
  // 고른 가수의 곡이 목록에서 모두 빠졌으면 다시 모두 보여 줍니다(빈 목록에 갇히지 않게).
  const artist = artists.some((a) => a.name === picked) ? picked : ALL_ARTISTS;
  const tracks = useMemo(() => arrangeTracks(source, { order, artist, playCounts, addedAt }), [source, order, artist, playCounts, addedAt]);
  const orders: { value: TrackOrder; label: string }[] = [
    { value: 'default', label: defaultLabel },
    ...(addedAt ? [{ value: 'recent' as const, label: '최근 담은 순' }] : []),
    { value: 'title', label: '가나다순' },
    { value: 'plays', label: '많이 들은 순' },
  ];
  // 곡이 하나뿐이면 정렬할 것도 거를 것도 없어 단추를 두지 않습니다.
  const controls = source.length > 1 && (
    <View style={styles.row}>
      <ChoiceButton name="정렬" value={order} choices={orders} onChange={setOrder} />
      {artists.length > 1 && (
        <ChoiceButton
          name="가수"
          value={artist}
          choices={[{ value: ALL_ARTISTS, label: '모두' }, ...artists.map((a) => ({ value: a.name, label: `${a.name} (${a.count}곡)` }))]}
          onChange={setPicked}
        />
      )}
    </View>
  );
  return { tracks, controls, arranged: order !== 'default' || artist !== ALL_ARTISTS };
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm, paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.sm },
}));
