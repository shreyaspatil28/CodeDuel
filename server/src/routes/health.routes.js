import express from "express";

import healthcontroller from "../controllers/health.controller.js";

const router = express.Router();

router.get("/", healthcontroller);

export default router;
