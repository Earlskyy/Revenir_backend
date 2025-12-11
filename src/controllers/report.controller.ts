import { AuthRequest } from "../middleware/auth.middleware";
import * as reportService from "../services/report.service";
import { Response } from "express";

// CREATE a Lost / Found Report
export const createReport = async (req: AuthRequest, res: Response) => {
  try {
    const studentId = req.user!.id; // from JWT token
    const reportData = req.body;

    const newReport = await reportService.createReport({
      ...reportData,
      postedById: studentId,
    });

    return res.status(201).json(newReport);
  } catch (error: any) {
    console.error("Create Report Error:", error.message);
    return res.status(500).json({ error: "Failed to create report" });
  }
};

// GET public Found/Lost items (excluding user's own posts)
export const getPublicReports = async (req: AuthRequest, res: Response) => {
  const isFoundPost = req.query.type === "found";
  const reports = await reportService.getPublicReports(req.user!.id, isFoundPost);
  res.json(reports);
};

// GET posts made by the current user
export const getMyReports = async (req: AuthRequest, res: Response) => {
  const reports = await reportService.getReportsByStudent(req.user!.id);
  res.json(reports);
};
