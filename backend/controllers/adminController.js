const jwt = require("jsonwebtoken");
const Url = require("../models/Url");
const Visitor = require("../models/Visitor");
const adminLogin = (req, res) => {
    const { username, password } = req.body;

    if (
        !process.env.ADMIN_USERNAME ||
        !process.env.ADMIN_PASSWORD ||
        !process.env.JWT_SECRET
    ) {
        return res.status(500).json({
            message: "Admin configuration missing"
        });
    }

    if (
        username !== process.env.ADMIN_USERNAME ||
        password !== process.env.ADMIN_PASSWORD
    ) {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

    const token = jwt.sign(
        { role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1h", algorithm: "HS256" }
    );

    res.cookie("adminToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 1000
    });

    res.json({
        message: "Admin login successful"
    });
};

const adminLogout = (req, res) => {
    res.clearCookie("adminToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    res.json({
        message: "Admin logout successful"
    });
};

const getDashboardStats = async (req, res) => {
    try {
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        // Total unique visitors
        const totalVisitors = await Visitor.countDocuments();

        // Total generated URLs
        const totalUrls = await Url.countDocuments();

        // Today's unique visitors
        const todayVisitors = await Visitor.countDocuments({
            lastVisit: { $gte: today }
        });

        // Today's generated URLs
        const todayUrls = await Url.countDocuments({
            createdAt: { $gte: today }
        });

        // Total clicks
        const clickStats = await Url.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: "$clicks" }
                }
            }
        ]);

        // Total visits
        const visitStats = await Visitor.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: "$totalVisits" }
                }
            }
        ]);

        // Recently generated URLs
        const recentUrls = await Url.find()
            .sort({ createdAt: -1 })
            .limit(10);
            const dailyStats = [];

for (let i = 6; i >= 0; i--) {
    const date = new Date();

    date.setUTCDate(date.getUTCDate() - i);

    const dateString = date.toISOString().split("T")[0];

    const start = new Date(dateString + "T00:00:00Z");

    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + 1);

    const visitors = await Visitor.countDocuments({
        activeDays: dateString
    });

    const urls = await Url.countDocuments({
        createdAt: {
            $gte: start,
            $lt: end
        }
    });

    dailyStats.push({
        date: dateString,
        visitors,
        urls
    });
}

        res.json({
    totalVisitors,
    totalUrls,
    todayVisitors,
    todayUrls,
    totalClicks: clickStats[0]?.total || 0,
    totalVisits: visitStats[0]?.total || 0,
    recentUrls,
    dailyStats
});
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to fetch dashboard statistics"
        });
    }
};

const deleteUrl = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedUrl = await Url.findByIdAndDelete(id);

        if (!deletedUrl) {
            return res.status(404).json({
                message: "URL not found"
            });
        }

        res.json({
            message: "URL deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete URL"
        });
    }
};

module.exports = {
    adminLogin,
    adminLogout,
    getDashboardStats,
    deleteUrl
};