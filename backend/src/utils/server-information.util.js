function getServerProtocol() {
    return process.env.SERVER_PROTOCOL;
}

function getServerHost() {
    return process.env.SERVER_HOST;
}

function getServerPort() {
    return process.env.SERVER_PORT;
}

function getServerUrl() {
    return `${getServerProtocol()}://${getServerHost()}:${getServerPort()}`;
}

module.exports = {
    getServerProtocol,
    getServerHost,
    getServerPort,
    getServerUrl
};