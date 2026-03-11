const baseController = require('./base.controller.js');

const database = require('../config/database.js');

const table = {
    name: 'customers',
    fields: {
        id: null,
        first_name: null,
        last_name: null,
        email: null,
        phone_country_code: null,
        phone_number: null,
        tax_code: null,
        billing_country: null,
        billing_region: null,
        billing_province: null,
        billing_city: null,
        billing_postal_code: null,
        billing_address: null,
        shipping_country: null,
        shipping_region: null,
        shipping_province: null,
        shipping_city: null,
        shipping_postal_code: null,
        shipping_address: null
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