import { Link } from "react-router-dom";
import { Link2, ShieldCheck } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                <Link2 size={28} />
                <span>ShortLink</span>
            </Link>

            <div className="nav-links">

                <Link to="/">Home</Link>

                <Link to="/admin/login" className="admin-link">
                    <ShieldCheck size={18} />
                    Admin
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;