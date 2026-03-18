import { loadEnv } from './env';

describe('loadEnv', () => {
  const placeholderDatabaseUrl =
    'postgresql://TEST_USERNAME:TEST_PASSWORD@localhost:5432/TEST_DATABASE?schema=public';

  it('loads the required runtime environment', () => {
    expect(
      loadEnv({
        DATABASE_URL: placeholderDatabaseUrl,
        NODE_ENV: 'test',
        PORT: '3100',
      }),
    ).toEqual({
      databaseUrl: placeholderDatabaseUrl,
      nodeEnv: 'test',
      port: 3100,
    });
  });

  it('uses defaults for optional values', () => {
    expect(
      loadEnv({
        DATABASE_URL: placeholderDatabaseUrl,
      }),
    ).toEqual({
      databaseUrl: placeholderDatabaseUrl,
      nodeEnv: 'development',
      port: 3000,
    });
  });

  it('fails loudly when DATABASE_URL is missing', () => {
    expect(() => loadEnv({})).toThrow(
      new Error('Missing required environment variable: DATABASE_URL'),
    );
  });

  it('rejects invalid PORT values', () => {
    expect(() =>
      loadEnv({
        DATABASE_URL: placeholderDatabaseUrl,
        PORT: 'abc',
      }),
    ).toThrow(
      new Error(
        'Invalid PORT value: abc. Expected an integer between 1 and 65535',
      ),
    );
  });
});
