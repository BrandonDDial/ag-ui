import React from 'react';

export default function ConnectionStatus({ state }) {
  const color = state === 'connected' ? 'green' : state === 'connecting' ? 'orange' : 'red';
  return (
    <div className="connection-status" style={{ color }}>
      {state}
    </div>
  );
}
