import express from "express";
const app = express();
import dotenv from "dotenv";
import cors from "cors";
import pool from "./db/db";
import { setupDatabase } from "./db/db";
import wardrobeRouter from "./routers/wardrobe";

app.use(express.json());

dotenv.config();

app.use(cors());

app.use("/api", wardrobeRouter);

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await setupDatabase();
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  } catch (err) {
    console.log(err);
  }
};

start();
