import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  // Mock data for existing resumes (empty for now to show empty state, or populate to show list)
  // For this task, I'll show the empty state with a "New Resume" button as requested
  const resumes: Array<{ id: string, title: string, date: string }> = [];

  return (
    <div className="app-root page">
      <header className="nav">
        <div className="nav-left">
          <span className="logo-dot" />
          <span className="logo-text">Tenacity AI</span>
        </div>
        <div className="nav-right">
          <button className="nav-cta" onClick={() => navigate("/templates")}>
            New resume
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <h1 className="dashboard-title">Your resumes</h1>

          {resumes.length > 0 ? (
            <div className="resume-list">
              {resumes.map(resume => (
                <div key={resume.id} className="resume-item">
                  <span>{resume.title}</span>
                  <span>{resume.date}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty-state">
              <p className="dashboard-subtitle">
                You don&apos;t have any resumes yet.
              </p>
              <button
                className="primary-btn"
                onClick={() => navigate("/templates")}
              >
                Create your first resume
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
