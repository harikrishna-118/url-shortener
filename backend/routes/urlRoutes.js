const express = require("express");
const rateLimit = require("express-rate-limit");

const {
    shortenUrl
} = require("../controllers/urlController");

const router = express.Router();

const shortenLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,

    standardHeaders: true,
    legacyHeaders: false,

    message: {
        message: "Too many requests. Please try again later."
    }
});

router.post("/shorten", shortenLimiter, shortenUrl);

module.exports = router;