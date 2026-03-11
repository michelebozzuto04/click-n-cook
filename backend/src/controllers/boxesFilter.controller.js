const database = require('../config/database.js');


exports.filter = async function (req, res, next) {
    let sql = 'SELECT * FROM `boxes` WHERE 1';
    const params = [];

    if (req.query.search) {
        sql += `
        AND (
            title LIKE ?
            OR description LIKE ?
            OR boxes.id IN (
                SELECT box_id
                FROM box_ingredient
                JOIN ingredients ON box_ingredient.ingredient_id = ingredients.id
                WHERE ingredients.name LIKE ?
            )
        )`;
        params.push('%' + req.query.search + '%');
        params.push('%' + req.query.search + '%');
        params.push('%' + req.query.search + '%');
    }
    if (req.query.region_name) {
        sql += ' AND boxes.region_id IN (SELECT id FROM regions WHERE regions.name LIKE ?)';
        params.push('%' + req.query.region_name + '%');
    }
    if (req.query.tags_name) {
        sql += ' AND boxes.id IN (SELECT box_id FROM box_tag JOIN tags ON box_tag.tag_id = tags.id WHERE tags.name LIKE ?)';
        params.push(req.query.tags_name);
    }
    if (req.query.price_min) {
        sql += ' AND (CASE WHEN discount_price > 0 THEN discount_price ELSE price END) >= ?';
        params.push(Number(req.query.price_min));
    }
    if (req.query.price_max) {
        sql += ' AND (CASE WHEN discount_price > 0 THEN discount_price ELSE price END) <= ?';
        params.push(Number(req.query.price_max));
    }
    if (req.query.order) {
        if (req.query.order === "title_asc") {
            sql += " ORDER BY title ASC";
        } else if (req.query.order === "title_desc") {
            sql += " ORDER BY title DESC";
        } else if (req.query.order === "price_desc") {
            sql += " ORDER BY (CASE WHEN discount_price > 0 THEN discount_price ELSE price END) DESC";
        } else if (req.query.order === "price_asc") {
            sql += " ORDER BY (CASE WHEN discount_price > 0 THEN discount_price ELSE price END) ASC";
        }
    }



    const boxes = await database.query(sql, params);
    if (!boxes || boxes.length === 0) {
        return res.status(404).json({ message: "Not Found" })
    }

    for (const box of boxes) {
        box.images = await database.query('SELECT * FROM `medias` WHERE `box_id` = ?', [box.id]);
        box.region = (await database.query('SELECT * FROM `regions` WHERE `id`= ?', [box.region_id]))[0];
        box.tags = await database.query('SELECT tags.* FROM tags JOIN box_tag ON tags.id = box_tag.tag_id WHERE box_tag.box_id = ?',
            [box.id]);
    }


    res.json(boxes);
}
