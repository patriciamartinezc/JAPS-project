// JAPS - Practice 2, Part B
// Authors: Jimena Gil, Ariadna Calzado, Sofia Rodriguez, Patricia Martinez
// Validates signup and login request data.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateSignup(body) {
  const data = body || {};
  const errors = [];

// name - required, non-empty text, at most 60 characters
if (data.name === undefined) {
  errors.push({ field: "name", message: "name is required" });
} else if (typeof data.name !== "string" || data.name.trim() === "") {
  errors.push({ field: "name", message: "name must be a non-empty text" });
} else if (data.name.trim().length > 60) {
  errors.push({ field: "name", message: "name must be at most 60 characters" });
}

// email - required, an email address, at most 80 characters
if (data.email === undefined) {
  errors.push({ field: "email", message: "email is required" });
} else if (typeof data.email !== "string" || !EMAIL.test(data.email.trim())) {
  errors.push({ field: "email", message: "email must be an email address" });
} else if (data.email.trim().length > 80) {
  errors.push({ field: "email", message: "email must be at most 80 characters" });
}

// password - required, at least 8 characters
if (data.password === undefined) {
  errors.push({ field: "password", message: "password is required" });
} else if (typeof data.password !== "string") {
  errors.push({ field: "password", message: "password must be a string" });
} else if (data.password.length < 8) {
  errors.push({ field: "password", message: "password must be at least 8 characters" });
}
return { valid: errors.length === 0, errors };
}

function validateLogin(body) {
  const data = body || {};
  const errors = [];

if (data.email === undefined) {
  errors.push({ field: "email", message: "email is required" });
} else if (typeof data.email !== "string" || !EMAIL.test(data.email.trim())) {
  errors.push({ field: "email", message: "email must be an email address" });
} else if (data.email.trim().length > 80) {
  errors.push({ field: "email", message: "email must be at most 80 characters" });
}

if (data.password === undefined) {
  errors.push({ field: "password", message: "password is required" });
} else if (typeof data.password !== "string") {
  errors.push({ field: "password", message: "password must be a string" });
} else if (data.password.length < 8) {
  errors.push({ field: "password", message: "password must be at least 8 characters" });
}
  return { valid: errors.length === 0, errors };
}

module.exports = { validateSignup, validateLogin };