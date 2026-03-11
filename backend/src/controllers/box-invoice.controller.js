const baseController = require('./base.controller.js');

const baseRepository = require('../repositories/base.repository.js');

const logger = require('../utils/logger.util.js');
const emailService = require('../services/email.service.js');
const database = require('../config/database.js');

const table = {
    name: 'box_invoice',
    fields: {
        box_id: null,
        invoice_id: null,
        price: null,
        discount_price: null,
        quantity: null
    }
};

async function index(req, res, next) {
    await baseController.index(table, req, res, next);
}

async function show(req, res, next) {
    await baseController.show(table, 'id', req.params.id, req, res, next);
}

async function create(req, res, next) {

    logger.log('💰New order request:');
    const requestedTransaction = req.body;
    console.log(requestedTransaction);
    const requestedBoxes = requestedTransaction.box_invoice;
    let message = null;

    logger.log('📦Started comparing boxes information with the ones in the database...');
    let boxIndex = 1;
    for (const requestedBox of requestedBoxes) {
        logger.log(`📦Analyzing box ${boxIndex}...`);

        logger.log('📦Checking box existence...');
        logger.log('📦Trying to fetch box information from the database...');
        const requestedBoxRealInformation = await baseRepository.showQuery({ name: 'boxes' }, 'id', requestedBox.box_id);
        if (!requestedBoxRealInformation) {
            const error = new Error('Il tuo ordine contiene prodotti non più esistenti.');
            message = error.message;
            error.status = 409;
            return next(error);
        }
        logger.logSuccess('Box exists.');
        console.log(requestedBoxRealInformation);

        logger.log('📦Checking box quantity...');
        if (requestedBox.quantity > requestedBoxRealInformation.quantity) {
            const error = new Error(`La quantità di box disponibili per essere ordinate di "${requestedBoxRealInformation.title}" è diversa da quella attesa (ordine: ${requestedBox.quantity} - sistema: ${requestedBoxRealInformation.quantity}).`);
            error.status = 409;
            message = error.message;
            return next(error);
        }
        logger.logSuccess('Box quantity available.');

        logger.log('📦Checking box price...');
        if (requestedBox.price != requestedBoxRealInformation.price) {
            const error = new Error(`Il prezzo della box "${requestedBoxRealInformation.title}" è diverso rispetto a quello atteso (ordine: ${requestedBox.price} € - sistema: ${requestedBoxRealInformation.price} €).`);
            error.status = 409;
            message = error.message;
            return next(error);
        }
        logger.logSuccess('Box price is unchanged.');

        logger.log('📦Checking box discounted price...');
        if (requestedBox.discount_price != requestedBoxRealInformation.discount_price) {
            const error = new Error(`Il prezzo scontato della box "${requestedBoxRealInformation.title}" è diverso rispetto a quello atteso (ordine: ${requestedBox.discount_price} € - sistema: ${requestedBoxRealInformation.discount_price} €).`);
            error.status = 409;
            message = error.message;
            return next(error);
        }
        logger.logSuccess('Box discounted price is unchanged.');

        logger.logSuccess(`Box ${boxIndex} approved.`);
        boxIndex++;
    }
    logger.logSuccess('Finished approving boxes.');

    logger.log('💲Started calculating order total price...');
    logger.log('💲Calculating boxes total price...');
    let realOrderTotalPrice = 0;
    for (const requestedBox of requestedBoxes) {
        if (requestedBox.discount_price > 0) {
            realOrderTotalPrice += requestedBox.discount_price * requestedBox.quantity;
        } else {
            realOrderTotalPrice += requestedBox.price * requestedBox.quantity;
        }
    }
    logger.log('💲Checking shipping cost...');
    const REAL_SHIPPING_COST = 9.90;
    if (requestedTransaction.invoice.shipping_cost !== REAL_SHIPPING_COST) {
        const error = new Error(`Il costo della spedizione dell'ordine è diverso rispetto a quello atteso (ordine: ${requestedTransaction.invoice.shipping_cost} € - sistema: ${REAL_SHIPPING_COST} €).`);
        error.status = 409;
        message = error.message;
        return next(error);
    }
    logger.logSuccess('Shipping cost approved.');
    logger.log('💲Adding shipping costs...');
    if (realOrderTotalPrice < 60) {
        realOrderTotalPrice += REAL_SHIPPING_COST;
    }
    logger.log('💲Checking order total price...');
    if (requestedTransaction.invoice.total_price !== realOrderTotalPrice) {
        const error = new Error(`Il costo totale dell'ordine è diverso rispetto a quello atteso (ordine: ${requestedTransaction.invoice.total_price} € - sistema: ${realOrderTotalPrice} €).`);
        error.status = 409;
        message = error.message;
        return next(error);
    }
    logger.logSuccess('Order total price approved.');

    const realTransaction = {};
    realTransaction.box_invoice = [];

    logger.log('🧑Trying to insert customer data into database...');
    const newCustomerId = await baseRepository.createQuery({ name: 'customers' }, requestedTransaction.customer);
    logger.logSuccess('Customer data successfully inserted into database.');
    realTransaction.customer = await baseRepository.showQuery({ name: 'customers' }, 'id', newCustomerId);

    requestedTransaction.invoice.invoice_date = new Date().toISOString().replace('T', ' ').slice(0, 19);
    logger.log('🧾Trying to insert invoice data into database...');
    requestedTransaction.invoice.customer_id = newCustomerId;
    const newInvoiceId = await baseRepository.createQuery({ name: 'invoices' }, requestedTransaction.invoice);
    logger.logSuccess('Invoice data successfully inserted into database.');
    realTransaction.invoice = await baseRepository.showQuery({ name: 'invoices' }, 'id', newInvoiceId);

    logger.log('🔗Trying to insert box-invoice data into database...');
    for (const boxInvoice of requestedTransaction.box_invoice) {
        boxInvoice.invoice_id = newInvoiceId;
        const newBoxInvoiceId = await baseRepository.createQuery({ name: 'box_invoice' }, boxInvoice);
        realTransaction.box_invoice.push(await baseRepository.showQuery({ name: 'box_invoice' }, 'id', newBoxInvoiceId));
    }
    logger.logSuccess('box-invoice data successfully inserted into database.');

    logger.logSuccess(`Order #${realTransaction.invoice.id} confirmed!`);

    logger.logSuccess(`Gentile ${realTransaction.customer.first_name}, il tuo ordine è andato a buon fine!
        Riepilogo ordine:

        Identificativo: #${realTransaction.invoice.id},
        Totale: ${realTransaction.invoice.total_price} €
        Metodo di pagamanto: ${realTransaction.invoice.payment_method}
        Riceverai le tue box nel giro di 24/48 ore.
        Grazie per l'acquisto.
        `);

    emailService.send(requestedTransaction.customer.email, `Ordine su Click'n'cook confermato!`,
        `Gentile ${realTransaction.customer.first_name}, il tuo ordine è andato a buon fine!
        Riepilogo ordine:

        Identificativo: #${realTransaction.invoice.id},
        Totale: ${realTransaction.invoice.total_price} €
        Metodo di pagamanto: ${realTransaction.invoice.payment_method}
        Riceverai le tue box nel giro di 24/48 ore.
        Grazie per l'acquisto.`);

    emailService.send(process.env.RECEIPTS_EMAIL, `Nuovo ordine su Click'n'cook`,
        `Cliente: ${realTransaction.customer.first_name}
        Riepilogo ordine:

        Identificativo: #${realTransaction.invoice.id},
        Totale: ${realTransaction.invoice.total_price} €
        Metodo di pagamanto: ${realTransaction.invoice.payment_method}`);
    realTransaction.status = 201;
    realTransaction.message = message;
    res.status(201).json(realTransaction);
}

async function update(req, res, next) {
    await baseController.update(table, 'id', req.params.id, req, res, next);
}

async function modify(req, res, next) {
    await baseController.modify(table, 'id', req.params.id, req, res, next);
}

async function destroy(req, res, next) {
    await baseController.destroy(table, 'id', req.params.id, req, res, next);
}

module.exports = {
    index,
    show,
    create,
    update,
    modify,
    destroy
};