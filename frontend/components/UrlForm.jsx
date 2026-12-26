import { useState } from "react";
import { Link2, Copy, Check } from "lucide-react";
import api from "../src/api";

function UrlForm() {
    const [originalUrl, setOriginalUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setShortUrl("");
        setCopied(false);
        setLoading(true);

        try {
            const response = await api.post("/urls/shorten", {
                originalUrl: originalUrl.trim()
            });

            setShortUrl(response.data.shortUrl);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
        } catch {
            setError("Unable to copy the URL");
        }
    };

    return (
        <div className="url-form-container">

            <form className="url-form" onSubmit={handleSubmit}>

                <input
                    type="url"
                    placeholder="Paste your long URL here..."
                    value={originalUrl}
                    onChange={(e) => setOriginalUrl(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="shorten-btn"
                    disabled={loading}
                >
                    <Link2 size={20} />

                    {loading ? "Shortening..." : "Shorten URL"}

                </button>

            </form>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {shortUrl && (
                <div className="result-box">

                    <div>
                        <p>Your short URL</p>

                        <a
                            href={shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span>{shortUrl}</span>
                        </a>

                    </div>

                    <button
                        className="copy-btn"
                        onClick={handleCopy}
                    >
                        {copied ? <Check size={18} /> : <Copy size={18} />}

                        {copied ? "Copied!" : "Copy"}

                    </button>

                </div>
            )}

        </div>
    );
}

export default UrlForm;