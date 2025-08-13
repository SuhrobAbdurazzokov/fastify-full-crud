import controller from "../controllers/client.controller.js";

export async function ClientRouter(fastify, _options) {
    fastify
        .post("/", controller.create)
        .get("/", controller.findAll)
        .get("/:id", controller.findById)
        .patch("/:id", controller.update)
        .delete("/:id", controller.delete);
}
