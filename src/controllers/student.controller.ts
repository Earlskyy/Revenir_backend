import { Request, Response } from "express";
import * as studentRepo from "../repositories/student.repo";
import * as authService from "../services/auth.service";
import { AuthRequest } from "../middleware/auth.middleware";
import * as studentService from "../services/student.service";

// Get current student
export const getProfile = async (req: AuthRequest, res: Response) => {
  const student = await studentRepo.findStudentById(req.user!.id);
  res.json(student);
};

// Change password
export const changePassword = async (req: AuthRequest, res: Response) => {
  const { newPassword } = req.body;
  const hashed = await authService.hashPassword(newPassword);
  const updated = await studentRepo.updateStudentPassword(req.user!.id, hashed);
  res.json({ message: "Password updated", student: updated });
};


// GET all students (for dropdown)
export const getAllStudentsController = async (req: AuthRequest, res: Response) => {
  const students = await studentService.getAllStudents();
  res.json(students);
};