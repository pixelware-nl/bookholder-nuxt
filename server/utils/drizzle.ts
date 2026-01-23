import { drizzle } from 'drizzle-orm/better-sqlite3'

const database = drizzle(process.env.DATABASE_URL!);

export function useDrizzle() {
  return database;
}