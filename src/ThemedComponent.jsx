import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

function ThemedComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const styles = {
    container: {
      backgroundColor: theme === 'light' ? '#f4f4f4' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      padding: '30px',
      textAlign: 'center',
      borderRadius: '10px',
    },
    button: {
      marginTop: '20px',
      padding: '10px 20px',
      fontSize: '16px',
      cursor: 'pointer',
    },
  };

  return (
    <div style={styles.container}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={toggleTheme} style={styles.button}>
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemedComponent;
