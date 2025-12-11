// src/services/admin.service.ts
import * as adminRepo from "../repositories/admin.repo";
import { StudentResponse } from "../repositories/admin.repo";
import * as authService from "./auth.service"; // Assumed path

// Students CRUD
export const createStudent = async (
    schoolId: string, 
    email: string, 
    password: string, 
    role: "student" | "admin" = "student", // <-- TYPE-SAFE ROLE DEFINITION
    firstName?: string,
    lastName?: string
): Promise<StudentResponse> => {
  const hashed = await authService.hashPassword(password);
  return adminRepo.createStudent({ schoolId, email, password: hashed, role, firstName, lastName });
};

export const getAllStudents = async (): Promise<StudentResponse[]> => {
  return adminRepo.getAllStudents();
};

export const updateStudent = async (id: string, data: any): Promise<StudentResponse> => {
  if (data.password) {
    data.password = await authService.hashPassword(data.password);
  }
  return adminRepo.updateStudent(id, data);
};

export const deleteStudent = async (id: string) => {
  return adminRepo.deleteStudent(id);
};

// Fake reports & posts
export const getAllFakeReports = async () => {
  return adminRepo.getAllFakeReports();
};

export const deleteReport = async (id: string) => {
  return adminRepo.deleteReport(id);
};