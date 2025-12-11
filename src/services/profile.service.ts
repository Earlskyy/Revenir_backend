import * as repo from "../repositories/profile.repo";
import * as authService from "./auth.service";

export const changeEmail = async (studentId: string, newEmail: string) => {
  // Optional: validate email format
  return repo.updateEmail(studentId, newEmail);
};

export const changePassword = async (
  studentId: string,
  oldPassword: string,
  newPassword: string
) => {
  const student = await repo.getStudentById(studentId);
  if (!student) throw new Error("Student not found");

  const isMatch = await authService.comparePassword(oldPassword, student.password);
  if (!isMatch) throw new Error("Old password is incorrect");

  const hashedPassword = await authService.hashPassword(newPassword);
  return repo.updatePassword(studentId, hashedPassword);
};

// ✅ Rename to match controller
export const updateAvatar = async (studentId: string, avatarUrl: string) => {
  // Optional: validate URL or file type
  return repo.updateAvatar(studentId, avatarUrl);
};
