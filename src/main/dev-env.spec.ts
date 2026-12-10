import { loadDevEnv } from './dev-env';

describe('loadDevEnv', () => {
  it('when the file has ZETTEL variables, should put them in the environment', () => {
    const env: NodeJS.ProcessEnv = {};

    const loaded = loadDevEnv(
      'ZETTEL_SITE_URL=http://localhost:8080\nZETTEL_FIREBASE_API_KEY="abc"\n',
      env,
    );

    expect(env).toEqual({
      ZETTEL_SITE_URL: 'http://localhost:8080',
      ZETTEL_FIREBASE_API_KEY: 'abc',
    });
    expect(loaded).toEqual(['ZETTEL_SITE_URL', 'ZETTEL_FIREBASE_API_KEY']);
  });

  it('when the file has other variables (site secrets), should not load them', () => {
    const env: NodeJS.ProcessEnv = {};

    loadDevEnv(
      'SIGNING_SECRET_KEY=segredo\nFIREBASE_PROJECT_ID=x\nZETTEL_SITE_URL=http://localhost:8080',
      env,
    );

    expect(Object.keys(env)).toEqual(['ZETTEL_SITE_URL']);
  });

  it('when a variable is already set, should keep the existing value', () => {
    const env: NodeJS.ProcessEnv = { ZETTEL_SITE_URL: 'https://real.example' };

    loadDevEnv('ZETTEL_SITE_URL=http://localhost:8080', env);

    expect(env.ZETTEL_SITE_URL).toBe('https://real.example');
  });

  it('when lines are comments, blank or have no value, should ignore them', () => {
    const env: NodeJS.ProcessEnv = {};

    loadDevEnv('# ZETTEL_SITE_URL=x\n\nZETTEL_API_URL=\r\nlixo sem igual', env);

    expect(env).toEqual({});
  });
});
