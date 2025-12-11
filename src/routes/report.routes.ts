// routes/report.routes.ts

import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getPublicReports, getMyReports, createReport } from "../controllers/report.controller";

const router = Router();

router.use(authenticate);

router.post("/", createReport);
router.get("/", getPublicReports); // ?type=found or ?type=lost
router.get("/my-posts", getMyReports);

export default router;
