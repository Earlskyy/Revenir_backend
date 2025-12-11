import prisma from "../db/prismaClient";

// Fetch all messages for a student (sent or received)
export const getMessagesByStudent = async (studentId: string) => {
  return prisma.message.findMany({
    where: {
      OR: [{ fromId: studentId }, { toId: studentId }],
    },
    include: { from: true, to: true, report: true },
    orderBy: { createdAt: "desc" },
  });
};

// Fetch all students (for messaging), optionally excluding one student
export const getAllStudents = async (excludeId?: string) => {
  return prisma.student.findMany({
    where: {
      role: "student",
      ...(excludeId ? { id: { not: excludeId } } : {}),
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      schoolId: true,
    },
    orderBy: { firstName: "asc" },
  });
};

// Create/send a new message
export const createMessage = async (
  fromId: string,
  toId: string,
  content: string,
  reportId?: string
) => {
  return prisma.message.create({
    data: {
      fromId,
      toId,
      content,
      reportId,
    },
  });
};
