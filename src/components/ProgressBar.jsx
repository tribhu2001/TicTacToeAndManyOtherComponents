import React, { useState, useEffect } from 'react';

const CountdownProgressBar = () => {
  const [progress, setProgress] = useState(10); // Initial value of 10

  useEffect(() => {
    if (progress > 0) {
      const timer = setInterval(() => {
        setProgress((prevProgress) => prevProgress - 1);
      }, 1000); // Decrement every 1 second

      return () => clearInterval(timer); // Cleanup on unmount or re-render
    }
  }, [progress]); // Re-run effect if progress changes

  // Calculate percentage for styling
  const progressBarWidth = (progress / 10) * 100;

  return (
    <div>
      <h2>Countdown Progress: {progress}</h2>
      <div style={{
        width: '200px',
        height: '20px',
        backgroundColor: '#e0e0de',
        borderRadius: '5px',
      }}>
        <span style={{position: 'absolute', zIndex: '2', justifyContent: 'center', width: 'inherit', display: 'flex'}}>{progressBarWidth/10}</span>
        <div style={{
          transform: `ScaleX(${progressBarWidth/100})`,
          transformOrigin: 'left',
          height: '100%',
          backgroundColor: 'dodgerblue',
          borderRadius: 'inherit',
          overflow: 'none'
        }}></div>
      </div>
    </div>
  );
};

export default CountdownProgressBar;