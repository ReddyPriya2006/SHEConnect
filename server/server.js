const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const userRoutes = require("./routes/userRoutes");
const app = express();
const favouriteRoutes = require("./routes/favouriteRoutes");

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Women Support and Awareness Portal Backend Running Successfully!");
});

// Test Route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Backend API is working successfully!"
    });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/favourites", favouriteRoutes);
// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async() => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();