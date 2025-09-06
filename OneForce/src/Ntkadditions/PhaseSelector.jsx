import React from "react";
import { useNavigate } from "react-router-dom";

export default function PhaseSelector() {
  const navigate = useNavigate();
  const phases = [
    { id: "foundation", label: "Foundation Phase (DBE)" },
    { id: "secondary", label: "Secondary Phase (DHET)" },
    { id: "tertiary", label: "Tertiary Phase" },
    { id: "e4e", label: "Education for Employability (E4E)" },
    { id: "del", label: "Department of Employment and Labour (DEL)" },
  ];

  const handleSelect = (phaseId) => {
    localStorage.setItem("selectedPhase", phaseId);
    navigate(`/courses/${phaseId}`);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Select Your Educational Pathway</h2>
      <ul>
        {phases.map((phase) => (
          <li key={phase.id}>
            <button onClick={() => handleSelect(phase.id)}>
              {phase.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}