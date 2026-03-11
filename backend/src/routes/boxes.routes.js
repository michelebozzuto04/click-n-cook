const express = require('express');

const boxesController = require('../controllers/boxes.controller.js');
const boxesFilterController = require('../controllers/boxesFilter.controller.js')

const boxesRoutes = express.Router();

boxesRoutes.get('/', boxesController.index);
boxesRoutes.get('/:slug', boxesController.show);
boxesRoutes.post('/', boxesController.create);
boxesRoutes.put('/:id', boxesController.update);
boxesRoutes.patch('/:id', boxesController.modify);
boxesRoutes.delete('/:id', boxesController.destroy);
boxesRoutes.get('/filter', boxesFilterController.filter)

module.exports = boxesRoutes;