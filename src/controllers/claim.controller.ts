import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { ClaimService } from "../services/claim.service";

export const ClaimController = {
  createClaim: async (req: AuthRequest, res: Response) => {
    try {
      const claimantId = req.user!.id;
      const { reportId, message } = req.body;
      if (!reportId) return res.status(400).json({ message: "Report ID is required" });

      const claim = await ClaimService.createClaim(claimantId, reportId, message);
      res.status(201).json({ success: true, claim });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  },

  getClaimsByReport: async (req: AuthRequest, res: Response) => {
    try {
      const { reportId } = req.params;
      const claims = await ClaimService.getClaimsByReport(reportId);
      res.json({ success: true, claims });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  getClaimsByStudent: async (req: AuthRequest, res: Response) => {
    try {
      const studentId = req.user!.id;
      const claims = await ClaimService.getClaimsByStudent(studentId);
      res.json({ success: true, claims });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  updateClaimStatus: async (req: AuthRequest, res: Response) => {
    try {
      const { claimId } = req.params;
      const { status } = req.body;

      if (!status) return res.status(400).json({ message: "Status is required" });

      const updatedClaim = await ClaimService.updateClaimStatus(claimId, status, req.user!.id);
      res.json({ success: true, updatedClaim });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  },
};
