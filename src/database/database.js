const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'yuki.db');

const db = new Database(dbPath);

console.log('Yuki DB conectado! ');

module.exports = db;