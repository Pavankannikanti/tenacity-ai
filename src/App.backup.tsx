// src/App.tsx
import React from "react";

const App: React.FC = () => {
    return (
        <div className="app-root">
            {/* Navigation */}
            <header className="nav">
                <div className="nav-left">
                    <span className="logo-dot" />
                    <span className="logo-text">Tenacity AI</span>
                </div>
                <div className="nav-right">
                    <button className="nav-link">Pricing</button>
                    <button className="nav-link">Templates</button>
                    <button className="nav-cta">Login</button>
                </div>
            </header>

            {/* Hero section */}
            <main className="hero-wrapper">
                <section className="hero-card">
                    <h1 className="hero-title">
                        Build a job-ready resume in under 3 minutes.
                    </h1>
                    <p className="hero-subtitle">
                        Choose a template, enter your details, and let Tenacity AI generate
                        your resume instantly for any role or location.
                    </p>

                    <div className="hero-actions">
                        <button className="primary-btn">Start for free</button>
                        <span className="hero-caption">No credit card required</span>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default App;
