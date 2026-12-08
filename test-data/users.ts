import { env } from '../config/env';

/**
 * Users that SauceDemo accepts. Credentials come from config/env.ts,
 * so they can be overridden without touching any test.
 */
export const users = {
  standard: { username: env.users.standard, password: env.password },
  lockedOut: { username: env.users.lockedOut, password: env.password },
  invalid: { username: 'not_a_real_user', password: 'wrong_password' },
} as const;
