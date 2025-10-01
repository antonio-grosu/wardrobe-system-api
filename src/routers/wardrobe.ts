import { Router } from "express";
import { registerWardrobeEntry } from "../controllers/wardrobe";
const router = Router();

router.post("/wardrobe", registerWardrobeEntry);

export default router;
