import React from 'react';
import { Wand2, Layout, FileText, Zap } from 'lucide-react';

const features = [
    {
        icon: <Wand2 size={24} />,
        title: 'AI Autofill & Rewrite',
        description: 'Instantly generate professional content for your resume. Rewrite bullet points to be more impactful with one click.'
    },
    {
        icon: <Layout size={24} />,
        title: 'Professional Templates',
        description: 'Choose from a library of ATS-friendly templates designed by recruiters. Switch designs instantly without losing data.'
    },
    {
        icon: <FileText size={24} />,
        title: 'Perfect PDF Export',
        description: 'Download high-quality PDFs that preserve formatting and pass Applicant Tracking Systems (ATS) every time.'
    },
    {
        icon: <Zap size={24} />,
        title: 'Tailored for Roles',
        description: 'Paste a job description and let our AI tailor your resume keywords and summary to match the specific role.'
    }
];

const Features: React.FC = () => {
    return (
        <section className="features">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Why use Tenacity AI?</h2>
                    <p className="section-subtitle">Everything you need to land your dream job.</p>
                </div>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
        .features {
          padding: 100px 0;
          background-color: white;
        }
        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }
        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: var(--spacing-md);
        }
        .section-subtitle {
          color: var(--color-text-secondary);
          font-size: 1.1rem;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
        }
        .feature-card {
          padding: 30px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }
        .feature-icon {
          width: 50px;
          height: 50px;
          background-color: rgba(29, 155, 240, 0.1);
          color: var(--color-accent);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--spacing-lg);
        }
        .feature-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: var(--spacing-sm);
        }
        .feature-description {
          color: var(--color-text-secondary);
          line-height: 1.6;
        }
      `}</style>
        </section>
    );
};

export default Features;
