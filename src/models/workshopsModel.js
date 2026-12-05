const db = require("../db/connection");

const COLUMNS = "id, name, city, employees, family_run AS familyRun";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM workshops ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM workshops WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO workshops (name, city, employees, family_run) VALUES (?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE workshops SET name = ?, city = ?, employees = ?, family_run = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM workshops WHERE id = ?");

function toRow(row) {
  return { ...row, familyRun: row.familyRun === 1 };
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
  const info = insertStmt.run(data.name, data.city, data.employees, data.familyRun ? 1 : 0);
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(data.name, data.city, data.employees, data.familyRun ? 1 : 0, id);
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };