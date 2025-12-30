import express from "express";
import { scrapeAndSave, getArticles } from "../controllers/article.controller.js";
const router = express.Router();
router.post("/scrape", scrapeAndSave);
router.get("/", getArticles);
export default router;