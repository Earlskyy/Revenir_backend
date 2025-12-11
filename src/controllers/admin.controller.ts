// src/controllers/admin.controller.ts
import { Request, Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware"; // Assumed path
import * as adminService from "../services/admin.service";

// ---- Students CRUD ----

// Add a new student
export const addStudent = async (req: AuthRequest, res: Response) => {
  try {
    const { schoolId, email, password, role, firstName, lastName } = req.body;

    if (!schoolId || !email || !password) {
      return res.status(400).json({ message: "School ID, email, and password are required" });
    }

    // Role validation: Only allow 'student' or 'admin'
    const studentRole: "student" | "admin" = role === "admin" ? "admin" : "student";

    const student = await adminService.createStudent(schoolId, email, password, studentRole,firstName,lastName);
    res.status(201).json(student);
  } catch (error: any) {
    console.error("Add student error:", error);
    // Add specific error handling for unique constraint violation (e.g., P2002) if needed
    res.status(500).json({ message: "Failed to create student" });
  }
};

// List all students
export const listStudents = async (_req: AuthRequest, res: Response) => {
  try {
    const students = await adminService.getAllStudents();
    res.json(students);
  } catch (error: any) {
    console.error("List students error:", error);
    res.status(500).json({ message: "Failed to fetch students" });
  }
};

// Edit a student
export const editStudent = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;

    // Prevent role escalation or invalid roles
    if (data.role && data.role !== "student" && data.role !== "admin") {
      delete data.role;
    }

    const updated = await adminService.updateStudent(id, data);
    res.json(updated);
  } catch (error: any) {
    console.error("Edit student error:", error);
    if (error.code === "P2025") {
      // Prisma record not found
      res.status(404).json({ message: "Student not found" });
    } else {
      res.status(500).json({ message: "Failed to update student" });
    }
  }
};

// Remove a student
export const removeStudent = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await adminService.deleteStudent(id);
    res.json({ message: "Student deleted" });
  } catch (error: any) {
    console.error("Remove student error:", error);
    if (error.code === "P2025") {
      res.status(404).json({ message: "Student not found" });
    } else {
      res.status(500).json({ message: "Failed to delete student" });
    }
  }
};

// ---- Fake reports / posts ----

// List all fake reports
export const listFakeReports = async (_req: AuthRequest, res: Response) => {
  try {
    const reports = await adminService.getAllFakeReports();
    res.json(reports);
  } catch (error: any) {
    console.error("List fake reports error:", error);
    res.status(500).json({ message: "Failed to fetch fake reports" });
  }
};

// Delete a fake report
export const deleteFakeReportPost = async (req: AuthRequest, res: Response) => {
  try {
    const { reportId } = req.params;
    await adminService.deleteReport(reportId);
    res.json({ message: "Report deleted" });
  } catch (error: any) {
    console.error("Delete fake report error:", error);
    if (error.code === "P2025") {
      res.status(404).json({ message: "Report not found" });
    } else {
      res.status(500).json({ message: "Failed to delete report" });
    }
  }
};