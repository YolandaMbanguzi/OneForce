// App.jsx
import React, { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";

function AuthForm({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [pathway, setPathway] = useState("");
  const [subOption, setSubOption] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic required fields
    if (!email || !password) {
      alert("Email and password are required");
      return;
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    // South African ID number check (13 digits)
    if (mode === "signup" && !/^\d{13}$/.test(idNumber)) {
      alert("Please enter a valid 13-digit South African ID number");
      return;
    }

    // Consent check
    if (mode === "signup" && !Object.values(consents).includes(true)) {
      alert("Please consent to at least one department");
      return;
    }
    // For simplicity, we skip actual authentication
    if (mode === "login" || mode === "signup") {
      const userName = mode === "signup" ? name : "Yolanda"; // default name for login
      onLogin({ name: userName, pathway });
    }
  };

  return (
    <div className="auth-card">
      <div className="text-center mb-6">
        <div className="logo">⚡</div>
        <h1 className="academy-name">OneForce Online Academy</h1>
        <p className="slogan">Empowering Students for the Future</p>
      </div>

      <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">
        {mode === "signup"
          ? "Create Your Account"
          : mode === "forgot"
            ? "Reset Your Password"
            : "Welcome Back"}
      </h2>

      <form className="space-y-4 text-center" onSubmit={handleSubmit}>
        {mode === "signup" && (
          <>
            <input
              className="input-field"
              type="text"
              placeholder="Names"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input className="input-field" type="text" placeholder="Surname" />
            <input
              className="input-field"
              type="text"
              placeholder="ID Number"
            />
            <input className="input-field" type="tel" placeholder="Phone" />
            <input className="input-field" type="text" placeholder="Address" />
            <input
              className="input-field"
              type="text"
              placeholder="School Name"
            />
          </>
        )}

        <input
          className="input-field"
          type="email"
          placeholder="Email"
          required
        />
        {mode !== "forgot" && (
          <input
            className="input-field"
            type="password"
            placeholder="Password"
            required
          />
        )}

        {mode === "signup" && (
          <select
            className="input-field"
            value={pathway}
            onChange={(e) => {
              setPathway(e.target.value);
              setSubOption("");
            }}
            required
          >
            <option value="">Select Educational Pathway</option>
            <option value="foundation">Foundation Phase</option>
            <option value="secondary">Secondary Phase</option>
            <option value="tertiary">Tertiary</option>
            <option value="e4e">Educational for Employability (E4E)</option>
            <option value="labour">Department of Employment and Labour</option>
          </select>
        )}

        <button type="submit" className="submit-btn">
          {mode === "signup"
            ? "Create Account"
            : mode === "forgot"
              ? "Send Reset Link"
              : "Log In"}
        </button>
      </form>

      <p className="toggle-mode">
        {mode === "login" && (
          <>
            Don’t have an account?{" "}
            <button onClick={() => setMode("signup")}>Sign Up</button>
            <br />
            Forgot password?{" "}
            <button onClick={() => setMode("forgot")}>Reset Here</button>
          </>
        )}
        {mode === "signup" && (
          <>
            Already have an account?{" "}
            <button onClick={() => setMode("login")}>Log In</button>
          </>
        )}
        {mode === "forgot" && (
          <>
            Remembered your password?{" "}
            <button onClick={() => setMode("login")}>Back to Log In</button>
          </>
        )}
      </p>
    </div>
  );
}

// Top-level App
export default function App() {
  const [user, setUser] = useState(null); // null = not logged in

  return (
    <div className="auth-page">
      {user ? (
        <Dashboard userName={user.name} pathway={user.pathway} />
      ) : (
        <AuthForm onLogin={setUser} />
      )}
    </div>
  );
}
