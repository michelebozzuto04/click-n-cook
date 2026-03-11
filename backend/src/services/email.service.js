const nodemailer = require('nodemailer');

async function send(to, subject, text) {

    try {

        const nodemailerTransporter = nodemailer.createTransport({
            service: process.env.NODEMAILER_SERVICE,
            auth: {
                user: process.env.NODEMAILER_AUTH_USER,
                pass: process.env.NODEMAILER_AUTH_PASS
            }
        });

        return await nodemailerTransporter.sendMail({
            from: process.env.NODEMAILER_AUTH_USER,
            to,
            subject,
            text
        });

    } catch (nodemailerError) {

        const error = new Error(`Errore durante l'invio delle email di conferma dell'ordine: ${nodemailerError}`);
        error.status = 500;
        next(error);
        
    }

}

module.exports = {
    send
};