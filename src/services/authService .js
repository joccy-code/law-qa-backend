const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

exports.register = async ({ fullName, email, password }) => {
  if (!fullName || !email || !password) {
    throw new Error("fullName, email, and password are required");
  }

  const existingUser = await User.findUserByEmail(email);
  if (existingUser) throw new Error("Email already registered");

  const hashedPassword = await bcrypt.hash(password, 10);
  return await User.createUser({ fullName, email, password: hashedPassword });
};

exports.login = async ({ email, password }) => {
  if (!email || !password) throw new Error("email and password are required");

  const user = await User.findUserByEmail(email);
  if (!user) throw new Error("User not found");

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return token;
};
