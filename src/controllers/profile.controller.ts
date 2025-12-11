// src/controllers/profile.controller.ts
import { Request, Response } from "express";
import * as profileService from "../services/profile.service";
import { AuthRequest } from "../middleware/auth.middleware";

export const updateEmail = async (req: AuthRequest, res: Response) => {
  try {
    const studentId = req.user!.id;
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const updated = await profileService.changeEmail(studentId, email);
    res.json({ message: "Email updated successfully", student: updated });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message || "Failed to update email" });
  }
};

export const updatePassword = async (req: AuthRequest, res: Response) => {
  try {
    const studentId = req.user!.id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword)
      return res.status(400).json({ message: "Old and new passwords are required" });

    await profileService.changePassword(studentId, oldPassword, newPassword);
    res.json({ message: "Password updated successfully" });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message || "Failed to update password" });
  }
};

export const updateAvatar = async (req: AuthRequest, res: Response) => {
  try {
    const studentId = req.user!.id;
    console.log("Student ID:", studentId);
    console.log("Uploaded file:", req.file);

    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const avatarUrl = `/avatars/${req.file.filename}`;
    console.log("Avatar URL to save:", avatarUrl);

    const updated = await profileService.updateAvatar(studentId, avatarUrl);
    console.log("Updated student:", updated);

    res.json({ avatarUrl: updated.avatarUrl });
  } catch (err: any) {
    console.error("Avatar upload error:", err);
    res.status(500).json({ message: "Failed to update avatar", error: err.message });
  }
};