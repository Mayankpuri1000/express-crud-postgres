import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Joi from "joi";
import pool from "./config/db.js";

// Route imports
import userRoutes from "./routes/userRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import createUserTable from "./data/createUsersTable.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

app.use("/api", userRoutes);

// Error handling middleware
app.use(errorHandler);

// Create Table before starting server
createUserTable();

// TESTING THE CONNECTION
app.get("/connect", async(req, res) => {
  const result = await pool.query("SELECT current_database()");
  console.log("Starting the server...");
  res.send(`The database name is ${result.rows[0].current_database}`)
  console.log("Ending the server...");
}); 

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});