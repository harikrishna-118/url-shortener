import { Link2, Zap, Globe, ShieldCheck } from "lucide-react";
import UrlForm from "../components/UrlForm";
import { useEffect } from "react";
import api from "../src/api";
let visitorTracked = false;
function Home() {
    useEffect(() => {
    if (visitorTracked) return;

    visitorTracked = true;

    api.post("/visitors/track")
        .catch((error) => {
            visitorTracked = false;
            console.error("Visitor tracking failed:", error);
        });
}, []);
    return (
        <main className="home">

            <section className="hero">

                <div className="hero-icon">
                    <Link2 size={40} />
                </div>

                <h1>
                    Shorten Your Links.
                    <span> Share With Ease.</span>
                </h1>

                <p>
                    Transform long URLs into short,
                    simple and shareable links for free.
                </p>

                <UrlForm />

                <p className="hero-note">
                    Free to use. No registration required.
                </p>

            </section>

            <section className="features">

                <div className="feature-card">
                    <Zap size={32} />
                    <h3>Fast & Simple</h3>
                    <p>Create short links in seconds.</p>
                </div>

                <div className="feature-card">
                    <Globe size={32} />
                    <h3>Free Access</h3>
                    <p>No login or signup required.</p>
                </div>

                <div className="feature-card">
                    <ShieldCheck size={32} />
                    <h3>No Account Needed</h3>
                    <p>Shorten links without creating an account.</p>
                </div>

            </section>

           <footer className="footer">

    <p>
        © {new Date().getFullYear()} ShortLink.
        All rights reserved.
    </p>

    <p className="privacy-note">
        We use a browser identifier cookie to estimate
        visitor counts and website activity.
        No user account is required.
    </p>

    <p className="privacy-note">
        Do not submit private or sensitive URLs.
        Submitted URLs are stored to provide redirection.
    </p>

</footer>

        </main>
    );
}

export default Home;