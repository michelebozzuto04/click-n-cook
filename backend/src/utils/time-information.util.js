function getTimestamp() {
    const timestamp = new Date();
    return `🗓️${timestamp.toLocaleDateString()} 🕘${timestamp.toLocaleTimeString()}`;
}

module.exports = {
    getTimestamp
};