import React, { useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useNavigate
} from "react-router-dom";

import "./App.css";

import Resources from "./pages/Resources";
import AdminLogin from "./pages/AdminLogin";
import UserRegister from "./pages/UserRegister";
import UserLogin from "./pages/UserLogin";
import ForgotPassword from "./pages/ForgotPassword";
import MyFavourites from "./pages/MyFavourites";
import AdminDashboard from "./pages/AdminDashboard";
import AddResource from "./pages/AddResource";


function Home() {
    const navigate = useNavigate();

    return (
        <div className="hero-section">

            <div className="hero-image">
                <img
                    src="/images/sheconnect-women-hero.png"
                    alt="Women Empowerment"
                />
            </div>

            <div className="hero-content">

                <span className="hero-tagline">
                    TOGETHER FOR A STRONGER FUTURE
                </span>

                <h1>SHEConnect</h1>

                <h2>
                    Empowering Women,
                    Building a Better Tomorrow
                </h2>

                <p>
                    Your one-stop platform for women's rights,
                    government schemes, trusted helplines
                    and support organizations.
                </p>

                <button onClick={() => navigate("/resources")}>
                    Explore Resources →
                </button>

            </div>

        </div>
    );
}


function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("userToken")
    );

    const handleLogout = () => {

        localStorage.removeItem("userToken");
        localStorage.removeItem("userName");

        setIsLoggedIn(false);

        window.location.href = "/login";
    };

    return (

        <BrowserRouter>

            <nav className="navbar">

                <Link to="/" className="brand-name">

                    <img
                        src="/images/sheconnect-logo.png"
                        alt="SHEConnect Logo"
                    />

                    <span>SHEConnect</span>

                </Link>


                <div className="nav-links">

                    <Link to="/">Home</Link>

                    <Link to="/resources">Resources</Link>

                    <Link to="/admin">Admin Login</Link>

                    <Link to="/register">Register</Link>

                    <Link to="/login">User Login</Link>

                    <Link to="/favourites">
                        My Favourites ❤️
                    </Link>

                    {isLoggedIn && (
                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    )}

                </div>

            </nav>


            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/resources" element={<Resources />} />

                <Route path="/admin" element={<AdminLogin />} />

                <Route path="/register" element={<UserRegister />} />

                <Route path="/login" element={<UserLogin />} />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route path="/favourites" element={<MyFavourites />} />

                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/add-resource"
                    element={<AddResource />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;