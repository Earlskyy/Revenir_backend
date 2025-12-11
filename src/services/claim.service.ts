import { ClaimRepository } from "../repositories/claim.repo";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const ClaimService = {
  createClaim: async (claimantId: string, reportId: string, message?: string) => {
    // Prevent claiming your own found report
    const report = await prisma.report.findUnique({ where: { id: reportId } });
    if (!report) throw new Error("Report not found");
    if (report.postedById === claimantId) throw new Error("Cannot claim your own report");

    return ClaimRepository.create({
      message,
      report: { connect: { id: reportId } },
      claimant: { connect: { id: claimantId } },
    });
  },

  getClaimsByReport: async (reportId: string) => {
    return ClaimRepository.getByReportId(reportId);
  },

  getClaimsByStudent: async (studentId: string) => {
    return ClaimRepository.getByClaimantId(studentId);
  },

  updateClaimStatus: async (claimId: string, status: string, updaterId?: string) => {
    const claim = await ClaimRepository.getById(claimId);
    if (!claim) throw new Error("Claim not found");

    // Only the owner of the found report can update status
    if (updaterId && claim.report.postedById !== updaterId)
      throw new Error("Not authorized to update this claim");

    const updatedClaim = await ClaimRepository.updateStatus(claimId, status);

    // If claim accepted, update Report.status
    if (status === "accepted") {
      await prisma.report.update({
        where: { id: claim.reportId },
        data: { status: "claimed" },
      });
    }

    if (status === "returned") {
      await prisma.report.update({
        where: { id: claim.reportId },
        data: { status: "resolved" },
      });
    }

    return updatedClaim;
  },
};
