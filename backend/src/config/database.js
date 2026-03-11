const mysql2 = require('mysql2/promise');

const timeInformation = require('../utils/time-information.util.js');

const database = {

    connection: null,

    connectionOptions: {
        host: process.env.DATABASE_HOST,
        port: process.env.DATABASE_PORT,
        user: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_DATABASE,
        decimalNumbers: true
    },

    createConnection: async function () {

        try {

            this.connection = await mysql2.createConnection(this.connectionOptions);
            console.log(`${timeInformation.getTimestamp()} ✅Successfully connected to database.`);
            console.log(`${timeInformation.getTimestamp()} 💪Ready to accept clients requests.`);

        } catch (connectionError) {

            throw new Error(`${timeInformation.getTimestamp()} 🚨Error connecting to database: ${connectionError}`);
        }

    },

    query: async function (query, parameters) {

        const [rows] = await this.connection.query(query, parameters);

        return rows;
    }

}

database.createConnection();

module.exports = database;