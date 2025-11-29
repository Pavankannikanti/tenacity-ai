import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
    return (
        <section className="pricing">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Simple, Transparent Pricing</h2>
                    <p className="section-subtitle">Start for free, upgrade when you need more power.</p>
                </div>

                <div className="pricing-grid">
                    {/* Free Plan */}
                    <div className="pricing-card">
                        <div className="plan-name">Free</div>
                        <div className="plan-price">$0<span>/mo</span></div>
                        <p className="plan-desc">Perfect for getting started.</p>
                        <Link to="/signup" className="btn btn-outline btn-block">Start for Free</Link>

                        <ul className="plan-features">
                            <li><Check size={16} /> 3 AI-generated resumes</li>
                            <li><Check size={16} /> 10 Templates</li>
                            <li><Check size={16} /> 10 AI rewrite credits</li>
                            <li><Check size={16} /> 1 PDF Export</li>
                        </ul>
                    </div>

                    {/* Pro Plan */}
                    <div className="pricing-card popular">
                        <div className="popular-badge">Most Popular</div>
                        <div className="plan-name">Pro</div>
                        <div className="plan-price">$4.99<span>/mo</span></div>
                        <p className="plan-desc">For serious job seekers.</p>
                        <Link to="/signup?plan=pro" className="btn btn-primary btn-block">Get Pro</Link>

                        <ul className="plan-features">
                            <li><Check size={16} /> Unlimited templates</li>
                            <li><Check size={16} /> Unlimited editing</li>
                            <li><Check size={16} /> 150 AI rewrite credits</li>
                            <li><Check size={16} /> Unlimited PDF Exports</li>
                            <li><Check size={16} /> Cloud storage for versions</li>
                        </ul>
                    </div>
                </div>
            </div>
            <style>{`
        .pricing {
          padding: 100px 0;
          background-color: var(--color-background);
        }
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
          max-width: 900px;
          margin: 0 auto;
        }
        .pricing-card {
          background: white;
          padding: 40px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          position: relative;
        }
        .pricing-card.popular {
          border-color: var(--color-accent);
          box-shadow: var(--shadow-lg);
          transform: scale(1.05);
        }
        .popular-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background-color: var(--color-accent);
          color: white;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 600;
        }
        .plan-name {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: var(--spacing-xs);
        }
        .plan-price {
          font-size: 3rem;
          font-weight: 800;
          color: var(--color-text);
          margin-bottom: var(--spacing-xs);
        }
        .plan-price span {
          font-size: 1rem;
          color: var(--color-text-secondary);
          font-weight: 500;
        }
        .plan-desc {
          color: var(--color-text-secondary);
          margin-bottom: var(--spacing-lg);
        }
        .btn-block {
          width: 100%;
          margin-bottom: var(--spacing-xl);
        }
        .plan-features {
          list-style: none;
        }
        .plan-features li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: var(--spacing-md);
          font-size: 0.95rem;
        }
        .plan-features li svg {
          color: var(--color-success);
        }
      `}</style>
        </section>
    );
};

export default Pricing;
