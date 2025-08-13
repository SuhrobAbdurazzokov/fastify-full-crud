import { BaseController } from "./base.controller.js";
import TABLE from "../const/index.js";

class ProductController extends BaseController {
    constructor() {
        super(TABLE.PRODUCT.TABLE);
    }
}

export default new ProductController();
