const express = require('express');

const boxTagController = require('../controllers/box-tag.controller.js');

const boxTagRoutes = express.Router();

boxTagRoutes.get('/', boxTagController.index);
boxTagRoutes.get('/:id', boxTagController.show);
boxTagRoutes.post('/', boxTagController.create);
boxTagRoutes.put('/:id', boxTagController.update);
boxTagRoutes.patch('/:id', boxTagController.modify);
boxTagRoutes.delete('/:id', boxTagController.destroy);

module.exports = boxTagRoutes;