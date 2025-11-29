import React from "react";
import type { TemplateProps } from "./types";

const SidebarDarkTemplate: React.FC<TemplateProps> = ({ data }) => {
    const { personalDetails, title, summary, experience, education, skills } = data;
    const { fullName, location, email, phone, linkedin } = personalDetails;

    return (
        <div className="tpl-sidebar-dark">
            <aside className="tpl-sidebar-dark-left">
                <h1 className="tpl-sidebar-dark-name">{fullName || "OCTAVIO SILVA"}</h1>
                <p className="tpl-sidebar-dark-title">
                    {title || "Customer Service Representative"}
                </p>

                <section className="tpl-sidebar-dark-block">
                    <h2>Contact</h2>
                    <p>{email || "osilva123@email.com"}</p>
                    <p>{phone || "(123) 456-7890"}</p>
                    <p>{location || "Colorado Springs, CO"}</p>
                    {linkedin && <p>{linkedin}</p>}
                </section>

                <section className="tpl-sidebar-dark-block">
                    <h2>Education</h2>
                    {education && education.length > 0 ? (
                        education.map((edu) => (
                            <div key={edu.id} style={{ marginBottom: "8px" }}>
                                <div style={{ fontWeight: "bold" }}>{edu.degree}</div>
                                <div>{edu.school}</div>
                                <div>{edu.startDate} - {edu.endDate}</div>
                                <div>{edu.location}</div>
                            </div>
                        ))
                    ) : (
                        <p>Bachelor of Science, Business Management<br />Colorado State University Global<br />2008 - 2012<br />Greenwood Village, CO</p>
                    )}
                </section>

                <section className="tpl-sidebar-dark-block">
                    <h2>Skills</h2>
                    <p>
                        {skills && skills.length > 0
                            ? skills.join(" • ")
                            : "Zendesk • Intercom • Skype • Avaya • Confluence • Document360 • AWeber • SysAid"}
                    </p>
                </section>
            </aside>

            <main className="tpl-sidebar-dark-main">
                <section>
                    <h2>Work Experience</h2>
                    <p className="tpl-sidebar-dark-summary">
                        {summary ||
                            "Customer Service Representative with experience in ticket management, knowledge bases, and customer satisfaction improvements."}
                    </p>
                    {experience && experience.length > 0 ? (
                        experience.map((exp) => (
                            <div key={exp.id} style={{ marginBottom: "16px" }}>
                                <div style={{ fontWeight: "bold", fontSize: "14px" }}>{exp.jobTitle}</div>
                                <div style={{ fontStyle: "italic", marginBottom: "4px" }}>
                                    {exp.company} | {exp.startDate} - {exp.endDate}
                                </div>
                                <p>{exp.description}</p>
                            </div>
                        ))
                    ) : (
                        <p>Add your work history with bullet points for impact.</p>
                    )}
                </section>
            </main>
        </div>
    );
};

export default SidebarDarkTemplate;
