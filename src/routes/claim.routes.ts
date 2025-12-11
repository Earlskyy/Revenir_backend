import { Router } from "express";
import { ClaimController } from "../controllers/claim.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

// Students can claim items
router.post("/", authenticate, ClaimController.createClaim);

// Get all claims for a report (report owner/admin)
router.get("/report/:reportId", authenticate, ClaimController.getClaimsByReport);

// Get claims made by logged-in student
router.get("/me", authenticate, ClaimController.getClaimsByStudent);

// Update claim status (accept/reject/returned) — only report owner can approve
router.patch("/:claimId/status", authenticate, ClaimController.updateClaimStatus);

export default router;
