import pg from "../db/index.js";

export class DBService {
    constructor(tableName) {
        this.tableName = tableName;
    }

    async createDB(body) {
        const columns = Object.keys(body);
        const values = columns.map((_, i) => `$${i + 1}`).join(", ");

        const query = `INSERT INTO ${this.tableName} (${columns.join(
            ", "
        )}) VALUES (${values}) RETURNING *`;
        const { rows } = await pg.query(query, Object.values(body));
        return rows[0];
    }

    async findAllDB(options = "ORDER BY ID ASC") {
        const { rows } = await pg.query(
            `SELECT * FROM ${this.tableName} ${options}`
        );
        return rows;
    }

    async findByIdDB(id) {
        const { rows } = await pg.query(
            `SELECT * FROM ${this.tableName} WHERE id = $1`,
            [id]
        );

        return rows[0];
    }

    async updateDB(id, body) {
        let columns = Object.keys(body);
        let setQuery = columns.map((col, i) => `${col} = $${i + 1}`).join(", ");

        const query = `UPDATE ${this.tableName} SET ${setQuery} WHERE id = $${
            columns.length + 1
        } RETURNING *`;
        const { rows } = await pg.query(query, [...Object.values(body), id]);
        return rows[0];
    }

    async remove(id) {
        const { rows } = await pg.query(
            `DELETE FROM ${this.tableName} WHERE id = $1`,
            [id]
        );

        return rows[0];
    }
}
