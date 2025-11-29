import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <span className="logo-dot" />
          <span className="logo-text">Tenacity AI</span>
        </Link>
        <nav className="nav">
          <Link to="/templates" className="nav-link">Templates</Link>
          <button className="nav-link" onClick={() => navigate("/pricing")}>Pricing</button>

          {currentUser ? (
            <button
              className="nav-cta"
              onClick={() => navigate("/dashboard")}
            >
              Go to dashboard
            </button>
          ) : (
            <>
              <button
                className="nav-link"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="nav-cta"
                onClick={() => navigate("/signup")}
              >
                Sign up
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
