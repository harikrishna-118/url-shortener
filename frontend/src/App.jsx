
import { Routes, Route } from "react-router-dom";
import AdminDashboard from "../pages/AdminDashboard";
import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import AdminLogin from "../pages/AdminLogin";

function App() {
    return (
        <>
            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                <Route
    path="/admin/dashboard"
    element={<AdminDashboard />}
/>

            </Routes>
        </>
    );
}

export default App;