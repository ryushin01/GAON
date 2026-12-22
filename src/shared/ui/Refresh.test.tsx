import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { ScrollView } from 'react-native';

import { RefreshButton, usePullRefresh, useRefresh } from './Refresh';

type Result = { isError: boolean };

/** 테스트가 원하는 때에 끝낼 수 있는 refetch입니다. */
function deferred() {
  let finish: (result: Result) => void = () => undefined;
  const refetch = jest.fn(() => new Promise<Result>((resolve) => (finish = resolve)));
  return { refetch, finish: (result: Result = { isError: false }) => finish(result) };
}

/** 화면처럼 훅·당김·버튼을 한데 묶은 작은 화면입니다. */
function Harness({ refetch, label }: { refetch: () => Promise<Result>; label?: string }) {
  const refresh = useRefresh(refetch);
  const refreshControl = usePullRefresh(refresh);
  return (
    <>
      <RefreshButton refresh={refresh} label={label} />
      <ScrollView testID="scroll" refreshControl={refreshControl} />
    </>
  );
}

describe('새로 고침', () => {
  it('버튼을 누르면 다시 받고, 받는 동안에는 다시 눌리지 않으며, 끝나면 결과를 알립니다', async () => {
    const { refetch, finish } = deferred();
    await render(<Harness refetch={refetch} />);
    await fireEvent.press(screen.getByRole('button', { name: '새로 고침' }));
    expect(refetch).toHaveBeenCalledTimes(1);
    expect(screen.getByText('새로 고치는 중입니다.')).toBeTruthy();
    // 받는 동안에는 버튼이 꺼져 있어 한 번 더 눌러도 요청이 늘지 않습니다.
    expect(screen.getByRole('button', { name: '새로 고침' })).toBeDisabled();
    await fireEvent.press(screen.getByRole('button', { name: '새로 고침' }));
    expect(refetch).toHaveBeenCalledTimes(1);
    await act(async () => finish());
    expect(screen.getByText('새로 고쳤습니다.')).toBeTruthy();
    expect(screen.getByRole('button', { name: '새로 고침' })).toBeEnabled();
  });

  it('목록을 아래로 당기면 버튼과 같은 다시 받기를 부르고, 받는 동안만 돌림표를 보여 줍니다', async () => {
    const { refetch, finish } = deferred();
    await render(<Harness refetch={refetch} />);
    const pull = () => screen.getByTestId('scroll').props.refreshControl.props;
    expect(pull().refreshing).toBe(false);
    await act(async () => pull().onRefresh());
    expect(refetch).toHaveBeenCalledTimes(1);
    expect(pull().refreshing).toBe(true);
    await act(async () => finish());
    expect(pull().refreshing).toBe(false);
  });

  it('다시 받지 못하면 그렇다고 알리고 버튼을 다시 누를 수 있습니다', async () => {
    const { refetch, finish } = deferred();
    await render(<Harness refetch={refetch} />);
    await fireEvent.press(screen.getByRole('button', { name: '새로 고침' }));
    await act(async () => finish({ isError: true }));
    expect(screen.getByText('새로 고치지 못했습니다.')).toBeTruthy();
    expect(screen.getByRole('button', { name: '새로 고침' })).toBeEnabled();
  });

  it('label을 주면 보이는 글자가 이름인 버튼으로 그립니다', async () => {
    const { refetch } = deferred();
    await render(<Harness refetch={refetch} label="카탈로그 새로 고침" />);
    await fireEvent.press(screen.getByText('카탈로그 새로 고침'));
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
