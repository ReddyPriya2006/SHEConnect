const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    getAllResources,
    getResourceById,
    addResource,
    updateResource,
    deleteResource
} = require("../controllers/resourceController");

// Public Routes
router.get("/", getAllResources);
router.get("/:id", getResourceById);

// Protected Routes - Admin Only
router.post("/", authMiddleware, addResource);
router.put("/:id", authMiddleware, updateResource);
router.delete("/:id", authMiddleware, deleteResource);

module.exports = router;