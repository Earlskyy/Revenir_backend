import { Request, Response } from "express";
import * as authService from "../services/auth.service";

export const studentLogin = async (req: Request, res: Response) => {
  const { studentId, password } = req.body;

  // validate input
  if (!studentId || !password) {
    return res.status(400).json({ message: "Student ID and password are required" });
  }

  try {
    const student = await authService.verifyStudentCredentials(studentId, password);

    if (!student) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = authService.createToken({ id: student.id, role: student.role });

    res.json({
      token,
      student: {
        id: student.id,
        studentId: student.schoolId, // maps DB column to variable name
        email: student.email,
      },
    });
  } catch (err: any) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
