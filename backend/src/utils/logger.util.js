const timeInformation = require('../utils/time-information.util.js');

const logParse = (logType, text) => {

    let logIcon = null;

    switch (logType) {

        case '':
            logIcon = '';
            break;

        case 'information':
            logIcon = '💬';
            break;

        case 'success':
            logIcon = '✅';
            break;

        case 'error':
            logIcon = '🚨';
            break;

        default:
            logIcon = '❓';
            break;

    }

    console.log(`${timeInformation.getTimestamp()} ${logIcon}${text}`);
}

function log(text) {
    logParse('', text);
}

function logInformation(text) {
    logParse('information', text);
}

function logSuccess(text) {
    logParse('success', text);
}

function logError(text) {
    logParse('error', text);
}

module.exports = {
    log,
    logInformation,
    logSuccess,
    logError
};