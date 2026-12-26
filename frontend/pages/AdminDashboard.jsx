import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    Users,
    Link2,
    MousePointerClick,
    Activity,
    Calendar,
    Monitor,
    LogOut,
    Trash2,
    RefreshCw
} from "lucide-react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import api from "../src/api";

function AdminDashboard() {

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const fetchStats = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/admin/dashboard");

            setStats(response.data);

        } catch (error) {

            if (error.response?.status === 401 ||
                error.response?.status === 403) {

                navigate("/admin/login", { replace: true });

            } else {
                setError("Failed to load dashboard");
            }

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const handleLogout = async () => {
        try {
            await api.post("/admin/logout");

            navigate("/admin/login", { replace: true });

        } catch {
            setError("Logout failed");
        }
    };

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this URL?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/admin/urls/${id}`);

            fetchStats();

        } catch (error) {

            if (error.response?.status === 401 ||
                error.response?.status === 403) {

                navigate("/admin/login", { replace: true });

            } else {
                setError("Failed to delete URL");
            }
        }
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                Loading dashboard...
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="dashboard-loading">
                <p>{error || "Dashboard unavailable"}</p>

                <button onClick={fetchStats}>
                    Retry
                </button>
            </div>
        );
    }

    const cards = [
        {
            title: "Unique Visitors",
            value: stats.totalVisitors,
            icon: Users
        },
        {
            title: "Total URLs",
            value: stats.totalUrls,
            icon: Link2
        },
        {
            title: "Total Clicks",
            value: stats.totalClicks,
            icon: MousePointerClick
        },
        {
            title: "Today's Visitors",
            value: stats.todayVisitors,
            icon: Activity
        },
        {
            title: "Total Visits",
            value: stats.totalVisits,
            icon: Monitor
        },
        {
            title: "Today's URLs",
            value: stats.todayUrls,
            icon: Calendar
        }
    ];

    return (
        <main className="dashboard">

            <div className="dashboard-header">

                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Monitor your URL shortener platform</p>
                </div>

                <div className="dashboard-actions">

                    <button onClick={fetchStats}>
                        <RefreshCw size={18} />
                        Refresh
                    </button>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>

            </div>

            {error && (
                <p className="login-error">{error}</p>
            )}

            <section className="stats-grid">

                {cards.map((card) => {

                    const Icon = card.icon;

                    return (
                        <div
                            className="stat-card"
                            key={card.title}
                        >
                            <div className="stat-icon">
                                <Icon size={25} />
                            </div>

                            <p>{card.title}</p>

                            <h2>{card.value}</h2>
                        </div>
                    );
                })}

            </section>

            <section className="chart-section">

                <h2>Last 7 Days Activity</h2>

                <ResponsiveContainer width="100%" height={300}>

                    <LineChart data={stats.dailyStats || []}>

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="date" />

                        <YAxis allowDecimals={false} />

                        <Tooltip />

                        <Legend />

                        <Line
                            type="monotone"
                            dataKey="visitors"
                            stroke="#4f46e5"
                            strokeWidth={3}
                        />

                        <Line
                            type="monotone"
                            dataKey="urls"
                            stroke="#16a34a"
                            strokeWidth={3}
                        />

                    </LineChart>

                </ResponsiveContainer>

            </section>

            <section className="recent-section">

                <h2>Recently Generated URLs</h2>

                <div className="table-container">

                    <table className="url-table">

                        <thead>
                            <tr>
                                <th>Original URL</th>
                                <th>Short Code</th>
                                <th>Clicks</th>
                                <th>Created At</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {stats.recentUrls.map((url) => (
                                <tr key={url._id}>

                                    <td className="original-url">
                                        {url.originalUrl}
                                    </td>

                                    <td>{url.shortCode}</td>

                                    <td>{url.clicks}</td>

                                    <td>
                                        {new Date(
                                            url.createdAt
                                        ).toLocaleDateString()}
                                    </td>

                                    <td>
                                        <button
                                            className="delete-btn"
                                            aria-label="Delete URL"
                                            onClick={() =>
                                                handleDelete(url._id)
                                            }
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>

                                </tr>
                            ))}

                            {stats.recentUrls.length === 0 && (
                                <tr>
                                    <td colSpan={5}>
                                        No URLs generated yet.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </section>

        </main>
    );
}

export default AdminDashboard;