import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function CourseCatalog() {
  const { phaseId } = useParams();
  const [modules, setModules] = useState([]);

  const allModules = {
    foundation: [
      { id: 1, title: "Basic Computer Literacy", desc: "Intro to computers, typing, and internet safety." },
      { id: 2, title: "Intro to Business", desc: "Simple entrepreneurship concepts for beginners." }
    ],
    secondary: [
      { id: 3, title: "Intermediate Excel", desc: "Data analysis and reporting skills." },
      { id: 4, title: "Financial Literacy", desc: "Budgeting, saving, and investing basics." }
    ],
    tertiary: [
      { id: 5, title: "Advanced Project Management", desc: "Agile, Scrum, and leadership skills." },
      { id: 6, title: "Digital Marketing", desc: "SEO, social media, and analytics." }
    ],
    e4e: [
      { id: 7, title: "Workplace Readiness", desc: "CV writing, interview prep, and etiquette." },
      { id: 8, title: "Entrepreneurship Toolkit", desc: "Business planning and compliance." }
    ],
    del: [
      { id: 9, title: "Job Search Strategies", desc: "Finding and applying for jobs effectively." },
      { id: 10, title: "Gig Economy Skills", desc: "Freelancing, remote work, and contracts." }
    ]
  };

  useEffect(() => {
    setModules(allModules[phaseId] || []);
  }, [phaseId]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Available Courses – {phaseId.toUpperCase()}</h2>
      {modules.length > 0 ? (
        <ul>
          {modules.map((mod) => (
            <li key={mod.id}>
              <h3>{mod.title}</h3>
              <p>{mod.desc}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No courses found for this phase.</p>
      )}
    </div>
  );
}