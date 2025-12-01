import React from "react";
import { useNavigate } from "react-router-dom";
import type { ResumeData } from "../types/resume";
import {
    TEMPLATE_LABELS,
    TEMPLATE_COMPONENTS,
} from "../templates";
import type { TemplateId } from "../templates";

const SAMPLE_DATA: ResumeData = {
    id: "sample",
    title: "Target Role Title",
    personalDetails: {
        fullName: "Sample Name",
        email: "you@example.com",
        phone: "(123) 456-7890",
        location: "City, Country",
        website: "",
        linkedin: "",
    },
    summary: "Short summary about your experience and strengths.",
    experience: [
        {
            id: "exp1",
            jobTitle: "Job Title",
            company: "Company Name",
            location: "City, State",
            startDate: "2020",
            endDate: "Present",
            current: true,
            description: "Description of your responsibilities and achievements.",
        },
    ],
    education: [
        {
            id: "edu1",
            degree: "Degree Name",
            school: "School Name",
            location: "City, State",
            startDate: "2016",
            endDate: "2020",
            current: false,
            description: "",
        },
    ],
    skills: ["Skill 1", "Skill 2", "Skill 3"],
    projects: [],
};

const TemplateGallery: React.FC = () => {
    const navigate = useNavigate();

    const handleSelect = (templateId: TemplateId) => {
        navigate(`/editor?template=${templateId}`);
    };

    return (
        <div className="app-root page">
            <header className="nav">
                <div className="nav-left">
                    <span className="logo-dot" />
                    <span className="logo-text">Tenacity AI</span>
                </div>
            </header>

            <div className="template-gallery-container">
                <div className="template-gallery-header">
                    <h1>Choose a template</h1>
                    <p>
                        Pick a layout that matches your profile. You can edit everything
                        next.
                    </p>
                </div>

                <div className="template-grid">
                    {(Object.keys(TEMPLATE_LABELS) as TemplateId[]).map((id) => {
                        const TemplateComponent = TEMPLATE_COMPONENTS[id];

                        return (
                            <button
                                key={id}
                                className="template-card"
                                onClick={() => handleSelect(id)}
                            >
                                <div className="template-thumbnail">
                                    <TemplateComponent data={SAMPLE_DATA} />
                                </div>
                                <div className="template-card-footer">
                                    <span>{TEMPLATE_LABELS[id]}</span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default TemplateGallery;
