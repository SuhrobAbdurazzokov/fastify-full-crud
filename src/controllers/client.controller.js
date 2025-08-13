import { BaseController } from "./base.controller.js";
import TABLE from "../const/index.js";

class ClientController extends BaseController {
    constructor() {
		super(TABLE.CLIENT.TABLE)
	}
}

export default new ClientController();
