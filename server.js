const express = require("express");
const dotenv = require("dotenv");
const authRoutes = require("./src/routes/auth");
const db = require("./src/config/db"); // DB connection

dotenv.config();
const app = express();

app.use(express.json()); // Parse JSON
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
