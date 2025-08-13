import controller from "../controllers/product.controller.js";

export async function ProductRouter(fastify, _options) {
    fastify
        .post("/", controller.create)
        .get("/", controller.findAll)
        .get("/:id", controller.findById)
        .patch("/:id", controller.update)
        .delete("/:id", controller.delete);
}
