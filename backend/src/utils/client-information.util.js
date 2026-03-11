function getClientProtocol() {
    return process.env.CLIENT_PROTOCOL;
}

function getClientHost() {
    return process.env.CLIENT_HOST;
}

function getClientPort() {
    return process.env.CLIENT_PORT;
}

function getClientUrl() {
    return `${getClientProtocol()}://${getClientHost()}:${getClientPort()}`;
}

module.exports = {
    getClientProtocol,
    getClientHost,
    getClientPort,
    getClientUrl
};