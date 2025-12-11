import { Router } from "express";
import { studentLogin } from "../controllers/auth.controller";

const router = Router();

router.post("/login", studentLogin);


export default router;
