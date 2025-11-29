import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { ResumeData } from "../types/resume";
import { TEMPLATE_COMPONENTS } from "../templates";
import type { TemplateId } from "../templates";

const Editor: React.FC = () => {
  const [searchParams] = useSearchParams();
  const templateParam = (searchParams.get("template") || "classic") as TemplateId;
  const TemplateComponent = TEMPLATE_COMPONENTS[templateParam] || TEMPLATE_COMPONENTS["classic"];

  const [mode, setMode] = useState<"manual" | "auto">("manual");
  const [aiCommand, setAiCommand] = useState("");

  const [resumeData, setResumeData] = useState<ResumeData>({
    id: "1",
    title: "My Resume",
    personalDetails: {
      fullName: "Jane Doe",
      email: "jane@example.com",
      phone: "+1 555-555-5555",
      location: "Toronto, ON",
      website: "",
      linkedin: "linkedin.com/in/janedoe",
    },
    summary:
      "Frontend developer with 3+ years of experience building responsive, accessible web apps.",
    experience: [
      {
        id: "exp1",
        jobTitle: "Frontend Developer",
        company: "Tech Corp",
        location: "Toronto, ON",
        startDate: "Jan 2021",
        endDate: "Present",
        current: true,
        description:
          "Built and maintained React dashboards. Improved page load speed by 30%.",
      },
    ],
    education: [
      {
        id: "edu1",
        degree: "BSc in Computer Science",
        school: "University of Toronto",
        location: "Toronto, ON",
        startDate: "2017",
        endDate: "2021",
        current: false,
        description: "",
      },
    ],
    skills: ["React", "TypeScript", "Node.js", "HTML", "CSS", "Tailwind"],
    projects: [],
  });

  const handleAiCommand = () => {
    const text = aiCommand.trim();
    if (!text) return;

    let updated = { ...resumeData };
    const lower = text.toLowerCase();

    // Handle "change location to"
    if (lower.startsWith("change location to ")) {
      const newLocation = text.substring("change location to ".length).trim();
      updated = {
        ...updated,
        personalDetails: {
          ...updated.personalDetails,
          location: newLocation,
        },
      };
    }

    // Handle "change name to"
    else if (lower.startsWith("change name to ")) {
      const newName = text.substring("change name to ".length).trim();
      updated = {
        ...updated,
        personalDetails: {
          ...updated.personalDetails,
          fullName: newName,
        },
      };
    }

    // Handle "add skill(s)"
    else if (lower.startsWith("add skill") || lower.startsWith("add skills")) {
      let skillText = text.replace(/add skills?/i, "").trim();
      skillText = skillText.replace(/^[-•]\s*/, "").trim();

      if (skillText) {
        const existingList = Array.isArray(updated.skills)
          ? updated.skills
          : (updated.skills || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);

        const newSkills = skillText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

        const merged = [
          ...existingList,
          ...newSkills.filter(
            (skill) =>
              !existingList.some((ex) => ex.toLowerCase() === skill.toLowerCase())
          ),
        ];

        updated.skills = merged;
      }
    }

    // Handle "add experience" or "add bullet"
    else if (lower.includes("add experience") || lower.includes("add bullet")) {
      const bulletText = text.replace(/add (experience|bullet) (for|about)?/i, "").trim();
      if (bulletText && updated.experience.length > 0) {
        updated = {
          ...updated,
          experience: updated.experience.map((exp, idx) =>
            idx === 0
              ? {
                ...exp,
                description: exp.description + "\n• " + bulletText,
              }
              : exp
          ),
        };
      }
    }

    setResumeData(updated);
    setAiCommand("");
  };

  const handlePersonalDetailChange = (
    field: keyof ResumeData["personalDetails"],
    value: string
  ) => {
    setResumeData((prev) => ({
      ...prev,
      personalDetails: {
        ...prev.personalDetails,
        [field]: value,
      },
    }));
  };

  const handleSummaryChange = (value: string) => {
    setResumeData((prev) => ({ ...prev, summary: value }));
  };

  const handleSkillsChange = (value: string) => {
    const skillsArray = value
      .split(/[,•\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
    setResumeData((prev) => ({ ...prev, skills: skillsArray }));
  };

  const handleExperienceChange = (index: number, field: string, value: string) => {
    setResumeData((prev) => {
      const newExperience = [...prev.experience];
      newExperience[index] = { ...newExperience[index], [field]: value };
      return { ...prev, experience: newExperience };
    });
  };

  const handleEducationChange = (index: number, field: string, value: string) => {
    setResumeData((prev) => {
      const newEducation = [...prev.education];
      newEducation[index] = { ...newEducation[index], [field]: value };
      return { ...prev, education: newEducation };
    });
  };

  return (
    <div className="page editor-page">
      {/* LEFT: Sidebar */}
      <aside className="editor-sidebar">
        {/* Mode Toggle */}
        <div className="editor-mode-toggle">
          <button
            className={`editor-mode-button ${mode === "manual" ? "editor-mode-button-active" : ""}`}
            onClick={() => setMode("manual")}
          >
            Manual
          </button>
          <button
            className={`editor-mode-button ${mode === "auto" ? "editor-mode-button-active" : ""}`}
            onClick={() => setMode("auto")}
          >
            Auto (AI)
          </button>
        </div>

        {mode === "manual" ? (
          <>
            <h2>Resume details</h2>
            <p className="editor-hint">
              Fill in your details. The preview on the right updates as you type.
            </p>

            {/* Personal info */}
            <div className="editor-section">
              <h3>Personal info</h3>
              <label>
                Full name
                <input
                  type="text"
                  value={resumeData.personalDetails.fullName}
                  onChange={(e) =>
                    handlePersonalDetailChange("fullName", e.target.value)
                  }
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={resumeData.personalDetails.email}
                  onChange={(e) =>
                    handlePersonalDetailChange("email", e.target.value)
                  }
                />
              </label>
              <label>
                Phone
                <input
                  type="tel"
                  value={resumeData.personalDetails.phone}
                  onChange={(e) =>
                    handlePersonalDetailChange("phone", e.target.value)
                  }
                />
              </label>
              <label>
                Location
                <input
                  type="text"
                  value={resumeData.personalDetails.location}
                  onChange={(e) =>
                    handlePersonalDetailChange("location", e.target.value)
                  }
                />
              </label>
              <label>
                LinkedIn
                <input
                  type="text"
                  value={resumeData.personalDetails.linkedin}
                  onChange={(e) =>
                    handlePersonalDetailChange("linkedin", e.target.value)
                  }
                />
              </label>
            </div>

            {/* Summary */}
            <div className="editor-section">
              <h3>Summary</h3>
              <textarea
                rows={3}
                value={resumeData.summary}
                onChange={(e) => handleSummaryChange(e.target.value)}
              />
            </div>

            {/* Experience */}
            <div className="editor-section">
              <h3>Experience</h3>
              {resumeData.experience.map((exp, index) => (
                <div key={exp.id} style={{ marginBottom: "12px" }}>
                  <label>
                    Job Title
                    <input
                      type="text"
                      value={exp.jobTitle}
                      onChange={(e) =>
                        handleExperienceChange(index, "jobTitle", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    Company
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) =>
                        handleExperienceChange(index, "company", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    Start Date
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) =>
                        handleExperienceChange(index, "startDate", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    End Date
                    <input
                      type="text"
                      value={exp.endDate}
                      onChange={(e) =>
                        handleExperienceChange(index, "endDate", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    Description
                    <textarea
                      rows={3}
                      value={exp.description}
                      onChange={(e) =>
                        handleExperienceChange(index, "description", e.target.value)
                      }
                    />
                  </label>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="editor-section">
              <h3>Education</h3>
              {resumeData.education.map((edu, index) => (
                <div key={edu.id} style={{ marginBottom: "12px" }}>
                  <label>
                    Degree
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) =>
                        handleEducationChange(index, "degree", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    School
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) =>
                        handleEducationChange(index, "school", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    Start Date
                    <input
                      type="text"
                      value={edu.startDate}
                      onChange={(e) =>
                        handleEducationChange(index, "startDate", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    End Date
                    <input
                      type="text"
                      value={edu.endDate}
                      onChange={(e) =>
                        handleEducationChange(index, "endDate", e.target.value)
                      }
                    />
                  </label>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="editor-section">
              <h3>Skills</h3>
              <textarea
                rows={2}
                value={resumeData.skills.join(", ")}
                onChange={(e) => handleSkillsChange(e.target.value)}
                placeholder="React, TypeScript, Node.js"
              />
              <p style={{ fontSize: "12px", color: "#536471", marginTop: "4px" }}>
                Separate skills with commas
              </p>
            </div>
          </>
        ) : (
          <div className="ai-mode-panel">
            <h2>AI Assistant</h2>
            <p className="editor-hint">
              Type instructions like "change location to Vancouver, BC", "add skill Next.js", or "add bullet for React dashboards".
            </p>
            <div className="ai-command-bar">
              <input
                type="text"
                value={aiCommand}
                onChange={(e) => setAiCommand(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAiCommand();
                  }
                }}
                placeholder="Type your command here..."
              />
              <button onClick={handleAiCommand}>Apply</button>
            </div>
          </div>
        )}
      </aside>

      {/* RIGHT: Preview */}
      <main className="editor-preview">
        <div className="resume-page">
          <TemplateComponent data={resumeData} />
        </div>
      </main>
    </div>
  );
};

export default Editor;
