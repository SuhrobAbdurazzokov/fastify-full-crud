export class ErrorUser {
    errorUser = (reply, statusCode, data, message = "not found") => {
        if (!data) {
            return reply.code(statusCode).send(message);
        }
    };
}
