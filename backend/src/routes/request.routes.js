
const express = require("express");

const router = express.Router();

const requestController = require("../controllers/request.controller");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/auth.middleware");

// All request routes require authentication
router.use(authenticateToken);

// Student and Teacher can submit money requests
router.post(
    "/money",
    authorizeRoles("student", "teacher"),
    requestController.createMoneyRequest
);

// Student and Teacher can view their own money requests
router.get(
    "/my-money",
    authorizeRoles("student", "teacher"),
    requestController.getMyMoneyRequests
);

// Education and Finance can view all money requests
router.get(
    "/money",
    authorizeRoles("education", "finance"),
    requestController.getAllMoneyRequests
);

module.exports = router;
