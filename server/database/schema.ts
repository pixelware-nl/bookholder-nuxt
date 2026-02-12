import {pgTable, serial, text} from "drizzle-orm/pg-core";

export const timestamps = {
    createdAt: text("created_at").notNull().default("now()"),
    updatedAt: text("updated_at").notNull().default("now()"),
}

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  ...timestamps,
});


