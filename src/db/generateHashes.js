/*
  src/db/generateHashes.js - generates hashes for demo accounts
  Web Application Programming (G247) · CUNEF Escuela Politécnica Superior
  Group: Jimena Gil - Ariadna Calzado - Sofía Rodríguez - Patricia Martínez

  Generates bcrypt password hashes for the demo users in seed.sql.
  These accounts are for local testing only.
*/

const bcrypt = require("bcryptjs");

async function generateHashes() {
  const adminHash = await bcrypt.hash("JapsAdmin123", 10);
  const customerHash = await bcrypt.hash("JapsCustomer123", 10);

  console.log("Admin hash:", adminHash);
  console.log("Customer hash:", customerHash);
}

generateHashes();