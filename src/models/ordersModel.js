const db = require("../db/connection");

const COLUMNS = "id, customer_id AS customerId, status, country, total";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM orders ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM orders WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO orders (customer_id, status, country, total) VALUES (?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE orders SET customer_id = ?, status = ?, country = ?, total = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM orders WHERE id = ?");

function all() {
  return selectAllStmt.all();
}

function find(id) {
  if (!Number.isInteger(id)) return null;
  return selectByIdStmt.get(id) ?? null;
}

function insert(data) {
  const info = insertStmt.run(data.customerId, data.status, data.country, data.total);
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(data.customerId, data.status, data.country, data.total, id);
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };