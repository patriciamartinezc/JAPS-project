const db = require("../db/connection");

const COLUMNS = "id, customer_id AS customerId, store_id AS storeId, description, status";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM repairs ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM repairs WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO repairs (customer_id, store_id, description, status) VALUES (?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE repairs SET customer_id = ?, store_id = ?, description = ?, status = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM repairs WHERE id = ?");

function all() {
  return selectAllStmt.all();
}

function find(id) {
  if (!Number.isInteger(id)) return null;
  return selectByIdStmt.get(id) ?? null;
}

function insert(data) {
  const info = insertStmt.run(data.customerId, data.storeId, data.description, data.status);
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(data.customerId, data.storeId, data.description, data.status, id);
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };