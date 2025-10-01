import { Request, Response, NextFunction } from "express";
import pool from "../db/db";
export const registerWardrobeEntry = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  //// this controller generates a wardrobe entry
  /// the frontend is responsible for not calling the api route
  /// if the user already has an entry
  try {
    const result = (
      await pool.query(`
        insert into wardrobe_entries default values returning id, time
        `)
    ).rows[0];

    res.status(201).json({ success: true, entry: result });
  } catch (err) {
    next(err);
  }
};
