const db = require("../db/connection");

const COLUMNS = "id, garment_id AS garmentId, author, rating, comment";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM reviews ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM reviews WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO reviews (garment_id, author, rating, comment) VALUES (?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE reviews SET garment_id = ?, author = ?, rating = ?, comment = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM reviews WHERE id = ?");

function all() {
  return selectAllStmt.all();
}

function find(id) {
  if (!Number.isInteger(id)) return null;
  return selectByIdStmt.get(id) ?? null;
}

function insert(data) {
  const info = insertStmt.run(data.garmentId, data.author, data.rating, data.comment);
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(data.garmentId, data.author, data.rating, data.comment, id);
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };