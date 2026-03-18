import 'dotenv/config';

const REQUIRED_ENV_KEYS = ['DATABASE_URL'] as const;
const VALID_NODE_ENVS = ['development', 'test', 'production'] as const;

type RequiredEnvKey = (typeof REQUIRED_ENV_KEYS)[number];
type NodeEnv = (typeof VALID_NODE_ENVS)[number];

export interface RuntimeEnv {
  databaseUrl: string;
  nodeEnv: NodeEnv;
  port: number;
}

function getRequiredEnv(env: NodeJS.ProcessEnv, key: RequiredEnvKey): string {
  const value = env[key]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

function parseNodeEnv(env: NodeJS.ProcessEnv): NodeEnv {
  const value = env.NODE_ENV?.trim() ?? 'development';

  if ((VALID_NODE_ENVS as readonly string[]).includes(value)) {
    return value as NodeEnv;
  }

  throw new Error(
    `Invalid NODE_ENV value: ${value}. Expected one of: ${VALID_NODE_ENVS.join(', ')}`,
  );
}

function parsePort(env: NodeJS.ProcessEnv): number {
  const rawPort = env.PORT?.trim();

  if (!rawPort) {
    return 3000;
  }

  const port = Number.parseInt(rawPort, 10);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `Invalid PORT value: ${rawPort}. Expected an integer between 1 and 65535`,
    );
  }

  return port;
}

export function loadEnv(env: NodeJS.ProcessEnv = process.env): RuntimeEnv {
  return {
    databaseUrl: getRequiredEnv(env, 'DATABASE_URL'),
    nodeEnv: parseNodeEnv(env),
    port: parsePort(env),
  };
}
