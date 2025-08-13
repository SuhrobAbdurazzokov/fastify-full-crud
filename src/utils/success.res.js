export class SuccessRes {
    successRes = (reply, data, statusCode = 200, message = "success") => {
        return reply.code(statusCode).send({
            statusCode,
            message,
            data,
        });
    };
}

