import Fastify from "fastify";
import config from "./config/index.js";
import { Router } from "./routes/index.js";

const fastify = Fastify({
    logger: false,
});

const PORT = config.PORT;

fastify.register(Router, { prefix: "/api" });

export class Application {
    static async start() {
        try {
            fastify.listen({ port: PORT });
            console.log("Server running on port: ", PORT);
        } catch (error) {
            fastify.log.error(error);
            process.exit(1);
        }
    }
}
