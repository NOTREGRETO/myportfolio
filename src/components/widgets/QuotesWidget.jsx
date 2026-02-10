import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "The mind is everything. What you think you become.", author: "Buddha" },
];

const QuotesWidget = ({ options = {} }) => {
  const [index, setIndex] = useState(0);
  const { 
    interval = 10000,
    textColor = 'text-white'
  } = options;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, interval);
    return () => clearInterval(timer);
  }, [interval]);

  return (
    <div className="p-10 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-white max-w-[500px] relative overflow-hidden group">
      <Quote className="absolute -top-4 -left-4 w-24 h-24 text-white/5 group-hover:text-white/10 transition-colors" />
      <div className="relative z-10">
        <p className="text-2xl font-serif italic mb-6 leading-relaxed">
          "{quotes[index].text}"
        </p>
        <p className="text-right text-sm uppercase tracking-widest text-gray-400">
          — {quotes[index].author}
        </p>
      </div>
    </div>
  );
};

export default QuotesWidget;
