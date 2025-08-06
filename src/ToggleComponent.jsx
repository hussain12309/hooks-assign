import React from 'react';
import { useToggle } from './useToggle';

function ToggleComponent() {
  const [isVisible, { toggle }] = useToggle();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <button onClick={toggle}>
        {isVisible ? 'Hide' : 'Show'} Message
      </button>
      {isVisible && <p style={{ marginTop: '20px' }}>You toggled me!</p>}
    </div>
  );
}

export default ToggleComponent;
