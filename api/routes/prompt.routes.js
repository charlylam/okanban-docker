import express from "express";
import { getPrompt } from "../controllers/prompt.controller.js"

const router = express.Router();

router.post("/", getPrompt);

export default router;
