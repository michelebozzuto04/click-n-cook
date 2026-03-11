const express = require('express');

const boxInvoiceController = require('../controllers/box-invoice.controller.js');

const boxInvoiceRoutes = express.Router();

boxInvoiceRoutes.get('/', boxInvoiceController.index);
boxInvoiceRoutes.get('/:id', boxInvoiceController.show);
boxInvoiceRoutes.post('/', boxInvoiceController.create);
boxInvoiceRoutes.put('/:id', boxInvoiceController.update);
boxInvoiceRoutes.patch('/:id', boxInvoiceController.modify);
boxInvoiceRoutes.delete('/:id', boxInvoiceController.destroy);

module.exports = boxInvoiceRoutes;