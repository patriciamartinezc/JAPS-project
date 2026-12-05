-- Clothing items sold by the brand.
CREATE TABLE garments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE CHECK (length(trim(name)) > 0 AND length(name) <= 60),
  category TEXT NOT NULL CHECK (category IN ('shirts', 'dresses', 'skirts', 'jackets', 'trousers', 'shoes', 'bags')), -- closed list: garment categories
  price REAL NOT NULL CHECK (price BETWEEN 1 AND 2000),
  material TEXT NOT NULL CHECK (length(trim(material)) > 0 AND length(material) <= 80),
  in_stock INTEGER NOT NULL CHECK (in_stock IN (0, 1)),
  image TEXT NOT NULL DEFAULT '' CHECK (length(image) <= 120)
);

-- Physical JAPS shops where customers can buy and bring items for repair.
CREATE TABLE stores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE CHECK (length(trim(name)) > 0 AND length(name) <= 60),
  city TEXT NOT NULL CHECK (city IN ('Madrid', 'Barcelona', 'Porto')), -- closed list: store cities
  address TEXT NOT NULL CHECK (length(trim(address)) > 0 AND length(address) <= 80),
  hours TEXT NOT NULL CHECK (length(trim(hours)) > 0 AND length(hours) <= 160),
  opens_sunday INTEGER NOT NULL CHECK (opens_sunday IN (0, 1)),
  image TEXT NOT NULL DEFAULT '' CHECK (length(image) <= 120)
);

-- Lookbook entries that show how garments are styled each season.
CREATE TABLE looks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL CHECK (length(trim(title)) > 0 AND length(title) <= 80),
  season TEXT NOT NULL CHECK (season IN ('autumn-2026', 'spring-2026')), -- closed list: lookbook seasons
  description TEXT NOT NULL CHECK (length(trim(description)) > 0 AND length(description) <= 300),
  published INTEGER NOT NULL CHECK (published IN (0, 1)),
  image TEXT NOT NULL DEFAULT '' CHECK (length(image) <= 120)
);

-- People who have an account with the brand.
CREATE TABLE customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL CHECK (length(trim(full_name)) > 0 AND length(full_name) <= 60),
  email TEXT NOT NULL UNIQUE CHECK (email LIKE '%_@_%._%' AND length(email) <= 80),
  city TEXT NOT NULL CHECK (length(trim(city)) > 0 AND length(city) <= 40),
  newsletter INTEGER NOT NULL CHECK (newsletter IN (0, 1))
);

-- Purchases placed by customers, with their status, destination country and total.
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  -- A customer who still has orders cannot be deleted, so order history is never lost.
  customer_id INTEGER NOT NULL REFERENCES customers (id) ON DELETE RESTRICT,
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'shipped', 'delivered')), -- closed list: order statuses
  country TEXT NOT NULL CHECK (country IN ('Spain', 'Portugal', 'Other')), -- closed list: destination countries
  total REAL NOT NULL CHECK (total BETWEEN 0 AND 10000)
);

-- The garments (with quantity and size) that make up each order.
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  -- Lines have no meaning without their order, so deleting an order deletes its lines.
  order_id INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  -- A garment that appears in an order cannot be deleted, so past orders stay accurate.
  garment_id INTEGER NOT NULL REFERENCES garments (id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  size TEXT NOT NULL CHECK (size IN ('XS', 'S', 'M', 'L', 'XL', 'XXL')), -- closed list: sizes
  UNIQUE (order_id, garment_id, size)
);

-- Free lifetime repair requests that customers leave at a store.
CREATE TABLE repairs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  -- A customer with repair requests cannot be deleted, so the repair record is kept.
  customer_id INTEGER NOT NULL REFERENCES customers (id) ON DELETE RESTRICT,
  -- A store with repair requests cannot be deleted, so we know where each repair was left.
  store_id INTEGER NOT NULL REFERENCES stores (id) ON DELETE RESTRICT,
  description TEXT NOT NULL CHECK (length(trim(description)) > 0 AND length(description) <= 200),
  status TEXT NOT NULL CHECK (status IN ('received', 'in-progress', 'done')) -- closed list: repair statuses
);

-- Customer reviews and ratings of garments.
CREATE TABLE reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  -- Reviews only make sense for an existing garment, so they are deleted with it.
  garment_id INTEGER NOT NULL REFERENCES garments (id) ON DELETE CASCADE,
  author TEXT NOT NULL CHECK (length(trim(author)) > 0 AND length(author) <= 40),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL CHECK (length(trim(comment)) > 0 AND length(comment) <= 300)
);

-- Fabrics used by the brand, with their origin and weight.
CREATE TABLE fabrics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE CHECK (length(trim(name)) > 0 AND length(name) <= 60),
  origin TEXT NOT NULL CHECK (origin IN ('Spain', 'Portugal', 'Italy')), -- closed list: fabric origins
  gsm INTEGER NOT NULL CHECK (gsm BETWEEN 20 AND 800),
  organic INTEGER NOT NULL CHECK (organic IN (0, 1))
);

-- Workshops where the garments are made.
CREATE TABLE workshops (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL CHECK (length(trim(name)) > 0 AND length(name) <= 60),
  city TEXT NOT NULL CHECK (length(trim(city)) > 0 AND length(city) <= 40),
  employees INTEGER NOT NULL CHECK (employees BETWEEN 1 AND 500),
  family_run INTEGER NOT NULL CHECK (family_run IN (0, 1))
);