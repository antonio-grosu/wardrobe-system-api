import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT!),
  user: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_DATABASE!,
});

export const setupDatabase = async () => {
  try {
    await pool.query(`
    create table if not exists wardrobe_entries (
    id serial primary key,
    time timestamp default current_timestamp
  )
    `);
    console.log("Database setup complete.");
  } catch (err) {
    console.error("Error setting up database:", err);
  }
};

export default pool;
