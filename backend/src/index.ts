import express = require("express");
import { Request, Response } from "express";
import { initializeDatabase } from "./database";

const app = express();

const PORT = 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Backend server is running!");
});

async function startServer() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to initialize the database:", error);
    process.exitCode = 1;
  }
}

void startServer();