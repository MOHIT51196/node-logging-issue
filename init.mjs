import Database from './db.mjs';
import fs from 'node:fs';

async function seedDatabase() {
    const db = new Database('test.db');

    try {
        console.log('Connecting to database...');
        await db.connect();

        console.log('Creating products table...');
        await db.createTable('products', [
            'id INTEGER PRIMARY KEY AUTOINCREMENT',
            'name TEXT',
            'latency INTEGER'
        ]);

        console.log('Inserting 10000 records...');
        const startTime = Date.now();
        
        const consoleNames = ['PlayStation 5', 'Xbox Series X', 'Nintendo Switch', 'PC', 'Steam Deck'];
        const values = [];
        
        for (let i = 0; i < 10000; i++) {
            const consoleName = consoleNames[i % consoleNames.length];
            const latency = Math.floor(Math.random() * 100) + 1; // Random latency between 1-100ms
            values.push([consoleName, latency]);
        }
        
        await db.executeInTransaction(
            'INSERT INTO products (name, latency) VALUES (?, ?)',
            values
        );
        
        const endTime = Date.now();
        const duration = ((endTime - startTime) / 1000).toFixed(2);
        
        console.log(`✓ Successfully inserted 10000 records in ${duration} seconds`);
        
        await db.disconnect();
        console.log('Database seeding completed!');
    } catch (error) {
        console.error('Error seeding database:', error);
        await db.disconnect();
        process.exit(1);
    }
}

if (!fs.existsSync('test.db')) {
    seedDatabase();
} else {
    console.log('Database already exists, skipping seeding...');
}
