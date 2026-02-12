import * as schema from "./schema";

export type InsertUser = typeof schema.usersTable.$inferInsert;
export type User = typeof schema.usersTable.$inferSelect;