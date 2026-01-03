var pg = require('pg');

const pool = new pg.Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'wcms_uat',
    password: '3009',
    port:'5432',
    max:10,
    connectionTimeoutMillis:50000,
})

    module.exports = pool; 