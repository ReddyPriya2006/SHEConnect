import React, { useState } from "react";

function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [message, setMessage] = useState("");

    // Send OTP
    const handleSendOTP = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/users/forgot-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email })
                }
            );

            const data = await response.json();

            setMessage(data.message);

            if (data.success) {
                setOtpSent(true);
            }

        } catch (error) {
            setMessage("Unable to send OTP. Please try again.");
        }
    };


    // Reset Password
    const handleResetPassword = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/users/reset-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        otp,
                        newPassword
                    })
                }
            );

            const data = await response.json();

            setMessage(data.message);

            if (data.success) {
                setOtp("");
                setNewPassword("");
            }

        } catch (error) {
            setMessage("Password reset failed. Please try again.");
        }
    };


    return (
        <div className="container register-form">

            <h1>Forgot Password</h1>

            {!otpSent ? (

                <form onSubmit={handleSendOTP}>

                    <input
                        type="email"
                        placeholder="Enter Registered Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Send OTP
                    </button>

                </form>

            ) : (

                <form onSubmit={handleResetPassword}>

                    <input
                        type="text"
                        placeholder="Enter 6 Digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength="6"
                        pattern="[0-9]{6}"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        minLength="6"
                        required
                    />

                    <button type="submit">
                        Reset Password
                    </button>

                </form>

            )}

            {message && <p>{message}</p>}

        </div>
    );
}

export default ForgotPassword;