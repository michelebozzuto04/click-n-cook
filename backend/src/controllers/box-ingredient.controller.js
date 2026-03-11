const baseController = require('./base.controller.js');

const database = require('../config/database.js');

const table = {
    name: 'box_ingredient',
    fields: {
        box_id: null,
        ingredient_id: null,
        quantity: null,
        unit: null
    }
}

async function index(req, res, next) {
    await baseController.index(table, req, res, next);
}

async function show(req, res, next) {
    await baseController.show(table, 'id', req.params.id, req, res, next);
}

async function create(req, res, next) {
    await baseController.create(table, req.body, req, res, next);
}

async function update(req, res, next) {
    await baseController.update(table, 'id', req.params.id, req, res, next);
}

async function modify(req, res, next) {
    await baseController.modify(table, 'id', req.params.id, req, res, next)
}

async function destroy(req, res, next) {
    await baseController.destroy(table, 'id', req.params.id, req, res, next);
}

module.exports = {
    index,
    show,
    create,
    update,
    modify,
    destroy
};