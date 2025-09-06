import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function AuthForm() {
  const [mode, setMode] = useState("signup");
  const [consents, setConsents] = useState({ DBE: false, DHET: false, DEL: false });
  const navigate = useNavigate();

  const toggleConsent = (org) =>
    setConsents({ ...consents, [org]: !consents[org] });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful login/signup
    navigate("/phase-selection");
  };

  return (
    <div className="auth-card">
      <div className="text-center mb-6">
        <div className="logo">⚡</div>
        <h1 className="academy-name">OneForce Online Academy</h1>
        <p className="slogan">Empowering Students for the Future</p>
      </div>

      <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">
        {mode === "signup" ? "Create Your Account" : "Welcome Back"}
      </h2>

      <form className="space-y-4 text-center" onSubmit={handleSubmit}>
        <select className="input-field">
          <option>Student</option>
          <option>Educator</option>
          <option>Employer</option>
          <option>Government Official</option>
        </select>

        {mode === "signup" && (
          <>
            <input className="input-field" type="text" placeholder="Names" />
            <input className="input-field" type="text" placeholder="Surname" />
            <input className="input-field" type="text" placeholder="ID Number" />
            <input className="input-field" type="tel" placeholder="Phone" />
            <input className="input-field" type="text" placeholder="Address" />
            <input className="input-field" type="text" placeholder="School Name" />
          </>
        )}

        <input className="input-field" type="email" placeholder="Email" />
        <input className="input-field" type="password" placeholder="Password" />

        {mode === "signup" && (
          <div className="consent-buttons">
            {["DBE", "DHET", "DEL"].map((org) => (
              <button
                key={org}
                type="button"
                className={`consent-btn ${consents[org] ? "active" : ""}`}
                onClick={() => toggleConsent(org)}
              >
                {org}
              </button>
            ))}
          </div>
        )}

        {mode === "login" && (
          <div className="flex items-center gap-2 text-sm justify-center">
            <span className="text-gray-500">🔒</span>
            <span className="text-gray-600">Optional biometric login</span>
          </div>
        )}

        <button type="submit" className="submit-btn">
          {mode === "signup" ? "Create Account" : "Log In"}
        </button>
      </form>

      <p className="toggle-mode">
        {mode === "signup" ? (
          <>
            Already have an account?{" "}
            <button onClick={() => setMode("login")}>Log In</button>
          </>
        ) : (
          <>
            Don’t have an account?{" "}
            <button onClick={() => setMode("signup")}>Sign Up</button>
          </>
        )}
      </p>
    </div>
  );
}

export default function AuthPage() {
  return (
    <div className="auth-page">
      <AuthForm />
    </div>
  );
}