const authService = require("../services/authService ");

exports.signup = async (req, res) => {
  try {
    const result = await authService.register(req.body);
    res.status(201).json({ message: "User registered successfully", result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const token = await authService.login(req.body);
    res.json({ message: "Login successful", token });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};
