import React, { useState, useEffect } from 'react';

function RandomNumberGenerator() {
  const [randomNumber, setRandomNumber] = useState(Math.floor(Math.random() * 100));

  useEffect(() => {
    const intervalId = setInterval(() => {
      const newRandom = Math.floor(Math.random() * 100);
      setRandomNumber(newRandom);
    }, 3000);

    
    return () => {
      clearInterval(intervalId);
      console.log('Interval cleared');
    };
  }, []); 

  return (
    <div style={styles.container}>
      <h2>Random Number: {randomNumber}</h2>
      <p>Updates every 3 seconds</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '50px',
    fontSize: '24px',
  },
};

export default RandomNumberGenerator;
