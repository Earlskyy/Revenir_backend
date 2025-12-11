// src/routes/admin.routes.ts
import { Router } from "express";
import { authenticate, requireAdmin } from "../middleware/auth.middleware"; // Assumed path
import {
  addStudent,
  listStudents,
  editStudent,
  removeStudent,
  listFakeReports,
  deleteFakeReportPost,
} from "../controllers/admin.controller";

const router = Router();

// All admin routes protected
router.use(authenticate, requireAdmin);

// Student management
router.post("/students", addStudent);
router.get("/students", listStudents);
router.put("/students/:id", editStudent);
router.delete("/students/:id", removeStudent);

// Fake reports management
router.get("/fake-reports", listFakeReports);
router.delete("/fake-reports/:reportId", deleteFakeReportPost);

export default router;