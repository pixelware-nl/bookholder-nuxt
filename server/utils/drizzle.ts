import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';

const url = `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;

const database = drizzle(url, {schema});

export function useDrizzle()
{
    return database;
}