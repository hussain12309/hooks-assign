import React, { useState } from 'react';
import RandomNumberGenerator from './useEffect';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from './ThemeProvider';
import ThemedComponent from './ThemedComponent';
import PreferenceComponent from './PreferenceComponent';
import SearchComponent from './SearchComponent';
import ToggleComponent from './ToggleComponent';

function Counter() {
  const [count, setCount] = useState(0); // initial count is 0

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);
//   const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <ThemeProvider>
//     <ThemedComponent />
//   </ThemeProvider>
// );


  return (
    <div style={styles.container}>
      <h2>Counter: {count}</h2>
      <div style={styles.buttonContainer}>
        <button onClick={increment} style={styles.button}>Increment</button>
        <button onClick={decrement} style={styles.button}>Decrement</button>
        <button onClick={reset} style={styles.button}>Reset</button>
      </div>
      <RandomNumberGenerator/>
      <div>
      <h1 style={{ textAlign: 'center' }}>🌟 Custom Hooks Demo</h1>

      <section style={{ margin: '40px 0' }}>
        <h2 style={{ textAlign: 'center' }}>1. useLocalStorage - Theme Preference</h2>
        <PreferenceComponent />
      </section>

      <section style={{ margin: '40px 0' }}>
        <h2 style={{ textAlign: 'center' }}>2. useDebounce - Search Input</h2>
        <SearchComponent />
      </section>

      <section style={{ margin: '40px 0' }}>
        <h2 style={{ textAlign: 'center' }}>3. useToggle - Toggle Visibility</h2>
        <ToggleComponent />
      </section>
    </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '50px',
  },
  buttonContainer: {
    marginTop: '20px',
  },
  button: {
    margin: '0 10px',
    padding: '10px 20px',
    fontSize: '16px',
  },
};

export default Counter;
