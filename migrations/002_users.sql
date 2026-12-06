-- JAPS - Practice 2, Part B
-- Authors: Jimena Gil, Ariadna Calzado, Sofia Rodriguez, Patricia Martinez
-- Creates the users table for authentication and role-based authorization.

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL CHECK (length(trim(name)) > 0 AND length(name) <= 60),
  email TEXT NOT NULL UNIQUE CHECK (email LIKE '%_@_%._%' AND length(email) <= 80),
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN('admin','customer')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP 
);