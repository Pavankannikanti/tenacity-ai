import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <div className="hero-text">
                    <h1 className="hero-title">
                        Build a job-winning resume in <span className="highlight">3 minutes</span>
                    </h1>
                    <p className="hero-subtitle">
                        Tenacity AI uses advanced AI to write, format, and tailor your resume for any job.
                        Professional templates, ATS-friendly, and ultra-fast.
                    </p>
                    <div className="hero-actions">
                        <Link to="/editor" className="btn btn-primary btn-lg">
                            Start for Free <ArrowRight size={18} style={{ marginLeft: 8 }} />
                        </Link>
                        <p className="hero-note">No credit card required</p>
                    </div>
                    <div className="hero-features">
                        <div className="feature-item">
                            <CheckCircle size={16} color="var(--color-success)" />
                            <span>AI Auto-Fill</span>
                        </div>
                        <div className="feature-item">
                            <CheckCircle size={16} color="var(--color-success)" />
                            <span>ATS-Friendly</span>
                        </div>
                        <div className="feature-item">
                            <CheckCircle size={16} color="var(--color-success)" />
                            <span>PDF Export</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image">
                    {/* Placeholder for Resume Preview Image */}
                    <div className="resume-preview-mockup">
                        <div className="mockup-header"></div>
                        <div className="mockup-body">
                            <div className="mockup-line w-40"></div>
                            <div className="mockup-line w-60"></div>
                            <br />
                            <div className="mockup-line w-80"></div>
                            <div className="mockup-line w-70"></div>
                            <div className="mockup-line w-90"></div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .hero {
          padding: 80px 0;
          background: radial-gradient(circle at 50% 50%, rgba(29, 155, 240, 0.05) 0%, transparent 50%);
        }
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .hero-title {
          font-size: 3.5rem;
          line-height: 1.1;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: var(--spacing-lg);
        }
        .highlight {
          color: var(--color-accent);
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--color-text-secondary);
          margin-bottom: var(--spacing-xl);
          max-width: 500px;
        }
        .hero-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-xl);
        }
        .btn-lg {
          padding: 16px 32px;
          font-size: 1.1rem;
        }
        .hero-note {
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }
        .hero-features {
          display: flex;
          gap: var(--spacing-lg);
        }
        .feature-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 500;
          font-size: 0.9rem;
        }
        
        .resume-preview-mockup {
          background: white;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          aspect-ratio: 3/4;
          padding: 20px;
          transform: rotate(-2deg) scale(0.95);
          transition: transform 0.3s ease;
        }
        .resume-preview-mockup:hover {
          transform: rotate(0) scale(1);
        }
        .mockup-header {
          height: 40px;
          background: var(--color-background);
          margin-bottom: 20px;
          border-radius: var(--radius-sm);
        }
        .mockup-line {
          height: 10px;
          background: var(--color-border);
          margin-bottom: 10px;
          border-radius: 4px;
        }
        .w-40 { width: 40%; }
        .w-60 { width: 60%; }
        .w-70 { width: 70%; }
        .w-80 { width: 80%; }
        .w-90 { width: 90%; }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-actions {
            align-items: center;
          }
          .hero-features {
            justify-content: center;
          }
          .hero-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
