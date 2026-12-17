const User = require("../models/User");
const Resource = require("../models/Resource");

// Add Favourite
const addFavourite = async (req, res) => {
    try {
        const { resourceId } = req.params;

        const resource = await Resource.findById(resourceId);

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.favourites.includes(resourceId)) {
            return res.status(400).json({
                success: false,
                message: "Resource already added to favourites"
            });
        }

        user.favourites.push(resourceId);
        await user.save();

        res.status(200).json({
            success: true,
            message: "Resource added to favourites"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Favourite Resources
const getFavourites = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate("favourites");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            count: user.favourites.length,
            favourites: user.favourites
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Remove Favourite
const removeFavourite = async (req, res) => {
    try {
        const { resourceId } = req.params;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        user.favourites = user.favourites.filter(
            (id) => id.toString() !== resourceId
        );

        await user.save();

        res.status(200).json({
            success: true,
            message: "Resource removed from favourites"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addFavourite,
    getFavourites,
    removeFavourite
};
