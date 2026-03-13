import express from "express";
import { getTranslate } from "../controllers/translate.controller.js" 
import { isAllowed } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", isAllowed("admin"), getTranslate)

export default router;