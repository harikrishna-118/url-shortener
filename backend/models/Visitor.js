const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
    {
        visitorId: {
            type: String,
            required: true,
            unique: true
        },

        totalVisits: {
            type: Number,
            default: 1
        },

        lastVisit: {
            type: Date,
            default: Date.now
        },

        activeDays: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Visitor", visitorSchema);