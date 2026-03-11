const express = require('express');

const boxIngredientController = require('../controllers/box-ingredient.controller.js');

const boxIngredientRoutes = express.Router();

boxIngredientRoutes.get('/', boxIngredientController.index);
boxIngredientRoutes.get('/:id', boxIngredientController.show);
boxIngredientRoutes.post('/', boxIngredientController.create);
boxIngredientRoutes.put('/:id', boxIngredientController.update);
boxIngredientRoutes.patch('/:id', boxIngredientController.modify);
boxIngredientRoutes.delete('/:id', boxIngredientController.destroy);

module.exports = boxIngredientRoutes;