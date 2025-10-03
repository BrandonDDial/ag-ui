import React from 'react';

export default function Notification({ message, type, onClose }) {
  if (!message) return null;
  return (
    <div className={`notification ${type || 'info'}`}> 
      <span>{message}</span>
      <button onClick={onClose}>×</button>
    </div>
  );
}
