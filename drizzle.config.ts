import {defineConfig} from "drizzle-kit";

export default defineConfig({
    out: "./drizzle",
    schema: "./server/database/schema.ts",
    dialect: "postgresql",
    dbCredentials: {
        url: `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`,
    }
})