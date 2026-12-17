import React, { useState } from "react";
import { Link } from "react-router-dom";

function UserLogin() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/users/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            setMessage(data.message);

            if (data.success) {
                localStorage.setItem("userToken", data.token);
                localStorage.setItem("userName", data.user.name);
                window.location.href = "/resources";
            }

        } catch (error) {
            setMessage("Login failed. Please try again.");
        }
    };

    return (
        <div className="container register-form">

            <h1>User Login</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div className="forgot-password-link">
                    <Link to="/forgot-password">
                        Forgot Password?
                    </Link>
                </div>

                <button type="submit">Login</button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
}

export default UserLogin;