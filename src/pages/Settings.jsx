import React, { useState, useEffect } from "react";
import "./Settings.css";

const Settings = () => {
  const [settings, setSettings] = useState({
    userName: "",
    email: "",
    notifications: true,
    emailNotifications: false,
    darkMode: false,
    language: "en",
    taskReminders: true,
    autoSave: true,
    soundEffects: false,
  });

  const [showSaveMessage, setShowSaveMessage] = useState(false);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Save settings
  const handleSave = () => {
    localStorage.setItem("appSettings", JSON.stringify(settings));
    setShowSaveMessage(true);
    setTimeout(() => setShowSaveMessage(false), 3000);
  };

  // Reset to defaults
  const handleReset = () => {
    const defaultSettings = {
      userName: "",
      email: "",
      notifications: true,
      emailNotifications: false,
      darkMode: false,
      language: "en",
      taskReminders: true,
      autoSave: true,
      soundEffects: false,
    };
    setSettings(defaultSettings);
    localStorage.setItem("appSettings", JSON.stringify(defaultSettings));
  };

  // Clear all data
  const handleClearData = () => {
    if (window.confirm("Are you sure you want to clear all tasks and data? This cannot be undone.")) {
      localStorage.removeItem("tasks");
      localStorage.removeItem("appSettings");
      alert("All data has been cleared!");
      window.location.reload();
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>Manage your preferences and account settings</p>
      </div>

      {showSaveMessage && (
        <div className="save-message">
          ✅ Settings saved successfully!
        </div>
      )}

      <div className="settings-content">
        {/* Profile Section */}
        <div className="settings-section">
          <div className="section-header">
            <h2>👤 Profile</h2>
            <p>Update your personal information</p>
          </div>
          <div className="settings-group">
            <div className="input-group">
              <label htmlFor="userName">Name</label>
              <input
                type="text"
                id="userName"
                name="userName"
                value={settings.userName}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
              />
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="settings-section">
          <div className="section-header">
            <h2>🔔 Notifications</h2>
            <p>Control how you receive updates</p>
          </div>
          <div className="settings-group">
            <div className="toggle-group">
              <div className="toggle-info">
                <strong>Push Notifications</strong>
                <span>Get notified about task deadlines</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-group">
              <div className="toggle-info">
                <strong>Email Notifications</strong>
                <span>Receive daily task summaries via email</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-group">
              <div className="toggle-info">
                <strong>Task Reminders</strong>
                <span>Get reminded 30 minutes before tasks</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="taskReminders"
                  checked={settings.taskReminders}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="settings-section">
          <div className="section-header">
            <h2>🎨 Preferences</h2>
            <p>Customize your experience</p>
          </div>
          <div className="settings-group">
            <div className="input-group">
              <label htmlFor="language">Language</label>
              <select
                id="language"
                name="language"
                value={settings.language}
                onChange={handleChange}
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="hi">हिंदी</option>
              </select>
            </div>
            <div className="toggle-group">
              <div className="toggle-info">
                <strong>Dark Mode</strong>
                <span>Use dark theme (Coming soon)</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="darkMode"
                  checked={settings.darkMode}
                  onChange={handleChange}
                  disabled
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-group">
              <div className="toggle-info">
                <strong>Auto Save</strong>
                <span>Automatically save your changes</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="autoSave"
                  checked={settings.autoSave}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-group">
              <div className="toggle-info">
                <strong>Sound Effects</strong>
                <span>Play sounds for task completion</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="soundEffects"
                  checked={settings.soundEffects}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Data Management Section */}
        <div className="settings-section">
          <div className="section-header">
            <h2>💾 Data Management</h2>
            <p>Manage your app data</p>
          </div>
          <div className="settings-group">
            <div className="data-info">
              <div className="data-item">
                <span className="data-icon">📋</span>
                <div>
                  <strong>Total Tasks</strong>
                  <p>{JSON.parse(localStorage.getItem("tasks") || "[]").length} tasks stored</p>
                </div>
              </div>
              <button className="btn-danger" onClick={handleClearData}>
                🗑️ Clear All Data
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="settings-actions">
          <button className="btn-primary" onClick={handleSave}>
            💾 Save Changes
          </button>
          <button className="btn-secondary" onClick={handleReset}>
            🔄 Reset to Defaults
          </button>
        </div>

        {/* App Info */}
        <div className="app-info">
          <p>Smart Planner v1.0.0</p>
          <p>Made with ❤️ for productivity</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
