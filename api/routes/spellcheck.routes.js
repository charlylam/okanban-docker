import express from "express";
import { getSpellcheck } from "../controllers/spellcheck.controller.js" 
import { isAllowed } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", isAllowed("admin"), getSpellcheck)

export default router;