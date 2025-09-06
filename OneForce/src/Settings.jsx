import React from "react";
import { Settings as SettingsIcon } from "lucide-react"; // Import lucide-react icon

export default function Settings() {
  return (
    <div className="page-container">
      <div className="flex items-center gap-2 mb-4">
        <SettingsIcon className="w-6 h-6 text-blue-500" /> {/* Lucide icon */}
        <h1 className="text-xl font-semibold">Settings</h1>
      </div>

      <p>Manage your account preferences and notifications.</p>

      <div className="settings-section">
        <h2 className="font-medium">Account Settings</h2>
        <label className="block mb-2">
          Username:
          <input
            type="text"
            placeholder="Enter new username"
            className="input-field"
          />
        </label>
        <label className="block">
          Email:
          <input
            type="email"
            placeholder="Enter new email"
            className="input-field"
          />
        </label>
      </div>

      <div className="settings-section">
        <h2 className="font-medium">Notifications</h2>
        <label className="block">
          <input type="checkbox" className="mr-2" />
          Email Notifications
        </label>
        <label className="block">
          <input type="checkbox" className="mr-2" />
          SMS Alerts
        </label>
      </div>

      <button className="btn-save mt-4">Save Changes</button>
    </div>
  );
}
