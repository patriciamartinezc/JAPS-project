const db = require("../db/connection");

const COLUMNS = "id, full_name AS fullName, email, city, newsletter";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM customers ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM customers WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO customers (full_name, email, city, newsletter) VALUES (?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE customers SET full_name = ?, email = ?, city = ?, newsletter = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM customers WHERE id = ?");

function toRow(row) {
  return { ...row, newsletter: row.newsletter === 1 };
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
  const info = insertStmt.run(
    data.fullName,
    data.email,
    data.city,
    data.newsletter ? 1 : 0
  );
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(
    data.fullName,
    data.email,
    data.city,
    data.newsletter ? 1 : 0,
    id
  );
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };