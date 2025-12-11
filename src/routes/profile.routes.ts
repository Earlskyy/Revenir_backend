// src/routes/profile.route.ts
import { Router } from "express";
import * as profileController from "../controllers/profile.controller";
import { authenticate } from "../middleware/auth.middleware";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = Router();

// Ensure avatars folder exists
const avatarsDir = path.join(__dirname, "../../public/avatars");
if (!fs.existsSync(avatarsDir)) fs.mkdirSync(avatarsDir, { recursive: true });

// Multer storage
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, avatarsDir),
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// Routes
router.put("/email", authenticate, profileController.updateEmail);
router.put("/password", authenticate, profileController.updatePassword);
router.put("/avatar", authenticate, upload.single("avatar"), profileController.updateAvatar);

export default router;
