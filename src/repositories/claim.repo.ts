import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export const ClaimRepository = {
  create: async (data: Prisma.ClaimCreateInput) => {
    return prisma.claim.create({ data });
  },

  getById: async (id: string) => {
    return prisma.claim.findUnique({
      where: { id },
      include: {
        claimant: true,
        report: true,
      },
    });
  },

  getByReportId: async (reportId: string) => {
    return prisma.claim.findMany({
      where: { reportId },
      include: { claimant: true },
    });
  },

  getByClaimantId: async (claimantId: string) => {
    return prisma.claim.findMany({
      where: { claimantId },
      include: { report: true },
    });
  },

  updateStatus: async (id: string, status: string) => {
    return prisma.claim.update({
      where: { id },
      data: { status },
    });
  },
};
