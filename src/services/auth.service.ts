import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as studentRepo from "../repositories/student.repo";

const JWT_SECRET = process.env.JWT_SECRET || "replace_me";

export const verifyStudentCredentials = async (studentId: string, password: string) => {
  // studentId is frontend variable, maps to schoolId in DB
  const student = await studentRepo.findStudentBySchoolId(studentId);

  if (!student) return null;

  const valid = await bcrypt.compare(password, student.password);
  if (!valid) return null;

  return student;
};

export const createToken = (payload: { id: string; role: string }) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
};

export const hashPassword = async (plain: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
};

export const comparePassword = async (password: string, hashed: string): Promise<boolean> => {
  return bcrypt.compare(password, hashed);
};