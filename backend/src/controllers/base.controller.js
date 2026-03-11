const database = require('../config/database.js');

const baseRepository = require('../repositories/base.repository.js');

async function index(table, req, res, next) {

    res.json(await database.query(`SELECT * FROM ${table.name};`, []));
}

async function show(table, filteringField, filteringValue, req, res, next) {

    const showQueryResult = await baseRepository.showQuery(table, filteringField, filteringValue);

    if (!showQueryResult) {
        return next();
    }
    res.json(showQueryResult);
}

async function create(table, row, req, res, next) {

    const newId = baseRepository.createQuery(table, row);

    const newRow = await baseRepository.showQuery(table, 'id', newId);

    res.status(201).json(newRow);
}

async function update(table, filteringField, filteringValue, req, res, next) {

    const originalObject = await baseRepository.showQuery(table, filteringField, filteringValue);
    if (!originalObject) {
        return next();
    }
    delete originalObject.id;

    const receivedObject = req.body;
    for (const key of Object.keys(originalObject)) {
        if (!(key in receivedObject)) {
            const error = new Error(`Missing '${key}' field in your request.`);
            error.status = 400;
            return next(error);
        }
    };
    for (const key of Object.keys(receivedObject)) {
        if (!(key in originalObject)) {
            const error = new Error(`Invalid '${key}' field in your request.`);
            error.status = 400;
            return next(error);
        }
    };

    const updateQuerySql = `UPDATE ${table.name}
                            SET ${Object.keys(originalObject).map(key => `${key} = ?`).join(', ')}
                            WHERE ${filteringField} = ?;`;

    await database.query(updateQuerySql, [...Object.values(receivedObject), filteringValue]);

    const updatedRow = await baseRepository.showQuery(table, filteringField, filteringValue);

    res.json(updatedRow);
}

async function modify(table, filteringField, filteringValue, req, res, next) {

    const showQueryResult = await baseRepository.showQuery(table, filteringField, filteringValue);
    if (!showQueryResult) {
        return next();
    }
    delete showQueryResult.id;

    const receivedObject = req.body;
    const sanitizedObject = {};
    Object.keys(receivedObject).forEach(key => {
        if (key in showQueryResult) {
            sanitizedObject[key] = receivedObject[key];
        }
    });

    const modifyQuery = `UPDATE ${table.name}
                         SET ${Object.keys(sanitizedObject).map(key => `${key} = ?`).join(', ')}
                         WHERE ${filteringField} = ?;`;

    await database.query(modifyQuery, [...Object.values(sanitizedObject), filteringValue]);

    const updatedRow = await baseRepository.showQuery(table, filteringField, filteringValue);

    res.send(updatedRow);
}

async function destroy(table, filteringField, filteringValue, req, res, next) {

    const destroyQuerySql = `DELETE FROM ${table.name}
                             WHERE ${filteringField} = ?;`;

    const showQueryResult = await baseRepository.showQuery(table, filteringField, filteringValue);

    if (!showQueryResult) {
        return next();
    }
    await database.query(destroyQuerySql, [filteringValue]);

    res.sendStatus(204);
}

module.exports = {
    index,
    show,
    create,
    update,
    modify,
    destroy
};