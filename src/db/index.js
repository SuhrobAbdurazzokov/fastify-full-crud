import { Pool } from "pg";
import config from "../config/index.js";

const pg = new Pool({
    connectionString: config.DB_URI,
});

export default pg;
