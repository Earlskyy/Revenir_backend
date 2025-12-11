import { AuthRequest } from "../middleware/auth.middleware";
import { Response } from "express";
import * as messageService from "../services/message.service";

// GET all messages for logged-in student
export const getMessages = async (req: AuthRequest, res: Response) => {
  try {
    const studentId = req.user!.id;
    const messages = await messageService.getMessagesByStudent(studentId);
    res.json(messages);
  } catch (error: any) {
    console.error("Get messages error:", error);
    res.status(500).json({ message: "Failed to fetch messages" });
  }
};

// GET all other students (exclude logged-in student)
export const getAllStudents = async (req: AuthRequest, res: Response) => {
  try {
     console.log("Logged-in student ID:", req.user?.id);
    const currentStudentId = req.user!.id;

    const students = await messageService.getAllStudents(currentStudentId);
    res.json(students);
  } catch (error: any) {
    console.error("Get all students error:", error);
    res.status(500).json({ message: "Failed to fetch students" });
  }
};

// POST send a new message
export const sendMessage = async (req: AuthRequest, res: Response) => {
  try {
    const fromId = req.user!.id;
    const { toId, content, reportId } = req.body;

    if (!toId || !content) {
      return res.status(400).json({ message: "Recipient and content are required" });
    }

    const message = await messageService.createMessage(fromId, toId, content, reportId);
    res.status(201).json(message);
  } catch (error: any) {
    console.error("Send message error:", error);
    res.status(500).json({ message: "Failed to send message" });
  }
};
