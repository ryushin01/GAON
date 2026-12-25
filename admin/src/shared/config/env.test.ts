/** 빌드 환경 변수에 따라 데모 모드가 정해지는지 봅니다. 모듈을 새로 읽어야 해서 isolateModules로 불러옵니다. */
function loadEnv(vars: Record<string, string>) {
  const saved = { ...process.env };
  Object.assign(process.env, { GAON_ADMIN_DEMO: '', GAON_ADMIN_SUPABASE_URL: '', GAON_ADMIN_SUPABASE_PUBLISHABLE_KEY: '', ...vars });
  let env: typeof import('./env') | undefined;
  jest.isolateModules(() => {
    env = jest.requireActual<typeof import('./env')>('./env');
  });
  process.env = saved;
  if (!env) throw new Error('env를 읽지 못했습니다.');
  return env;
}

describe('어드민 데모 모드', () => {
  it('.env·Supabase 키 없이 빌드하면 데모 모드로 돌아 화면이 비지 않습니다', () => {
    expect(loadEnv({}).ADMIN_DEMO).toBe(true);
  });

  it('Supabase 주소와 공개 키가 있으면 운영 모드 그대로입니다', () => {
    const env = loadEnv({ GAON_ADMIN_SUPABASE_URL: 'https://example.supabase.co', GAON_ADMIN_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_x' });
    expect(env.ADMIN_DEMO).toBe(false);
    expect(env.SUPABASE_READY).toBe(true);
  });

  it('ADMIN_DEMO=1이면 키가 있어도 데모 모드입니다', () => {
    const env = loadEnv({ GAON_ADMIN_DEMO: '1', GAON_ADMIN_SUPABASE_URL: 'https://example.supabase.co', GAON_ADMIN_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_x' });
    expect(env.ADMIN_DEMO).toBe(true);
  });

  it('고른 음원은 공개 데모(ADMIN_DEMO=1)에서만 저장하지 않습니다', () => {
    expect(loadEnv({ GAON_ADMIN_DEMO: '1' }).KEEP_AUDIO).toBe(false);
    expect(loadEnv({}).KEEP_AUDIO).toBe(true);
  });
});
