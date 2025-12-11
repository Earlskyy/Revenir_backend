// src/repositories/student.repo.ts
import prisma from "../db/prismaClient";
import type { Student } from "@prisma/client";

export const createStudent = async (data: {
  schoolId: string;
  email?: string;
  password: string;
  role?: string;
}) => {
  return prisma.student.create({ data });
};

export const findStudentBySchoolId = async (schoolId: string) => {
  return prisma.student.findUnique({ where: { schoolId } });
};

export const findStudentById = async (id: string) => {
  return prisma.student.findUnique({ where: { id } });
};

export const updateStudentPassword = async (id: string, hashed: string) => {
  return prisma.student.update({
    where: { id },
    data: { password: hashed },
  });
};

// Fetch all students (for messaging)
export const getAllStudents = async () => {
  return prisma.student.findMany({
    where: { role: "student" },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      schoolId: true,
    },
    orderBy: { firstName: "asc" },
  });
};