const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const path = require("path");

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

const isProduction =
    process.env.NODE_ENV === "production";

// REVERSE PROXY

if (isProduction) {
    app.set("trust proxy", 1);
}

// SECURITY

app.use(helmet());

if (!isProduction) {
    app.use(cors({
        origin: "http://localhost:5173",
        credentials: true
    }));
}

app.use(express.json({
    limit: "10kb"
}));

app.use(cookieParser());

// VISITOR RATE LIMIT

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

app.get("/api/health", (req, res) => {
    res.json({
        message: "Server is running"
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

// UNKNOWN API ROUTES

app.use("/api", (req, res) => {
    res.status(404).json({
        message: "API endpoint not found"
    });
});

// SERVE FRONTEND

// SERVE FRONTEND

if (isProduction && require("fs").existsSync(
    path.join(__dirname, "../frontend/dist/index.html")
)) {

    const frontendPath = path.join(
        __dirname,
        "../frontend/dist"
    );

    app.use(express.static(frontendPath));

    app.get(
        ["/", "/admin/login", "/admin/dashboard"],
        (req, res) => {
            res.sendFile(
                path.join(frontendPath, "index.html")
            );
        }
    );

} else {

    app.get("/", (req, res) => {
        res.json({
            message: "URL Shortener Backend is Running"
        });
    });

}

// SHORT URL REDIRECTION

app.get("/:shortCode", redirectUrl);

// GLOBAL ERROR HANDLER

app.use((err, req, res, next) => {

    console.error(err.message);

    res.status(err.status || 500).json({
        message: isProduction
            ? "Request failed"
            : err.message
    });
});

// START SERVER

const startServer = async () => {

    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });

};

startServer();
