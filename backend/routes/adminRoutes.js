const express = require("express");
const rateLimit = require("express-rate-limit");

const {
    adminLogin,
    adminLogout,
    getDashboardStats,
    deleteUrl
} = require("../controllers/adminController");

const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        message: "Too many login attempts. Try again later."
    }
});

router.post("/login", loginLimiter, adminLogin);

router.post("/logout", adminLogout);

router.get("/check", adminAuth, (req, res) => {
    res.json({
        message: "Admin authenticated"
    });
});

// Dashboard statistics
router.get("/dashboard", adminAuth, getDashboardStats);
router.delete("/urls/:id", adminAuth, deleteUrl);
module.exports = router;