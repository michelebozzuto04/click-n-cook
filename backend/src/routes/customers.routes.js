const express = require('express');

const customersController = require('../controllers/customers.controller.js');

const customersRoutes = express.Router();

customersRoutes.get('/', customersController.index);
customersRoutes.get('/:id', customersController.show);
customersRoutes.post('/', customersController.create);
customersRoutes.put('/:id', customersController.update);
customersRoutes.patch('/:id', customersController.modify);
customersRoutes.delete('/:id', customersController.destroy);

module.exports = customersRoutes;