import React from 'react';
import { useLocalStorage } from './useLocalStorage';

function PreferenceComponent() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <div style={{
      background: theme === 'light' ? '#eee' : '#222',
      color: theme === 'light' ? '#000' : '#fff',
      padding: '30px',
      textAlign: 'center',
    }}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </div>
  );
}

export default PreferenceComponent;
