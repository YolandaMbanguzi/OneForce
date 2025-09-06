import React from "react";
import { User } from "lucide-react"; // Import lucide-react icon

export default function Profile({
  userName = "Student",
  pathway = "Foundation",
}) {
  return (
    <div className="page-container">
      <div className="flex items-center gap-2 mb-4">
        <User className="w-6 h-6 text-blue-500" /> {/* Lucide icon */}
        <h1 className="text-xl font-semibold">Profile</h1>
      </div>

      <p>View and edit your personal information.</p>

      <div className="profile-section">
        <h2 className="font-medium">Personal Information</h2>
        <p>
          <strong>Name:</strong> {userName}
        </p>
        <p>
          <strong>Pathway:</strong> {pathway}
        </p>
      </div>

      <div className="profile-section">
        <h2 className="font-medium">Security</h2>
        <label className="block mb-2">
          Password:
          <input
            type="password"
            placeholder="Enter new password"
            className="input-field"
          />
        </label>
        <label className="block">
          Confirm Password:
          <input
            type="password"
            placeholder="Confirm new password"
            className="input-field"
          />
        </label>
      </div>

      <button className="btn-save mt-4">Update Profile</button>
    </div>
  );
}
