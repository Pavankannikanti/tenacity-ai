import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TemplateGallery from "./TemplateGallery";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, loading } = useAuth();

  // Temporarily disabled for development - mock user is always set
  // useEffect(() => {
  //   if (!loading && !currentUser) {
  //     navigate("/login");
  //   }
  // }, [currentUser, loading, navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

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
        {/* Mock empty state check */}
        {true ? (
          <div className="dashboard-empty-card">
            <h1 className="dashboard-title">Your resumes</h1>
            <p className="dashboard-subtitle">
              Pick a layout that matches your profile. You can edit every detail in the next step.
            </p>
            <TemplateGallery showHeading={false} />
          </div>
        ) : (
          <div>
            <h1 className="dashboard-title">Your resumes</h1>
            <p className="dashboard-subtitle">
              You don&apos;t have any resumes yet. Create one to get started.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
