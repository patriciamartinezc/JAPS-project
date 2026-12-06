// JAPS - Practice 2, Part B
// Authors: Jimena Gil, Ariadna Calzado, Sofia Rodriguez, Patricia Martinez
// Defines the authentication endpoints.

const express = require("express");
const { signup, login, me } = require("../controllers/authController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", requireAuth, me);

module.exports = router;