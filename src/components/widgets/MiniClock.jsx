import React, { useState, useEffect } from 'react';

const MiniClock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const hours = time.getHours();
    const minutes = time.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;

    return (
        <div className="flex flex-col items-center justify-center leading-none select-none">
            <span className="text-xl font-black font-mono text-white tracking-tighter">{displayHours}</span>
            <span className="text-sm font-bold font-mono text-blue-400 tracking-widest">{displayMinutes}</span>
            <span className="text-[9px] font-bold text-gray-500 uppercase mt-0.5">{ampm}</span>
        </div>
    );
};

export default MiniClock;
