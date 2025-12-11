// src/repositories/admin.repo.ts
import prisma from "../db/prismaClient";
import type { Student } from "@prisma/client";

// --- DTOs (Data Transfer Objects) for Admin Operations ---

// Type for the data used to create a student (includes password before hashing)
interface CreateStudentData {
  schoolId: string;
  email: string;
  password: string; 
  role: "student" | "admin";
  firstName?: string;
  lastName?: string;
}

// Type for the data returned to the client (excludes password)
export type StudentResponse = Omit<Student, 'password'>;


// --- Reusable Prisma Select to Omit Password ---
const studentSelect: Partial<Record<keyof Student, boolean>> = {
  id: true,
  schoolId: true,
  email: true,
  role: true,
  firstName: true,
  lastName: true,
  createdAt: true,
  password: false,
  // avatarUrl is optional here, so no need to include it
};


// Create student (admin action)
export const createStudent = async (data: CreateStudentData): Promise<StudentResponse> => {
  // @ts-ignore: Prisma returns the full object but we use 'select' to filter it
  return prisma.student.create({
    data,
    select: studentSelect, 
  });
};

// Get all students
export const getAllStudents = async (): Promise<StudentResponse[]> => {
  // @ts-ignore
  return prisma.student.findMany({
    select: studentSelect, 
    orderBy: { createdAt: "desc" },
  });
};

// Get student by ID
export const getStudentById = async (id: string): Promise<StudentResponse | null> => {
  // @ts-ignore
  return prisma.student.findUnique({
    where: { id },
    select: studentSelect, 
  });
};

// Update student
export const updateStudent = async (id: string, data: any): Promise<StudentResponse> => {
  // @ts-ignore
  return prisma.student.update({
    where: { id },
    data,
    select: studentSelect, 
  });
};

// Delete student
export const deleteStudent = async (id: string) => {
  return prisma.student.delete({ where: { id } });
};

// Get all fake reports
export const getAllFakeReports = async () => {
  return prisma.fakeReport.findMany({
    include: { report: true, reporter: true },
    orderBy: { createdAt: "desc" },
  });
};

// Delete a report
export const deleteReport = async (id: string) => {
  return prisma.report.delete({ where: { id } });
};