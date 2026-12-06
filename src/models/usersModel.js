// JAPS - Practice 2, Part B
// Authors: Jimena Gil, Ariadna Calzado, Sofia Rodriguez, Patricia Martinez
// Handles database operations for user accounts.

const db = require("../db/connection");

const COLUMNS = "id, name, email, password_hash, role, created_at";

const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM users WHERE id= ?`);
const selectByEmailStmt = db.prepare(`SELECT ${COLUMNS} FROM users WHERE email = ?`);
const insertStmt = db.prepare(
  "INSERT INTO users (name, email, password_hash) VALUES (?,?,?)"
);
function findById(id) {
  if (!Number.isInteger(id)) return null;
  const row = selectByIdStmt.get(id);
  return row ? row : null;
}
function findByEmail(email) {
  if (typeof email !== "string") return null;
  const row = selectByEmailStmt.get(email);
  return row ? row : null;
}
function create(data) {
  const info = insertStmt.run(
    data.name,
    data.email,
    data.password_hash
  );
  return findById(Number(info.lastInsertRowid));
}
module.exports = { findById, findByEmail, create };