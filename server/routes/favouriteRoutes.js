const express = require("express");
const router = express.Router();

const userAuthMiddleware = require("../middleware/userAuthMiddleware");

const {
    addFavourite,
    getFavourites,
    removeFavourite
} = require("../controllers/favouriteController");

// Get Favourite Resources
router.get("/", userAuthMiddleware, getFavourites);

// Add Favourite Resource
router.post("/:resourceId", userAuthMiddleware, addFavourite);

// Remove Favourite Resource
router.delete("/:resourceId", userAuthMiddleware, removeFavourite);

module.exports = router;