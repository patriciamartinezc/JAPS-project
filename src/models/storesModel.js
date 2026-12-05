const db = require("../db/connection");

const COLUMNS = "id, name, city, address, hours, opens_sunday AS opensSunday, image";

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM stores ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM stores WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO stores (name, city, address, hours, opens_sunday, image) VALUES (?, ?, ?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE stores SET name = ?, city = ?, address = ?, hours = ?, opens_sunday = ?, image = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM stores WHERE id = ?");

function toRow(row) {
  return { ...row, opensSunday: row.opensSunday === 1 };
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
    data.name,
    data.city,
    data.address,
    data.hours,
    data.opensSunday ? 1 : 0,
    data.image ?? ""
  );
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(
    data.name,
    data.city,
    data.address,
    data.hours,
    data.opensSunday ? 1 : 0,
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