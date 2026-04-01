export type NewUser = {
  username: string;
  email: string;
  password: string;
};

const DEFAULT_PASSWORD = "JackTest2026!Strong";

/** Unique credentials per run (parallel-safe; username max 16 chars per staging UI). */
export function buildNewUser(): NewUser {
  const id = `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
  const username = `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 4)}`.slice(
    0,
    16
  );
  return {
    username,
    email: `e2e.${id}@example.com`,
    password: DEFAULT_PASSWORD,
  };
}
