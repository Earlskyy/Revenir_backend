import * as studentRepo from "../repositories/student.repo";
import * as authService from "./auth.service";

export const createStudent = async (schoolId: string, email: string, password: string, role = "student") => {
  const hashed = await authService.hashPassword(password);
  return studentRepo.createStudent({ schoolId, email, password: hashed, role });
};

export const getStudentById = async (id: string) => {
  return studentRepo.findStudentById(id);
};

export const getStudentBySchoolId = async (schoolId: string) => {
  return studentRepo.findStudentBySchoolId(schoolId);
};

export const changePassword = async (id: string, newPassword: string) => {
  const hashed = await authService.hashPassword(newPassword);
  return studentRepo.updateStudentPassword(id, hashed);
};

// Fetch all students (for dropdown)
export const getAllStudents = async () => {
  return studentRepo.getAllStudents();
};

