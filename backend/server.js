const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");
const adminRoutes = require("./routes/adminRoutes");

const {
    redirectUrl
} = require("./controllers/urlController");

const trackVisitor = require("./middleware/trackVisitor");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

const isProduction = process.env.NODE_ENV === "production";

// SECURITY HEADERS

app.use(helmet());

// CORS CONFIGURATION

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}));

// BODY AND COOKIE PARSING

app.use(express.json({
    limit: "10kb"
}));

app.use(cookieParser());

// VISITOR TRACKING RATE LIMIT

const visitorLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: true,
    legacyHeaders: false,

    message: {
        message: "Too many requests"
    }
});

// HEALTH CHECK

app.get("/", (req, res) => {
    res.json({
        message: "URL Shortener Backend is Running"
    });
});

// API ROUTES

app.use("/api/urls", urlRoutes);

app.use("/api/admin", adminRoutes);

// VISITOR TRACKING

app.post(
    "/api/visitors/track",
    visitorLimiter,
    trackVisitor,
    (req, res) => {
        res.json({
            message: "Visitor tracked successfully"
        });
    }
);

// URL REDIRECTION

app.get("/:shortCode", redirectUrl);

// GLOBAL ERROR HANDLER

app.use((err, req, res, next) => {
    console.error(err.message);

    const status = err.status || 500;

    res.status(status).json({
        message: isProduction
            ? "Request failed"
            : err.message
    });
});

// START SERVER

const startServer = async () => {

    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();