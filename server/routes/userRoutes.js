const express = require("express");

const router = express.Router();

const {
    userRegister,
    userLogin,
    forgotPassword,
    resetPassword
} = require("../controllers/userAuthController");

// User Registration
router.post("/register", userRegister);

// User Login
router.post("/login", userLogin);

// Forgot Password - Send OTP
router.post("/forgot-password", forgotPassword);

// Reset Password - Verify OTP
router.post("/reset-password", resetPassword);

module.exports = router;