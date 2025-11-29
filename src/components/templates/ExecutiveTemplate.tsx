import React from "react";
import type { TemplateProps } from "./types";

const ExecutiveTemplate: React.FC<TemplateProps> = ({ data }) => {
    const { personalDetails, title, summary, experience, education, skills } = data;
    const { fullName, location, email, phone, linkedin } = personalDetails;

    const contactLine = [location, phone, email, linkedin]
        .filter(Boolean)
        .join(" • ");

    return (
        <div className="tpl-executive">
            {/* Name band */}
            <header className="tpl-executive-header">
                <h1>{fullName || "BENJAMIN HENDERSON"}</h1>
            </header>

            {/* Headline */}
            <p className="tpl-executive-headline">
                {summary ? "Professional Summary" : "Use a strong headline. For example: President and CEO"}
            </p>
            <p className="tpl-executive-subheadline">
                {title || "P&L up to $150M | Global Teams of 400+ | 300% Revenue Growth in 4 Years"}
            </p>

            {/* Contact line */}
            <p className="tpl-executive-contact">
                {contactLine || "City, State Zip • (555) 555-1234 • benhenderson@email.com • linkedin.com/in/your-name-here"}
            </p>

            <hr className="tpl-executive-rule" />

            {/* Top skills */}
            <section className="tpl-executive-section">
                <h2>Top Skills</h2>
                {skills && skills.length > 0 ? (
                    <ul>
                        {skills.map((skill, idx) => (
                            <li key={idx}>{skill}</li>
                        ))}
                    </ul>
                ) : (
                    <ul>
                        <li>Add a brief explanation to provide context and show your depth.</li>
                        <li>Include target job title, industry/space, years of experience, and specialties.</li>
                        <li>Highlight key achievements or career themes.</li>
                    </ul>
                )}
            </section>

            {/* Experience */}
            <section className="tpl-executive-section">
                <h2>Professional Experience</h2>
                {experience && experience.length > 0 ? (
                    experience.map((exp) => (
                        <div key={exp.id} style={{ marginBottom: "12px" }}>
                            <div style={{ fontWeight: "bold" }}>{exp.jobTitle}</div>
                            <div style={{ fontStyle: "italic" }}>
                                {exp.company} | {exp.startDate} - {exp.endDate}
                            </div>
                            <p>{exp.description}</p>
                        </div>
                    ))
                ) : (
                    <p>Add your senior-level experience here with strong, impact-focused bullets.</p>
                )}
            </section>

            {/* Education */}
            <section className="tpl-executive-section">
                <h2>Education</h2>
                {education && education.length > 0 ? (
                    education.map((edu) => (
                        <div key={edu.id} style={{ marginBottom: "8px" }}>
                            <div style={{ fontWeight: "bold" }}>{edu.degree}</div>
                            <div>
                                {edu.school}, {edu.location} | {edu.startDate} - {edu.endDate}
                            </div>
                        </div>
                    ))
                ) : (
                    <p>Degree, School Name, Graduation Year, Location.</p>
                )}
            </section>

            {/* Summary Content if present */}
            {summary && (
                <section className="tpl-executive-section">
                    <h2>Summary</h2>
                    <p>{summary}</p>
                </section>
            )}
        </div>
    );
};

export default ExecutiveTemplate;
