import React from 'react';
import type { TemplateProps } from './types';

export const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
    return (
        <div className="resume-paper classic-template">
            <div className="paper-header">
                <h1>{data.personalDetails.fullName || 'Your Name'}</h1>
                <div className="contact-info">
                    {data.personalDetails.location && <span>{data.personalDetails.location}</span>}
                    {data.personalDetails.email && <span> | {data.personalDetails.email}</span>}
                    {data.personalDetails.phone && <span> | {data.personalDetails.phone}</span>}
                </div>
            </div>

            <div className="paper-body">
                {data.summary && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Professional Summary</h2>
                        <hr />
                        <p>{data.summary}</p>
                    </div>
                )}

                {data.experience.length > 0 && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Experience</h2>
                        <hr />
                        {data.experience.map(exp => (
                            <div key={exp.id} className="preview-item">
                                <div className="preview-item-header">
                                    <div className="preview-title">
                                        <strong>{exp.jobTitle}</strong>, {exp.company}
                                    </div>
                                    <div className="preview-date">{exp.startDate} - {exp.endDate}</div>
                                </div>
                                <p className="preview-desc">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {data.education.length > 0 && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Education</h2>
                        <hr />
                        {data.education.map(edu => (
                            <div key={edu.id} className="preview-item">
                                <div className="preview-item-header">
                                    <div className="preview-title">
                                        <strong>{edu.school}</strong>, {edu.location}
                                    </div>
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
                        <hr />
                        <p>{data.skills.join(' • ')}</p>
                    </div>
                )}

                {data.projects.length > 0 && (
                    <div className="preview-section">
                        <h2 className="preview-heading">Projects</h2>
                        <hr />
                        {data.projects.map(proj => (
                            <div key={proj.id} className="preview-item">
                                <div className="preview-item-header">
                                    <div className="preview-title"><strong>{proj.name}</strong></div>
                                    {proj.link && <div className="preview-date">{proj.link}</div>}
                                </div>
                                <p className="preview-desc">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <style>{`
        .classic-template {
          font-family: 'Times New Roman', serif;
          color: #000;
          line-height: 1.4;
        }
        .classic-template .paper-header {
          text-align: center;
          margin-bottom: 20px;
        }
        .classic-template h1 {
          font-size: 24pt;
          font-weight: bold;
          margin-bottom: 5px;
          text-transform: uppercase;
        }
        .classic-template .contact-info {
          font-size: 11pt;
        }
        .classic-template .preview-heading {
          font-size: 12pt;
          font-weight: bold;
          text-transform: uppercase;
          margin-top: 15px;
          margin-bottom: 2px;
        }
        .classic-template hr {
          border: 0;
          border-top: 1px solid #000;
          margin-bottom: 10px;
        }
        .classic-template .preview-item {
          margin-bottom: 10px;
        }
        .classic-template .preview-item-header {
          display: flex;
          justify-content: space-between;
        }
        .classic-template .preview-title {
          font-size: 11pt;
        }
        .classic-template .preview-date {
          font-size: 11pt;
        }
        .classic-template .preview-desc {
          font-size: 11pt;
        }
      `}</style>
        </div>
    );
};
