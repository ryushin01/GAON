import { useRecentSearches } from './recentSearches';

describe('최근 검색어', () => {
  beforeEach(() => useRecentSearches.setState({ queries: [] }));

  it('새 검색어는 맨 앞에, 같은 검색어는 앞으로 옮기고, 빈 검색어는 남기지 않습니다', () => {
    const { remember } = useRecentSearches.getState();
    ['유신', '재즈', ' 유신 ', '  '].forEach(remember);
    expect(useRecentSearches.getState().queries).toEqual(['유신', '재즈']);
  });

  it('8개까지만 기억하고, 하나씩 또는 모두 지웁니다', () => {
    const { remember, forget, clear } = useRecentSearches.getState();
    for (let i = 1; i <= 10; i += 1) remember(`검색 ${i}`);
    expect(useRecentSearches.getState().queries).toHaveLength(8);
    expect(useRecentSearches.getState().queries[0]).toBe('검색 10');
    forget('검색 10');
    expect(useRecentSearches.getState().queries[0]).toBe('검색 9');
    clear();
    expect(useRecentSearches.getState().queries).toEqual([]);
  });
});
