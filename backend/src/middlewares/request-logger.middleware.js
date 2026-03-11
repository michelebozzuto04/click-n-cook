const timeInformation = require('../utils/time-information.util.js');

const requestLoggerMiddleware = (req, res, next) => {

    let requestIcon = null;

    switch (true) {

        case req.originalUrl === '/':
            requestIcon = '🏡';
            break;

        case req.originalUrl.startsWith('/api/boxes'):
            requestIcon = '📦';
            break;

        case req.originalUrl.startsWith('/api/costumers'):
            requestIcon = '🧑';
            break;

        case req.originalUrl.startsWith('/api/ingredients'):
            requestIcon = '🥚';
            break;

        case req.originalUrl.startsWith('/api/invoices'):
            requestIcon = '🧾';
            break;

        case req.originalUrl.startsWith('/api/medias'):
            requestIcon = '📷';
            break;

        case req.originalUrl.startsWith('/api/regions'):
            requestIcon = '🇮🇹';
            break;

        case req.originalUrl.startsWith('/api/tags'):
            requestIcon = '🏷️';
            break;

        default:
            requestIcon = '❓';
            break;

    }

    console.log(`${timeInformation.getTimestamp()} 🌐${req.ip} ⚙️${req.method} ${requestIcon}${process.env.SERVER_PROTOCOL}://${process.env.SERVER_HOST}:${process.env.SERVER_PORT}${req.originalUrl}`);

    next();

}

module.exports = requestLoggerMiddleware;