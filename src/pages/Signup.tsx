import React from "react";
import { useNavigate } from "react-router-dom";

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock: navigate to dashboard after signup
    navigate("/dashboard");
  };

  return (
    <div className="auth-page page">
      <div className="auth-card">
        <h1 className="auth-title">Create your Tenacity AI account</h1>
        <p className="auth-subtitle">
          Start with 3 free resumes, then upgrade to Pro for $9.99/month.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" placeholder="Jane Doe" required />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" required />
          </label>
          <button type="submit" className="primary-btn full-width">
            Sign up
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <button
            className="link-button"
            type="button"
            onClick={() => navigate("/login")}
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
