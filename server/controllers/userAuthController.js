const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const sendOTPEmail = require("../utils/sendEmail");

// User Registration
const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters"
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role: "user"
        });

        res.status(201).json({
            success: true,
            message: "User registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// User Login
const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "User login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Forgot Password - Send OTP
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Please enter your email"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(200).json({
                success: true,
                message: "If the account exists, an OTP will be sent."
            });
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        const otpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        user.resetOTPHash = otpHash;

        user.resetOTPExpires = new Date(
            Date.now() + 5 * 60 * 1000
        );

        await user.save();

        try {
            await sendOTPEmail(user.email, otp);
        } catch (emailError) {
            user.resetOTPHash = null;
            user.resetOTPExpires = null;
            await user.save();

            return res.status(500).json({
                success: false,
                message: "Unable to send OTP email. Please try again."
            });
        }

        res.status(200).json({
            success: true,
            message: "OTP sent to your registered email."
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Reset Password - Verify OTP
const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user || !user.resetOTPHash || !user.resetOTPExpires) {
            return res.status(400).json({
                success: false,
                message: "Please request a new OTP"
            });
        }

        if (user.resetOTPExpires < new Date()) {
            user.resetOTPHash = null;
            user.resetOTPExpires = null;
            await user.save();

            return res.status(400).json({
                success: false,
                message: "OTP expired. Please request a new OTP."
            });
        }

        const enteredOTPHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        if (enteredOTPHash !== user.resetOTPHash) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        user.password = await bcrypt.hash(newPassword, 10);

        user.resetOTPHash = null;
        user.resetOTPExpires = null;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Password reset successful. Please login."
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    userRegister,
    userLogin,
    forgotPassword,
    resetPassword
};