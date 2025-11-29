// src/pages/LandingPage.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    return (
        <div className="app-root page">
            {/* Navigation */}
            <header className="nav">
                <div className="nav-left">
                    <span className="logo-dot" />
                    <span className="logo-text">Tenacity AI</span>
                </div>
                <div className="nav-right">
                    <button className="nav-link">Pricing</button>
                    <button className="nav-link">Templates</button>
                    {currentUser ? (
                        <button
                            className="nav-cta"
                            onClick={() => navigate("/dashboard")}
                        >
                            Go to dashboard
                        </button>
                    ) : (
                        <button
                            className="nav-cta"
                            onClick={() => navigate("/login")}
                        >
                            Login
                        </button>
                    )}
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
                        your resume instantly.
                    </p>

                    <div className="hero-actions">
                        {currentUser ? (
                            <button
                                className="primary-btn"
                                onClick={() => navigate("/dashboard")}
                            >
                                Go to dashboard
                            </button>
                        ) : (
                            <>
                                <button
                                    className="primary-btn"
                                    onClick={() => navigate("/login")}
                                >
                                    Login
                                </button>
                                <button
                                    className="secondary-btn"
                                    onClick={() => navigate("/signup")}
                                >
                                    Start for free
                                </button>
                            </>
                        )}
                        <span className="hero-caption">No credit card required</span>
                    </div>
                </section>
            </main>

            {/* Pricing section */}
            <section className="pricing-section">
                <h2 className="pricing-title">Simple, transparent pricing.</h2>
                <p className="pricing-subtitle">
                    Get unlimited resume editing, all templates, and AI assistance.
                </p>

                <div className="pricing-card">
                    <div className="pricing-label">Pro</div>
                    <div className="pricing-price-row">
                        <span className="pricing-price">$9.99</span>
                        <span className="pricing-period">/ month</span>
                    </div>
                    <ul className="pricing-features">
                        <li>Unlimited resumes & exports</li>
                        <li>All premium templates</li>
                        <li>150 AI rewrite credits / month</li>
                        <li>Role & location tailored suggestions</li>
                    </ul>
                    <button
                        className="primary-btn full-width"
                        onClick={() => navigate("/signup")}
                    >
                        Get started
                    </button>
                    <p className="pricing-caption">
                        Free plan available with 3 resumes.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
