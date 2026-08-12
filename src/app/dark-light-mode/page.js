'use client';

import { useState } from 'react';

export default function DarkLightModePage() {
  const [mode, setMode] = useState('sun');

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === 'sun' ? 'moon' : 'sun'));
  };

  const isSun = mode === 'sun';

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    
        backgroundColor: isSun ? '#fde047' : '#0f172a',
      }}
    >
      <button
        onClick={toggleMode}
        style={{
          padding: '12px 24px',
          marginBottom: '32px',
          backgroundColor: isSun ? '#000000' : '#ffffff',
          color: isSun ? '#ffffff' : '#000000',
          borderRadius: '8px',
          fontWeight: '500',
          border: 'none',
          cursor: 'pointer',
          
        }}
      >
        Switch to {isSun ? 'Moon' : 'Sun'} Mode
      </button>

      <div
        style={{
          width: '96px',
          height: '96px',
          backgroundColor: isSun ? '#eab308' : '#1e293b',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '48px',
          
        }}
      >
        {isSun ? '☀️' : '🌙'}
      </div>
    </main>
  );
}