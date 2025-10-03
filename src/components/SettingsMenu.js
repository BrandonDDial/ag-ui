import React from 'react';

export default function SettingsMenu({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="settings-menu-overlay">
      <div className="settings-menu">
        <h2>User Settings</h2>
        {/* Add settings fields here */}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
