import React, { useState } from "react";
import {
  BookOpen,
  BarChart3,
  Award,
  Megaphone,
  Mail,
  Calendar,
  FolderOpen,
  Gift,
  Route,
  Clock,
  Settings as SettingsIcon,
  User,
} from "lucide-react";
import "./Dashboard.css";
import Profile from "./Profile";
import Settings from "./Settings";

// --- Mock Data ---
const coursesList = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn the fundamentals of React.",
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    description: "Deep dive into JS concepts.",
  },
  {
    id: 3,
    title: "Data Structures",
    description: "Understand data structures in depth.",
  },
];

const progressData = { totalCourses: 5, completedCourses: 3, percentage: 60 };

const certificates = [
  { id: 1, title: "React Basics", date: "2024-01-15" },
  { id: 2, title: "Advanced JavaScript", date: "2024-03-10" },
];

const announcements = [
  { id: 1, text: "New course on AI launching next week!" },
  { id: 2, text: "Maintenance scheduled for Sunday 2 AM." },
];

const messages = [
  { id: 1, from: "Teacher", text: "Don't forget to submit your assignment." },
  { id: 2, from: "Peer", text: "Can you help me with the project?" },
];

const upcomingEvents = [
  { id: 1, title: "Exam - React Basics", date: "2024-07-15" },
  { id: 2, title: "Workshop - Advanced JS", date: "2024-08-01" },
];

const resources = [
  { id: 1, title: "FAQ", link: "#" },
  { id: 2, title: "Download Course Materials", link: "#" },
  { id: 3, title: "Support", link: "#" },
];

const incentives = [
  { id: 1, title: "Completed First Course", points: 50 },
  { id: 2, title: "Top 10 Leaderboard", points: 100 },
  { id: 3, title: "Perfect Attendance", points: 75 },
];

const learningPathway = [
  { id: 1, step: "Start Basics", status: "done" },
  { id: 2, step: "Intermediate Modules", status: "in-progress" },
  { id: 3, step: "Final Project", status: "locked" },
];

const timeline = [
  { id: 1, milestone: "Registered", date: "2024-01-01" },
  { id: 2, milestone: "Completed 1st Module", date: "2024-02-15" },
  { id: 3, milestone: "Earned First Certificate", date: "2024-03-10" },
];

