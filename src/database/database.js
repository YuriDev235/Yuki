const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'profile.db');
const db = new Database(dbPath);

console.log('Yuki DB conectado!');

db.prepare(`
    CREATE TABLE IF NOT EXISTS usuarios (
        id TEXT PRIMARY KEY,
        saldo INTEGER DEFAULT 0,
        ultimo_daily INTEGER DEFAULT 0
    )
`).run();

function criarUsuario(id) {
    db.prepare(`
        INSERT OR IGNORE INTO usuarios (id, saldo)
        VALUES (?, 0)
    `).run(id);
}

module.exports = { db, criarUsuario };
