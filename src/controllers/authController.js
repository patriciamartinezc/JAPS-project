// JAPS - Practice 2, Part B
// Authors: Jimena Gil, Ariadna Calzado, Sofia Rodriguez, Patricia Martinez
// Handles user registration, login and authenticated profile requests.

const { users } = require("../models");
const { validateSignup, validateLogin } = require("../validators/authValidator");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function signup(req, res) {
  const { valid, errors } = validateSignup(req.body);

  if (!valid) {
    return res.status(400).json({ errors });
  }

  const data = req.body;
  const email = data.email.trim().toLowerCase();

  if (users.findByEmail(email)) {
  return res.status(409).json({ error: "Email already registered" });
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  const created = users.create({
    name: data.name.trim(),
    email: email,
    password_hash: passwordHash
  });

  res.status(201).json({
    id: created.id,
    name: created.name,
    email: created.email,
    role: created.role,
    created_at: created.created_at
  });
}

async function login(req, res) {
  const { valid, errors } = validateLogin(req.body);

  if (!valid) {
    return res.status(400).json({ errors });
  }

  const data = req.body;
  const email = data.email.trim().toLowerCase();

  const user = users.findByEmail(email);

  if (!user) {
   return res.status(401).json({ error: "Invalid credentials" });
  }

  const validPassword = await bcrypt.compare(
    data.password,
    user.password_hash
  );

  if (!validPassword) {
   return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.status(200).json({ token });
}

function me(req, res) {
  const user = users.findById(req.user.id);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

    res.status(200).json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    created_at: user.created_at
  });
}

module.exports = { signup, login, me };