// --- Dashboard Component ---
export default function Dashboard({ userName, pathway }) {
  const [selectedPage, setSelectedPage] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const BackButton = () => (
    <button
      className="back-button"
      onClick={() => {
        setSelectedPage(null);
        setSelectedCertificate(null);
      }}
    >
      ← Back to Dashboard
    </button>
  );

  // --- Page Renderers ---
  const renderCourses = () => (
    <div className="page-container">
      <BackButton />
      <h1>Courses</h1>
      <ul className="list">
        {coursesList.map((course) => (
          <li key={course.id} className="list-item">
            <h3>{course.title}</h3>
            <p>{course.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderProgress = () => (
    <div className="page-container">
      <BackButton />
      <h1>Progress</h1>
      <p>
        You have completed {progressData.completedCourses} out of{" "}
        {progressData.totalCourses} courses.
      </p>
      <div className="progress-bar-container" style={{ maxWidth: 400 }}>
        <div
          className="progress-bar"
          style={{ width: `${progressData.percentage}%` }}
        />
      </div>
      <p>{progressData.percentage}% completed</p>
    </div>
  );

  const renderCertificates = () => (
    <div className="page-container">
      <BackButton />
      <h1>Certificates</h1>
      <ul className="list">
        {certificates.map((cert) => (
          <li
            key={cert.id}
            className="list-item clickable"
            onClick={() => setSelectedCertificate(cert)}
          >
            <strong>{cert.title}</strong> - Earned on {cert.date}
          </li>
        ))}
      </ul>
      {selectedCertificate && (
        <div className="certificate-detail">
          <h2>{selectedCertificate.title} Certificate</h2>
          <img
            src={`https://placehold.co/800x600/ffffff/000000?text=${encodeURIComponent(
              selectedCertificate.title + " Certificate",
            )}`}
            alt={`Certificate for ${selectedCertificate.title}`}
            className="certificate-image"
          />
        </div>
      )}
    </div>
  );

  const renderAnnouncements = () => (
    <div className="page-container">
      <BackButton />
      <h1>Announcements</h1>
      <ul className="list">
        {announcements.map((a) => (
          <li key={a.id} className="list-item">
            {a.text}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderMessages = () => (
    <div className="page-container">
      <BackButton />
      <h1>Messages</h1>
      <ul className="list">
        {messages.map((msg) => (
          <li key={msg.id} className="list-item">
            <strong>{msg.from}:</strong> {msg.text}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderUpcomingEvents = () => (
    <div className="page-container">
      <BackButton />
      <h1>Upcoming Events</h1>
      <ul className="list">
        {upcomingEvents.map((event) => (
          <li key={event.id} className="list-item">
            <strong>{event.title}</strong> - {event.date}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderResources = () => (
    <div className="page-container">
      <BackButton />
      <h1>Resources</h1>
      <ul className="list">
        {resources.map((res) => (
          <li key={res.id} className="list-item">
            <a href={res.link} target="_blank" rel="noopener noreferrer">
              {res.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderIncentives = () => (
    <div className="page-container">
      <BackButton />
      <h1>Incentives</h1>
      <ul className="list">
        {incentives.map((i) => (
          <li key={i.id} className="list-item">
            🎁 {i.title} (+{i.points} pts)
          </li>
        ))}
      </ul>
    </div>
  );

  const renderLearningPathway = () => (
    <div className="page-container">
      <BackButton />
      <h1>Learning Pathway</h1>
      <ul className="list">
        {learningPathway.map((step) => (
          <li key={step.id} className="list-item">
            {step.step} -{" "}
            <span className={`status-${step.status}`}>{step.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderTimeline = () => (
    <div className="page-container">
      <BackButton />
      <h1>Timeline</h1>
      <ul className="list">
        {timeline.map((t) => (
          <li key={t.id} className="list-item">
            <strong>{t.milestone}</strong> - {t.date}
          </li>
        ))}
      </ul>
    </div>
  );

  // --- Dashboard Home ---
  const renderDashboard = () => {
    const cards = [
      {
        name: "Courses",
        description: "Explore your available courses.",
        icon: <BookOpen />,
      },
      {
        name: "Progress",
        description: "Track your learning achievements.",
        icon: <BarChart3 />,
      },
      {
        name: "Certificates",
        description: "View your earned certificates.",
        icon: <Award />,
      },
      {
        name: "Announcements",
        description: "Stay updated with the latest news.",
        icon: <Megaphone />,
      },
      {
        name: "Messages",
        description: "Check your inbox for updates.",
        icon: <Mail />,
      },
      {
        name: "Upcoming Events",
        description: "View deadlines, exams, or workshops.",
        icon: <Calendar />,
      },
      {
        name: "Resources",
        description: "Access FAQs, downloads, and support.",
        icon: <FolderOpen />,
      },
      {
        name: "Incentives",
        description: "Track your rewards and points.",
        icon: <Gift />,
      },
      {
        name: "Learning Pathway",
        description: "See your roadmap.",
        icon: <Route />,
      },
      {
        name: "Timeline",
        description: "Follow your milestones.",
        icon: <Clock />,
      },
    ];

    return (
      <div className="dashboard">
        <header className="header">
          <div className="logo">OneForce Online Academy</div>
          <div className="header-icons">
            <SettingsIcon 
              className="icon clickable" 
              onClick={() => setSelectedPage("Settings")}
              role="button"
              tabIndex={0}
            />
            <User 
              className="icon clickable" 
              onClick={() => setSelectedPage("Profile")}
              role="button"
              tabIndex={0}
            />
          </div>
        </header>

        <main className="main">
          <h1>
            Welcome {userName} to the {pathway} Secondary Phase
          </h1>
          <div className="cards-grid">
            {cards.map(({ name, description, icon }) => (
              <div
                key={name}
                className="card"
                onClick={() => setSelectedPage(name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedPage(name);
                }}
              >
                <div className="card-icon">{icon}</div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  };

  // --- Switch ---
  switch (selectedPage) {
    case "Courses":
      return renderCourses();
    case "Progress":
      return renderProgress();
    case "Certificates":
      return renderCertificates();
    case "Announcements":
      return renderAnnouncements();
    case "Messages":
      return renderMessages();
    case "Upcoming Events":
      return renderUpcomingEvents();
    case "Resources":
      return renderResources();
    case "Incentives":
      return renderIncentives();
    case "Learning Pathway":
      return renderLearningPathway();
    case "Timeline":
      return renderTimeline();
    case "Profile":
      return (
        <div>
          <button
            className="back-button"
            onClick={() => setSelectedPage(null)}
          >
            ← Back to Dashboard
          </button>
          <Profile userName={userName} pathway={pathway} />
        </div>
      );
    case "Settings":
      return (
        <div>
          <button
            className="back-button"
            onClick={() => setSelectedPage(null)}
          >
            ← Back to Dashboard
          </button>
          <Settings />
        </div>
      );
    default:
      return renderDashboard();
  }
}
