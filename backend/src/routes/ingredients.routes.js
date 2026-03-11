const express = require('express');

const ingredientsController = require('../controllers/ingredients.controller.js');

const ingredientsRoutes = express.Router();

ingredientsRoutes.get('/', ingredientsController.index);
ingredientsRoutes.get('/:id', ingredientsController.show);
ingredientsRoutes.post('/', ingredientsController.create);
ingredientsRoutes.put('/:id', ingredientsController.update);
ingredientsRoutes.patch('/:id', ingredientsController.modify);
ingredientsRoutes.delete('/:id', ingredientsController.destroy);

module.exports = ingredientsRoutes;