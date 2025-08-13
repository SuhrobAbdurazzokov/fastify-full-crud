import { DBService } from "../services/db.service.js";
import { SuccessRes } from "../utils/success.res.js";
import { ErrorUser } from "../error/errorUser.error.js";

export class BaseController extends DBService {
    constructor(table) {
        super(table);
        this.SuccessRes = new SuccessRes();
        this.ErrorUser = new ErrorUser();
    }

    create = async (request, reply) => {
        const data = await this.createDB(request.body);
        return this.SuccessRes.successRes(reply, data, 201);
    };

    findAll = async (_, reply) => {
        const data = await this.findAllDB();
        return this.SuccessRes.successRes(reply, data);
    };

    findById = async (request, reply) => {
        const data = await this.findByIdDB(request.params.id);
        this.ErrorUser.errorUser(reply, 404, data, "Not found");

        return this.SuccessRes.successRes(reply, data);
    };

    update = async (request, reply) => {
        const data = await this.updateDB(request.params.id, request.body);
        this.ErrorUser.errorUser(reply, 404, data, "Not found");

        return this.SuccessRes.successRes(reply, data);
    };

    delete = async (request, reply) => {
        const data = await this.remove(request.params.id);

        return this.SuccessRes.successRes(reply, {});
    };
}
