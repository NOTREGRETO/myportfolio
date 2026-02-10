import React, { useState, useEffect } from 'react';

const CountdownWidget = ({ options = {} }) => {
  const { 
    targetDate = new Date(new Date().getFullYear() + 1, 0, 1).toISOString(),
    title = 'New Year',
    textColor = 'text-white'
  } = options;

  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    return (
      <div key={interval} className="flex flex-col items-center p-4 bg-white/5 rounded-lg min-w-[80px]">
        <span className="text-4xl font-bold">{timeLeft[interval]}</span>
        <span className="text-[10px] uppercase tracking-widest text-gray-400">{interval}</span>
      </div>
    );
  });

  return (
    <div className="p-8 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-white text-center">
      <h3 className="text-xl font-medium mb-6 uppercase tracking-widest opacity-80">{title}</h3>
      <div className="flex gap-4">
        {timerComponents.length ? timerComponents : <span className="text-2xl font-bold text-red-500">Event Passed!</span>}
      </div>
    </div>
  );
};

export default CountdownWidget;
