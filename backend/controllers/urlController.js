const Url = require("../models/Url");

const shortenUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (
            typeof originalUrl !== "string" ||
            !originalUrl.trim()
        ) {
            return res.status(400).json({
                message: "Original URL is required"
            });
        }

        if (originalUrl.length > 2048) {
            return res.status(400).json({
                message: "URL is too long"
            });
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(originalUrl.trim());
        } catch {
            return res.status(400).json({
                message: "Invalid URL"
            });
        }

        if (
            !["http:", "https:"].includes(parsedUrl.protocol)
        ) {
            return res.status(400).json({
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }

        if (parsedUrl.username || parsedUrl.password) {
            return res.status(400).json({
                message: "URLs containing credentials are not allowed"
            });
        }

        const { nanoid } = await import("nanoid");

        const shortCode = nanoid(8);

        const newUrl = await Url.create({
            originalUrl: parsedUrl.href,
            shortCode
        });

        return res.status(201).json({
            message: "URL shortened successfully",
            shortUrl: `${process.env.BASE_URL}/${shortCode}`,
            data: newUrl
        });

    } catch (error) {
        console.error(error.message);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
const redirectUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOneAndUpdate(
            { shortCode: shortCode },
            { $inc: { clicks: 1 } },
            { new: true }
        );

        if (!url) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        return res.redirect(302, url.originalUrl);

    } catch (error) {
        console.error(error.message);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { shortenUrl, redirectUrl };