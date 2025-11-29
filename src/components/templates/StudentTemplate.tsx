import React from "react";
import type { TemplateProps } from "./types";

const StudentTemplate: React.FC<TemplateProps> = ({ data }) => {
    const { personalDetails, title, summary, experience, education, skills } = data;
    const { fullName, location, email, phone } = personalDetails;

    return (
        <div className="tpl-student">
            <header className="tpl-student-header">
                <h1>{fullName || "ARLO BISHOP"}</h1>
                <p className="tpl-student-subtitle">
                    {title || "High School Student"}
                </p>
                <p className="tpl-student-contact">
                    {email || "a.bishop@email.com"} • {phone || "(123) 456-7890"} •{" "}
                    {location || "Richmond, VA"}
                </p>
            </header>

            <section className="tpl-student-section">
                <h2 className="tpl-student-blue">Work Experience</h2>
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
                    <p>Add your part-time jobs, volunteering, or projects here.</p>
                )}
            </section>

            <section className="tpl-student-section">
                <h2 className="tpl-student-blue">Education</h2>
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
                    <p>The Collegiate School – High school diploma, 2020 – current, Richmond, VA</p>
                )}
            </section>

            <section className="tpl-student-section">
                <h2 className="tpl-student-blue">Skills</h2>
                <p>{skills && skills.length > 0 ? skills.join(", ") : "List skills like software, tools, or strengths."}</p>
            </section>

            {summary && (
                <section className="tpl-student-section">
                    <h2 className="tpl-student-blue">Summary</h2>
                    <p>{summary}</p>
                </section>
            )}
        </div>
    );
};

export default StudentTemplate;
