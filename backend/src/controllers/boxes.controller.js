const baseController = require('./base.controller.js');

const database = require('../config/database.js');

const table = {
    name: 'boxes',
    fields: {
        id: null,
        slug: null,
        title: null,
        description: null,
        price: null,
        preparation_steps: null,
        quantity: null,
        discount_price: null,
        servings: null,
        preparation_time: null,
        preservation_time: null,
        calories: null,
        update_date: null,
        region_id: null,
        additions: null,
        allergens: null,
        equipments: null
    }
}

const queries = {
    index: 'SELECT * FROM `boxes`;',
    show: 'SELECT * FROM `boxes` WHERE `slug` = ?;',
    customers: 'SELECT * FROM `customers` WHERE `id` = ?;',
    ingredients: 'SELECT `ingredients`.* FROM `ingredients` JOIN `box_ingredient` ON `ingredients`.`id` = `box_ingredient`.`ingredient_id` JOIN `boxes` ON `box_ingredient`.`box_id` = `boxes`.`id` WHERE `boxes`.`id` = ?;',
    invoices: 'SELECT `invoices`.* FROM `invoices` JOIN `box_invoice` ON `invoices`.`id` = `box_invoice`.`invoice_id` JOIN `boxes` ON `box_invoice`.`box_id` = `boxes`.`id` WHERE `boxes`.`id` = ?;',
    medias: 'SELECT * FROM `medias` WHERE `box_id` = ?;',
    region: 'SELECT * FROM `regions` WHERE `id` = ?;',
    tags: 'SELECT `tags`.* FROM `tags` JOIN `box_tag` ON `tags`.`id` = `box_tag`.`tag_id` JOIN `boxes` ON `box_tag`.`box_id` = `boxes`.`id` WHERE `boxes`.`id` = ?;',
};

async function index(req, res, next) {

    const boxes = await database.query(queries.index, []);

    for (const box of boxes) {
        box.ingredients = await database.query(queries.ingredients, [box.id]);
        // box.invoices = await database.query(queries.invoices, [box.id]);
        // for (const invoice of box.invoices) {
        //     invoice.customer = (await database.query(queries.customers, [invoice.customer_id]))[0];
        // }
        box.medias = await database.query(queries.medias, [box.id]);
        for (const media of box.medias) {
            media.filename = `${process.env.SERVER_PROTOCOL}://${process.env.SERVER_HOST}:${process.env.SERVER_PORT}/images/boxes/${box.slug}/${media.filename}`;
        }
        box.region = (await database.query(queries.region, [box.region_id]))[0];
        box.region.image = `${process.env.SERVER_PROTOCOL}://${process.env.SERVER_HOST}:${process.env.SERVER_PORT}/images/regions/${box.region.image}`;
        box.tags = await database.query(queries.tags, [box.id]);
        for (const tag of box.tags) {
            tag.icon = `${process.env.SERVER_PROTOCOL}://${process.env.SERVER_HOST}:${process.env.SERVER_PORT}/icons/tags/${tag.icon}`;
        }

    }

    res.json(boxes);
}

async function show(req, res, next) {

    let box = await database.query(queries.show, [req.params.slug]);
    if (box.length === 0) {
        return next();
    }
    box = box[0];
    box.ingredients = await database.query(queries.ingredients, [box.id]);
    // box.invoices = await database.query(queries.invoices, [box.id]);
    // for (const invoice of box.invoices) {
    //     invoice.customer = (await database.query(queries.customers, [invoice.customer_id]))[0];
    // }
    box.medias = await database.query(queries.medias, [box.id]);
    for (const media of box.medias) {
        media.filename = `${process.env.SERVER_PROTOCOL}://${process.env.SERVER_HOST}:${process.env.SERVER_PORT}/images/boxes/${box.slug}/${media.filename}`;
    }
    box.region = (await database.query(queries.region, [box.region_id]))[0];
    box.region.image = `${process.env.SERVER_PROTOCOL}://${process.env.SERVER_HOST}:${process.env.SERVER_PORT}/images/regions/${box.region.image}`;
    box.tags = await database.query(queries.tags, [box.id]);
    for (const tag of box.tags) {
        tag.icon = `${process.env.SERVER_PROTOCOL}://${process.env.SERVER_HOST}:${process.env.SERVER_PORT}/icons/tags/${tag.icon}`;
    }

    res.json(box);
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