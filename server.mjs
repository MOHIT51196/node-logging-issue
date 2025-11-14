import express from 'express';
import fs from 'fs';
import Database from './db.mjs';
import { someProcessing } from './utils.mjs';

const port = process.env.PORT || 8080;
const app = express();
const db = new Database('test.db');

app.use(express.json());

app.get('/products', async (req, res) => {
    // console.log('fetching all products');   // adding synchronous logging
    const products = await db.query('SELECT * FROM products');
    const records = someProcessing(products);
    // console.log(`fetched ${records.length} records successfully`);   // adding synchronous logging
    res.json({ count: records.length, records });
});

app.get('/products/:id', async (req, res) => {
    const product = await db.query(`SELECT * FROM products WHERE id = ${req.params.id}`);
    res.json({ product });
});

app.listen(port, async () => {
    db.connect().then(() => {
        db.createTable('products', [
            'id INTEGER PRIMARY KEY AUTOINCREMENT',
            'name TEXT',
            'latency INTEGER'
        ]);
    }).catch(() => process.exit(1));
});

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

async function shutdown() {
    await db.dropTable('products');
    await db.disconnect();
    await fs.promises.unlink('test.db');
    process.exit(0);
}