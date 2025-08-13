import { BaseController } from "./base.controller.js";
import TABLE from "../const/index.js";

class SallerController extends BaseController {
    constructor() {
        super(TABLE.SALLER.TABLE);
    }
}


export default new SallerController();