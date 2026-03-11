const database = require('../config/database.js');

async function showQuery(table, filteringField, filteringValue) {

    const showQuerySql = `SELECT * FROM ${table.name}
                          WHERE ${filteringField} = ?;`

    const rows = await database.query(showQuerySql, [filteringValue]);

    if (rows.length === 0) {
        return null;
    }
    return rows[0];
}

async function createQuery(table, row) {

    const createQuerySql = `INSERT INTO ${table.name} (${Object.keys(row).join(', ')})
                            VALUES (${Object.values(row).map(value => '?').join(', ')});`;

    const createQueryResult = await database.query(createQuerySql, Object.values(row));

    return createQueryResult.insertId;
}

module.exports = {
    showQuery,
    createQuery
};