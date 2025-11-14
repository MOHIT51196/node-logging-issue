import sqlite from 'node:sqlite';

class Database {
    constructor(name) {
        this.name = name;
    }

    async connect() {
        this.db = new sqlite.DatabaseSync(this.name, {
            mode: sqlite.OPEN_READWRITE | sqlite.OPEN_CREATE
        });
    }

    async disconnect() {
        this.db.close();
    }

    async createTable(tableName, columns) {
        this.db.exec(`CREATE TABLE IF NOT EXISTS ${tableName} (${columns.join(', ')})`);
    }

    async query(query) {
        const stmt = this.db.prepare(query);
        return stmt.all();
    }

    async dropTable(tableName) {
        this.db.exec(`DROP TABLE IF EXISTS ${tableName}`);
    }

    #beginTransaction() {
        this.db.exec('BEGIN TRANSACTION');
    }

    #commit() {
        this.db.exec('COMMIT');
    }

    async executeInTransaction(sql, values) {
        this.#beginTransaction();
        const stmt = this.db.prepare(sql);
        
        for (const row of values) {
            stmt.run(...row);
        }
        
        this.#commit();
    }
}

export default Database;