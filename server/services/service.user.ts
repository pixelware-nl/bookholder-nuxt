import {InsertUser} from "#server/database/database.types";
import {H3Event} from "h3";
import {usersTable} from "#server/database/schema";
import {CreateUserSchema, UserId} from "#server/validation/users.validation";
import {eq} from "drizzle-orm";

export class UserService {
    static create(_event: H3Event, payload: InsertUser) {
        const parsed: InsertUser = CreateUserSchema.parse(payload);

        return useDrizzle()
            .insert(usersTable)
            .values(parsed)
            .execute();
    }

    static fetchAll(_event: H3Event) {
        return useDrizzle()
            .select()
            .from(usersTable)
            .execute();
    }

    static findById(_event: H3Event, id: number) {
        const parsedId: number = UserId.parse(id);

        return useDrizzle()
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, id))
            .execute();
    }

    static deleteById(_event: H3Event, id: number) {
        const parsedId: number = UserId.parse(id);

        return useDrizzle()
            .delete(usersTable)
            .where(eq(usersTable.id, id))
            .execute();
    }

    static deleteAll(_event: H3Event) {
        return useDrizzle()
            .delete(usersTable)
            .execute();
    }
}