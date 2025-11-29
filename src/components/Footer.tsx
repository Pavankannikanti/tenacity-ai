import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="logo">Tenacity AI</div>
                        <p className="footer-desc">
                            The AI-powered resume builder that helps you get hired faster.
                        </p>
                    </div>
                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Product</h4>
                            <Link to="/templates">Templates</Link>
                            <Link to="/pricing">Pricing</Link>
                            <Link to="/features">Features</Link>
                        </div>
                        <div className="link-group">
                            <h4>Company</h4>
                            <Link to="/about">About</Link>
                            <Link to="/blog">Blog</Link>
                            <Link to="/contact">Contact</Link>
                        </div>
                        <div className="link-group">
                            <h4>Legal</h4>
                            <Link to="/privacy">Privacy Policy</Link>
                            <Link to="/tos">Terms of Service</Link>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Tenacity AI. All rights reserved.</p>
                </div>
            </div>
            <style>{`
        .footer {
          background-color: white;
          padding: 80px 0 40px;
          border-top: 1px solid var(--color-border);
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 40px;
          margin-bottom: 60px;
        }
        .footer-brand {
          max-width: 300px;
        }
        .footer-desc {
          color: var(--color-text-secondary);
          margin-top: var(--spacing-md);
          line-height: 1.6;
        }
        .footer-links {
          display: flex;
          gap: 60px;
          flex-wrap: wrap;
        }
        .link-group h4 {
          font-weight: 600;
          margin-bottom: var(--spacing-md);
        }
        .link-group a {
          display: block;
          color: var(--color-text-secondary);
          margin-bottom: var(--spacing-sm);
          font-size: 0.95rem;
        }
        .link-group a:hover {
          color: var(--color-text);
          text-decoration: underline;
        }
        .footer-bottom {
          text-align: center;
          color: var(--color-text-secondary);
          font-size: 0.9rem;
          padding-top: 40px;
          border-top: 1px solid var(--color-border);
        }
      `}</style>
        </footer>
    );
};

export default Footer;
