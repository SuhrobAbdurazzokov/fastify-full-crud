import Fastify from "fastify";
import { SallerRouter } from "./saller.route.js";
import { ClientRouter } from "./client.route.js";
import { ProductRouter } from "./product.route.js";


export async function Router(fastify) {
    fastify
        .register(SallerRouter, { prefix: "/saller" })
        .register(ClientRouter, { prefix: "/client" })
        .register(ProductRouter, { prefix: "/product" });
}
