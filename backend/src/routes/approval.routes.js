
const express = require("express");

const router = express.Router();

const approvalController = require("../controllers/approval.controller");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/auth.middleware");

// All approval routes require authentication
router.use(authenticateToken);

// Education: view requests waiting for Education
router.get(
    "/education",
    authorizeRoles("education"),
    approvalController.getEducationRequests
);

// Finance: view requests waiting for Finance
router.get(
    "/finance",
    authorizeRoles("finance"),
    approvalController.getFinanceRequests
);

// Education: forward or reject a student request
router.patch(
    "/education/:id",
    authorizeRoles("education"),
    approvalController.educationDecision
);

// Finance: approve or reject a request
router.patch(
    "/finance/:id",
    authorizeRoles("finance"),
    approvalController.financeDecision
);

// View approval history
router.get(
    "/history/:id",
    authorizeRoles("education", "finance", "admin"),
    approvalController.getApprovalHistory
);

module.exports = router;
