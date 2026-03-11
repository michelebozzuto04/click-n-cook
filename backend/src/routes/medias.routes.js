const express = require('express');

const mediasController = require('../controllers/medias.controller.js');

const mediasRoutes = express.Router();

mediasRoutes.get('/', mediasController.index);
mediasRoutes.get('/:id', mediasController.show);
mediasRoutes.post('/', mediasController.create);
mediasRoutes.put('/:id', mediasController.update);
mediasRoutes.patch('/:id', mediasController.modify);
mediasRoutes.delete('/:id', mediasController.destroy);

module.exports = mediasRoutes;