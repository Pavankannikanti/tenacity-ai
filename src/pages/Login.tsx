import React from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock: navigate to dashboard after login
    navigate("/dashboard");
  };

  return (
    <div className="auth-page page">
      <div className="auth-card">
        <h1 className="auth-title">Log in to Tenacity AI</h1>
        <p className="auth-subtitle">
          Continue editing your resumes and templates.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" required />
          </label>
          <button type="submit" className="primary-btn full-width">
            Log in
          </button>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account?{" "}
          <button
            className="link-button"
            type="button"
            onClick={() => navigate("/signup")}
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
