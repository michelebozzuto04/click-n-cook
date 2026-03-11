const express = require('express');

const tagsController = require('../controllers/tags.controller.js');

const tagsRoutes = express.Router();

tagsRoutes.get('/', tagsController.index);
tagsRoutes.get('/:id', tagsController.show);
tagsRoutes.post('/', tagsController.create);
tagsRoutes.put('/:id', tagsController.update);
tagsRoutes.patch('/:id', tagsController.modify);
tagsRoutes.delete('/:id', tagsController.destroy);

module.exports = tagsRoutes;