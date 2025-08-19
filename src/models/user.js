const db = require("../config/db");

const findUserByEmail = async (email) => {
  const sql = "SELECT * FROM users WHERE email = ?";
  const [rows] = await db.promise().query(sql, [email]);
  return rows[0]; // returns undefined if user not found
};

const createUser = async ({ fullName, email, password, role = "user" }) => {
  const sql = "INSERT INTO users (fullName, email, password, role) VALUES (?, ?, ?, ?)";
  await db.promise().query(sql, [fullName, email, password, role]);
  return { fullName, email, role };
};

module.exports = { findUserByEmail, createUser };
