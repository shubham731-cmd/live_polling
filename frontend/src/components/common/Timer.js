import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const Timer = () => {
  const { timeRemaining } = useSelector(state => state.poll);
  const [displayTime, setDisplayTime] = useState(timeRemaining);

  useEffect(() => {
    setDisplayTime(timeRemaining);
  }, [timeRemaining]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerClass = () => {
    if (displayTime <= 10) return 'timer critical';
    if (displayTime <= 30) return 'timer warning';
    return 'timer normal';
  };

  if (displayTime <= 0) return null;

  return (
    <div className={getTimerClass()}>
      <span className="timer-icon">⏰</span>
      <span className="timer-text">{formatTime(displayTime)}</span>
    </div>
  );
};

export default Timer;