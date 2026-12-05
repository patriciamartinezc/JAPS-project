const fs = require('node:fs');
const path = require('node:path');

const databaseFile = process.env.DATABASE_FILE;

if (!databaseFile) {
  throw new Error('DATABASE_FILE is not set. Define it in the environment, e.g. DATABASE_FILE=./app.db');
}

// Delete the database (and SQLite side files) BEFORE loading connection.js or migrate.js.
for (const suffix of ['', '-wal', '-shm', '-journal']) {
  fs.rmSync(databaseFile + suffix, { force: true });
}

const db = require('./connection');
const { migrate } = require('./migrate');

migrate();

const seedSql = fs.readFileSync(path.join(__dirname, '..', '..', 'seed.sql'), 'utf8');
db.transaction(() => {
  db.exec(seedSql);
})();

db.close();
console.log('Database rebuilt');