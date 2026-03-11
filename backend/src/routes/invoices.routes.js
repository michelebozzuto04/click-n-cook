const express = require('express');

const invoicesController = require('../controllers/invoices.controller.js');

const invoicesRoutes = express.Router();

invoicesRoutes.get('/', invoicesController.index);
invoicesRoutes.get('/:id', invoicesController.show);
invoicesRoutes.post('/', invoicesController.create);
invoicesRoutes.put('/:id', invoicesController.update);
invoicesRoutes.patch('/:id', invoicesController.modify);
invoicesRoutes.delete('/:id', invoicesController.destroy);

module.exports = invoicesRoutes;