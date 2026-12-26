const Visitor = require("../models/Visitor");
const { randomUUID } = require("crypto");

const trackVisitor = async (req, res, next) => {
    try {
        let visitorId = req.cookies.visitorId;

        // Generate ID for new visitor
        if (!visitorId) {
            visitorId = randomUUID();

            res.cookie("visitorId", visitorId, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 365 * 24 * 60 * 60 * 1000
            });
        }

        // Create or update visitor
        const today = new Date().toISOString().split("T")[0];

await Visitor.findOneAndUpdate(
    { visitorId: visitorId },
    {
        $inc: { totalVisits: 1 },

        $set: { lastVisit: new Date() },

        $addToSet: { activeDays: today }
    },
    {
        upsert: true,
        new: true,
        setDefaultsOnInsert: false
    }
);
        next();

    } catch (error) {
        console.error("Visitor tracking error:", error.message);

        next(error);
    }
};

module.exports = trackVisitor;