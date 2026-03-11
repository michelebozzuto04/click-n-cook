const express = require('express');

const regionsController = require('../controllers/regions.controller.js');

const regionsRoutes = express.Router();

regionsRoutes.get('/', regionsController.index);
regionsRoutes.get('/:id', regionsController.show);
regionsRoutes.post('/', regionsController.create);
regionsRoutes.put('/:id', regionsController.update);
regionsRoutes.patch('/:id', regionsController.modify);
regionsRoutes.delete('/:id', regionsController.destroy);

module.exports = regionsRoutes;