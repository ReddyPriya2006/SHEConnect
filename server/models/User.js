const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        password: {
            type: String,
            required: true
        },

        favourites: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Resource"
            }
        ],

        role: {
            type: String,
            default: "user"
        },

        resetOTPHash: {
            type: String,
            default: null
        },

        resetOTPExpires: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;