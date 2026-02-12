import {H3Event} from "h3";
import {UserService} from "#server/services/service.user";

export default defineEventHandler((_event: H3Event) => {
    const randomGeneratedUser = {
        username: `user${Math.floor(Math.random() * 1000)}`,
        password: `password${Math.floor(Math.random() * 1000)}`,
    }

    return UserService.create(_event, randomGeneratedUser);
});