import { Router } from "express";
import { getAllStudentsController, getProfile, changePassword } from "../controllers/student.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.use(authenticate); // protect all routes below

router.get("/me", getProfile);
router.put("/me/password", changePassword);
router.get("/all", getAllStudentsController);

export default router;
