import {H3Event} from "h3";
import {UserService} from "#server/services/service.user";

export default defineEventHandler((_event: H3Event) => {
    const id: number = Number(_event.context.params?.id);

    return UserService.deleteById(_event, id)
});