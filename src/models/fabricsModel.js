const db = require("../db/connection");

const COLUMNS = "id, name, origin, gsm, organic";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM fabrics ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM fabrics WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO fabrics (name, origin, gsm, organic) VALUES (?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE fabrics SET name = ?, origin = ?, gsm = ?, organic = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM fabrics WHERE id = ?");

function toRow(row) {
  return { ...row, organic: row.organic === 1 };
}

function all() {
  return selectAllStmt.all().map(toRow);
}

function find(id) {
  if (!Number.isInteger(id)) return null;
  const row = selectByIdStmt.get(id);
  return row ? toRow(row) : null;
}

function insert(data) {
  const info = insertStmt.run(data.name, data.origin, data.gsm, data.organic ? 1 : 0);
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(data.name, data.origin, data.gsm, data.organic ? 1 : 0, id);
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };