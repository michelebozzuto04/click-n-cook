const timeInformation = require('../utils/time-information.util.js');

function captureNotFoundResource(req, res, next) {

    res.status(404).json({
        error: true,
        errorCode: 404,
        errorText: 'Not Found'
    });

    console.error(`${timeInformation.getTimestamp()} 🚨Error 404 (Not Found) on last request.`);
}

function captureErrors(err, req, res, next) {

    let errorCode = err.status;
    let errorMessage = err.message;

    let statusText = null;
    let badErrorCode = false;

    switch (errorCode) {

        case 400:
            statusText = `Bad Request`;
            break;

        case 404:
            statusText = 'Not Found';
            break;

        case 409:
            statusText = 'Conflict';
            break;

        case 422:
            statusText = 'Unprocessable Entity';
            break;

        case 500:
            statusText = 'Internal Server Error';
            break;

        case undefined:
            badErrorCode = true;
            statusText = 'Undefined Error';
            break;

        case null:
            badErrorCode = true;
            statusText = 'Null Error';
            break;

        default:
            badErrorCode = true;
            statusText = 'Unknow Error';
            break;
    }

    if (badErrorCode) {
        errorCode = 500;
    }

    if (!errorMessage) {
        errorMessage = 'No error details available.';
    }

    res.status(errorCode).json({
        error: true,
        errorCode: errorCode,
        statusText: statusText,
        errorMessage: errorMessage
    });

    console.error(`${timeInformation.getTimestamp()} 🚨Error ${errorCode} (${statusText}) on last request ❓${errorMessage}`);
}

module.exports = {
    captureNotFoundResource,
    captureErrors
};