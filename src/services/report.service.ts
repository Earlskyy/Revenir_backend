import * as reportRepo from "../repositories/report.repo";

export const createReport = async (data: any) => {
  return reportRepo.createReport(data);
};

export const getPublicReports = async (studentId: string, isFoundPost: boolean) => {
  return reportRepo.getPublicReports(studentId, isFoundPost);
};

export const getReportsByStudent = async (studentId: string) => {
  return reportRepo.getReportsByStudent(studentId);
};
