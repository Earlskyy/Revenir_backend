import prisma from "../db/prismaClient";

// Create a report (lost or found)
export const createReport = async (data: any) => {
  return prisma.report.create({
    data,
  });
};

// Show public Found/Lost items — EXCLUDE user's own
export const getPublicReports = async (studentId: string, isFoundPost: boolean) => {
  return prisma.report.findMany({
    where: {
      isFoundPost,
      NOT: { postedById: studentId },
    },
    orderBy: { createdAt: "desc" },
  });
};

// Reports posted by the student
export const getReportsByStudent = async (studentId: string) => {
  return prisma.report.findMany({
    where: { postedById: studentId },
    orderBy: { createdAt: "desc" },
  });
};
