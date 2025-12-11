import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getMessages, sendMessage, getAllStudents } from "../controllers/message.controller";

const router = Router();
router.use(authenticate);

router.get("/", getMessages);             // Get messages for logged-in student
router.post("/", sendMessage);            // Send a new message
router.get("/students/all", getAllStudents); // <--- NEW route

export default router;
