interface TestConfig {
  readonly baseUrl: string;
  readonly user: string;
  readonly pass: string;
  readonly defaultTimeoutMs: number;
}

// Load from environment variables when provided; fall back to safe defaults for local runs.
export const config: TestConfig = {
  baseUrl: process.env.BASE_URL || 'http://automationexercise.com',
  user: process.env.TEST_USER || 'testuser',
  pass: process.env.TEST_PASS || 'secretpassword',
  defaultTimeoutMs: Number(process.env.DEFAULT_TIMEOUT_MS || 10000)
} as const;