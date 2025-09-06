
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./SmartNav.css";

export default function SmartNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const phases = [
    { id: "phase-selection", label: "Phase 2: Select Path" },
    { id: "foundation", label: "Foundation" },
    { id: "secondary", label: "Secondary" },
    { id: "tertiary", label: "Tertiary" },
    { id: "e4e", label: "E4E" },
    { id: "del", label: "DEL" }
  ];

  const goToPhase = (phaseId) => {
    if (phaseId === "phase-selection") {
      navigate("/phase-selection");
    } else {
      navigate(`/courses/${phaseId}`);
    }
  };

  return (
    <nav className="smart-nav">
      <div className="logo-title" onClick={() => navigate("/")}>
        <img src="/logo.png" alt="OneForce Logo" className="nav-logo" />
        <span className="nav-title">OneForce Online Academy</span>
      </div>
      <ul className="nav-links">
        {phases.map((phase) => (
          <li
            key={phase.id}
            className={location.pathname.includes(phase.id) ? "active" : ""}
            onClick={() => goToPhase(phase.id)}
          >
            {phase.label}
          </li>
        ))}
      </ul>
    </nav>
  );
}