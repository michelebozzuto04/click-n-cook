const express = require('express');
const corsMiddleware = require('cors');

const requestLoggerMiddleware = require('./middlewares/request-logger.middleware.js');
const errorHandlerMiddleware = require('./middlewares/error-handler.middleware.js');

const timeInformation = require('./utils/time-information.util.js');
const serverInformation = require('./utils/server-information.util.js');
const clientInformation = require('./utils/client-information.util.js');

const boxIngredientRoutes = require('./routes/box-ingredient.routes.js');
const boxInvoiceRoutes = require('./routes/box-invoice.routes.js');
const boxTagRoutes = require('./routes/box-tag.routes.js');
const boxesRoutes = require('./routes/boxes.routes.js');
const customersRoutes = require('./routes/customers.routes.js');
const ingredientsRoutes = require('./routes/ingredients.routes.js');
const invoicesRoutes = require('./routes/invoices.routes.js');
const mediasRoutes = require('./routes/medias.routes.js');
const regionsRoutes = require('./routes/regions.routes.js');
const tagsRoutes = require('./routes/tags.routes.js');

const app = express();

app.use(corsMiddleware());

app.use(express.static('public'));

app.use(express.json());

app.use(requestLoggerMiddleware);

app.get('/', (req, res) => {
    res.redirect(clientInformation.getClientUrl());
    console.log(`${timeInformation.getTimestamp()} ⏩Redirected request to ${clientInformation.getClientUrl()}`)
});

app.use('/api/box-ingredient', boxIngredientRoutes);
app.use('/api/box-invoice', boxInvoiceRoutes);
app.use('/api/box-tag', boxTagRoutes);
app.use('/api/boxes', boxesRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/ingredients', ingredientsRoutes);
app.use('/api/invoices', invoicesRoutes);
app.use('/api/medias', mediasRoutes);
app.use('/api/regions', regionsRoutes);
app.use('/api/tags', tagsRoutes);

app.use(errorHandlerMiddleware.captureNotFoundResource);
app.use(errorHandlerMiddleware.captureErrors);

app.listen(serverInformation.getServerPort(),() => {
    console.log(`${timeInformation.getTimestamp()} ⌛Server is listening on ${serverInformation.getServerUrl()}`);
});