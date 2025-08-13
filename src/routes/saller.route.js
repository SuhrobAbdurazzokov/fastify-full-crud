import controller from "../controllers/saller.controller.js";

export async function SallerRouter(fastify, _options) {
    fastify
        .post("/", controller.create)
        .get("/", controller.findAll)
        .get("/:id", controller.findById)
        .patch("/:id", controller.update)
        .delete("/:id", controller.delete);
}
