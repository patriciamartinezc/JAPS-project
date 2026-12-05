const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

const databaseFile = process.env.DATABASE_FILE;

if (!databaseFile) {
  throw new Error('DATABASE_FILE is not set. Define it in the environment, e.g. DATABASE_FILE=./app.db');
}

fs.mkdirSync(path.dirname(path.resolve(databaseFile)), { recursive: true });

const db = new Database(databaseFile);
db.exec('PRAGMA foreign_keys = ON');

module.exports = db;