const db = require("../db/connection");

const CATEGORIES = ["shirts", "dresses", "skirts", "jackets", "trousers", "shoes", "bags"];

const COLUMNS = "id, name, category, price, material, in_stock AS inStock, image";

const selectAllStmt = db.prepare(
  `SELECT ${COLUMNS} FROM garments
   WHERE (? = 0 OR name LIKE ? ESCAPE '\\')
     AND (? = 0 OR category = ?)
     AND (? IS NULL OR in_stock = ?)
   ORDER BY id`
);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM garments WHERE id = ?`);
const insertStmt = db.prepare(
  "INSERT INTO garments (name, category, price, material, in_stock, image) VALUES (?, ?, ?, ?, ?, ?)"
);
const updateStmt = db.prepare(
  "UPDATE garments SET name = ?, category = ?, price = ?, material = ?, in_stock = ?, image = ? WHERE id = ?"
);
const deleteStmt = db.prepare("DELETE FROM garments WHERE id = ?");
const statsTotalsStmt = db.prepare(
  `SELECT COUNT(*) AS total,
          COUNT(CASE WHEN in_stock = 1 THEN 1 END) AS inStock,
          COALESCE(ROUND(AVG(price), 2), 0) AS averagePrice
   FROM garments`
);
const statsByCategoryStmt = db.prepare(
  "SELECT category, COUNT(*) AS total FROM garments GROUP BY category"
);

function toRow(row) {
  return { ...row, inStock: row.inStock === 1 };
}

function escapeLike(text) {
  return text.replace(/[\\%_]/g, "\\$&");
}

function all(filters) {
  const { search, category, inStock } = filters || {};

  const searchText = typeof search === "string" ? search.trim() : "";
  const hasSearch = searchText !== "";
  const pattern = hasSearch ? `%${escapeLike(searchText)}%` : "";

  const hasCategory = typeof category === "string" && category !== "";
  const categoryValue = hasCategory ? category : "";

  const inStockValue = typeof inStock === "boolean" ? (inStock ? 1 : 0) : null;

  return selectAllStmt
    .all(hasSearch ? 1 : 0, pattern, hasCategory ? 1 : 0, categoryValue, inStockValue, inStockValue)
    .map(toRow);
}

function find(id) {
  if (!Number.isInteger(id)) return null;
  const row = selectByIdStmt.get(id);
  return row ? toRow(row) : null;
}

function insert(data) {
  const info = insertStmt.run(
    data.name,
    data.category,
    data.price,
    data.material,
    data.inStock ? 1 : 0,
    data.image ?? ""
  );
  return find(Number(info.lastInsertRowid));
}

function replace(id, data) {
  if (!Number.isInteger(id)) return null;
  const info = updateStmt.run(
    data.name,
    data.category,
    data.price,
    data.material,
    data.inStock ? 1 : 0,
    data.image ?? "",
    id
  );
  return info.changes === 0 ? null : find(id);
}

function remove(id) {
  if (!Number.isInteger(id)) return false;
  return deleteStmt.run(id).changes > 0;
}

function stats() {
  const totals = statsTotalsStmt.get();
  const byCategory = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  for (const row of statsByCategoryStmt.all()) {
    byCategory[row.category] = row.total;
  }
  return {
    total: totals.total,
    inStock: totals.inStock,
    averagePrice: totals.averagePrice,
    byCategory,
  };
}

module.exports = { all, find, insert, replace, remove, stats };