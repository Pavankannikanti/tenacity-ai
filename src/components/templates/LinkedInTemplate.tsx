// src/components/templates/LinkedInTemplate.tsx
import React from "react";
import type { TemplateProps } from './types';

export const LinkedInTemplate: React.FC<TemplateProps> = ({ data }) => {
    const {
        personalDetails,
        summary,
        experience,
        education,
        skills,
    } = data;

    const contactLine = [personalDetails.email, "linkedin.com/in/your-name", personalDetails.location]
        .filter(Boolean)
        .join(" • ");

    return (
        <div className="template-linkedin">
            {/* Header */}
            <header className="lk-header">
                <div>
                    <h1 className="lk-name">{personalDetails.fullName || "Keith O'Donnell"}</h1>
                </div>
                <div className="lk-header-right">
                    <p>{personalDetails.location || "City, State Zip"}</p>
                    <p>{personalDetails.phone || "(555) 555-1234"}</p>
                </div>
            </header>

            <p className="lk-contact">
                {contactLine || "keithodonnell@email.com • linkedin.com/in/your-name"}
            </p>

            <p className="lk-headline">
                {summary ||
                    "Brief LinkedIn-style headline summarizing your abilities and top skills."}
            </p>

            <hr className="lk-divider" />

            {/* Top skills */}
            <section className="lk-section">
                <h2 className="lk-section-title">Top Skills</h2>
                {skills.length > 0 ? (
                    <ul className="lk-skills-list">
                        {skills.map((skill, idx) => (
                            <li key={idx}>{skill}</li>
                        ))}
                    </ul>
                ) : (
                    <p className="lk-placeholder">
                        Add your skills in the Skills box (one per line). They&apos;ll show
                        up here as bullets.
                    </p>
                )}
            </section>

            {/* Work experience */}
            <section className="lk-section">
                <h2 className="lk-section-title">Work Experience</h2>
                {experience.length > 0 ? (
                    <div>
                        {experience.map((exp) => (
                            <div key={exp.id} className="lk-experience-item">
                                <div className="lk-exp-header">
                                    <strong>{exp.jobTitle}</strong> at {exp.company}
                                </div>
                                <div className="lk-exp-date">
                                    {exp.startDate} - {exp.endDate}
                                </div>
                                <p className="lk-body-text">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="lk-placeholder">
                        Use this section to describe your most relevant roles. You can paste
                        job titles, companies and bullet points here.
                    </p>
                )}
            </section>

            {/* Education */}
            <section className="lk-section">
                <h2 className="lk-section-title">Education</h2>
                {education.length > 0 ? (
                    <div>
                        {education.map((edu) => (
                            <div key={edu.id} className="lk-education-item">
                                <p className="lk-body-text">
                                    <strong>{edu.degree}</strong>, {edu.school}, {edu.location} ({edu.startDate} - {edu.endDate})
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="lk-body-text">
                        Degree, Graduation Year (YYYY), College Name, Location
                    </p>
                )}
            </section>
        </div>
    );
};


