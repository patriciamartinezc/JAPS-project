const db = require("../db/connection");

const COLUMNS = "id, title, season, description, published, image";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM looks ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM looks WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO looks (title, season, description, published, image) VALUES (?, ?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE looks SET title = ?, season = ?, description = ?, published = ?, image = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM looks WHERE id = ?");

function toRow(row) {
  return { ...row, published: row.published === 1 };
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
    data.title,
    data.season,
    data.description,
    data.published ? 1 : 0,
    data.image ?? ""
  );
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(
    data.title,
    data.season,
    data.description,
    data.published ? 1 : 0,
    data.image ?? "",
    id
  );
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

module.exports = { all, find, insert, replace, remove };