import React from 'react';
import type { TemplateProps } from './types';

export const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
    return (
        <div className="resume-paper modern-template">
            <div className="paper-header">
                <h1>{data.personalDetails.fullName || 'Your Name'}</h1>
                <div className="contact-info">
                    {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
                    {data.personalDetails.phone && <span> • {data.personalDetails.phone}</span>}
                    {data.personalDetails.location && <span> • {data.personalDetails.location}</span>}
                    {data.personalDetails.linkedin && <span> • {data.personalDetails.linkedin}</span>}
                </div>
            </div>
            <div className="paper-body">
                {data.summary && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Summary</h2>
                        <p>{data.summary}</p>
                    </div>
                )}

                {data.experience.length > 0 && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Experience</h2>
                        {data.experience.map(exp => (
                            <div key={exp.id} className="preview-item">
                                <div className="preview-item-header">
                                    <div className="preview-title">{exp.jobTitle}</div>
                                    <div className="preview-date">{exp.startDate} - {exp.endDate}</div>
                                </div>
                                <div className="preview-subtitle">{exp.company}</div>
                                <p className="preview-desc">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.education.length > 0 && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Education</h2>
                        {data.education.map(edu => (
                            <div key={edu.id} className="preview-item">
                                <div className="preview-item-header">
                                    <div className="preview-title">{edu.school}</div>
                                    <div className="preview-date">{edu.startDate} - {edu.endDate}</div>
                                </div>
                                <div className="preview-subtitle">{edu.degree}</div>
                            </div>
                        ))}
                    </div>
                )}

                {data.skills.length > 0 && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Skills</h2>
                        <p>{data.skills.join(', ')}</p>
                    </div>
                )}

                {data.projects.length > 0 && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Projects</h2>
                        {data.projects.map(proj => (
                            <div key={proj.id} className="preview-item">
                                <div className="preview-item-header">
                                    <div className="preview-title">{proj.name}</div>
                                    {proj.link && <div className="preview-date">{proj.link}</div>}
                                </div>
                                <p className="preview-desc">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {!data.summary && data.experience.length === 0 && data.education.length === 0 && data.skills.length === 0 && data.projects.length === 0 && (
                    <p style={{ color: '#999', textAlign: 'center', marginTop: 50 }}>
                        Start typing to see your resume update live.
                    </p>
                )}
            </div>
            <style>{`
        .modern-template {
          font-family: 'Inter', sans-serif;
          color: #333;
        }
        .modern-template .paper-header {
          text-align: left;
          border-bottom: 2px solid #333;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .modern-template h1 {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 10px;
          letter-spacing: -0.5px;
        }
        .modern-template .contact-info {
          font-size: 0.9rem;
          color: #666;
        }
        .modern-template .preview-heading {
          font-size: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 1px solid #eee;
          padding-bottom: 5px;
          margin-bottom: 15px;
          color: #000;
        }
        .modern-template .preview-item {
          margin-bottom: 20px;
        }
        .modern-template .preview-title {
          font-weight: 700;
          font-size: 1.05rem;
        }
        .modern-template .preview-subtitle {
          font-weight: 500;
          color: #555;
          margin-bottom: 5px;
        }
        .modern-template .preview-date {
          font-size: 0.85rem;
          color: #888;
        }
        .modern-template .preview-desc {
          font-size: 0.95rem;
          line-height: 1.5;
          color: #444;
        }
      `}</style>
        </div>
    );
};
