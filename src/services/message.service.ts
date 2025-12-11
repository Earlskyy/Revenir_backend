import * as messageRepo from "../repositories/message.repo";

// Fetch messages for a student
export const getMessagesByStudent = async (studentId: string) => {
  return messageRepo.getMessagesByStudent(studentId);
};

// Fetch all other students (exclude a student by ID)
export const getAllStudents = async (excludeId?: string) => {
  return messageRepo.getAllStudents(excludeId);
};

// Send a new message
export const createMessage = async (
  fromId: string,
  toId: string,
  content: string,
  reportId?: string
) => {
  return messageRepo.createMessage(fromId, toId, content, reportId);
};
