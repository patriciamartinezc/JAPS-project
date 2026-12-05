const db = require("../db/connection");

const COLUMNS = "id, order_id AS orderId, garment_id AS garmentId, quantity, size";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM order_items ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM order_items WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO order_items (order_id, garment_id, quantity, size) VALUES (?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE order_items SET order_id = ?, garment_id = ?, quantity = ?, size = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM order_items WHERE id = ?");

function all() {
  return selectAllStmt.all();
}

function find(id) {
  if (!Number.isInteger(id)) return null;
  return selectByIdStmt.get(id) ?? null;
}

function insert(data) {
  const info = insertStmt.run(data.orderId, data.garmentId, data.quantity, data.size);
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(data.orderId, data.garmentId, data.quantity, data.size, id);
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };