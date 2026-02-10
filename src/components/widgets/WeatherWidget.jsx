import React from 'react';
import { Sun, Cloud, CloudRain, Wind } from 'lucide-react';

const WeatherWidget = ({ options = {} }) => {
  const { 
    location = 'New York', 
    unit = '°C',
    theme = 'dark'
  } = options;

  // Mock data
  const weatherData = {
    temp: 22,
    condition: 'Sunny',
    high: 25,
    low: 18,
    humidity: 45,
    wind: 12
  };

  return (
    <div className={`p-8 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-white min-w-[300px]`}>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold">{location}</h2>
          <p className="text-gray-400 capitalize">{weatherData.condition}</p>
        </div>
        <Sun className="w-12 h-12 text-yellow-500 animate-pulse" />
      </div>

      <div className="flex items-center gap-4 mb-6">
        <span className="text-7xl font-bold">{weatherData.temp}{unit}</span>
        <div className="flex flex-col text-sm text-gray-400">
          <span>H: {weatherData.high}°</span>
          <span>L: {weatherData.low}°</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm bg-white/5 p-4 rounded-lg">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-blue-400" />
          <span>{weatherData.wind} km/h</span>
        </div>
        <div className="flex items-center gap-2">
          <CloudRain className="w-4 h-4 text-blue-400" />
          <span>{weatherData.humidity}% humidity</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
