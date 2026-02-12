import React, { useState } from 'react';
import { Layout, Clock, Cloud, Calendar, Quote, BarChart2, Copy, Check, ExternalLink } from 'lucide-react';
import ClockWidget from '../widgets/ClockWidget';
import WeatherWidget from '../widgets/WeatherWidget';
import CountdownWidget from '../widgets/CountdownWidget';
import QuotesWidget from '../widgets/QuotesWidget';
import LifeProgressWidget from '../widgets/LifeProgressWidget';
import CyberWidget from '../widgets/CyberWidget';
import ProjectPreviewWidget from '../widgets/ProjectPreviewWidget';
import { Shield } from 'lucide-react';

const WidgetCenter = () => {
  const [selectedWidget, setSelectedWidget] = useState('clock');
  const [copied, setCopied] = useState(false);
  const [options, setOptions] = useState({
    clock: { showSeconds: true, hour12: true, fontSize: 'text-6xl' },
    weather: { location: 'London', unit: '°C' },
    countdown: { title: 'New Year 2027', targetDate: '2027-01-01T00:00:00' },
    quotes: { interval: 10000 },
    life: { birthDate: '2000-01-01', expectedAge: 80 },
    cyber: { name: 'Parth', role: 'Cybersecurity' },
    project: {}
  });

  const widgets = [
    { id: 'clock', title: 'Clock', icon: Clock, component: ClockWidget },
    { id: 'weather', title: 'Weather', icon: Cloud, component: WeatherWidget },
    { id: 'countdown', title: 'Countdown', icon: Calendar, component: CountdownWidget },
    { id: 'quotes', title: 'Quotes', icon: Quote, component: QuotesWidget },
    { id: 'life', title: 'Life Progress', icon: BarChart2, component: LifeProgressWidget },
    { id: 'cyber', title: 'Cyber Profile', icon: Shield, component: CyberWidget },
    { id: 'project', title: 'Project Preview', icon: Layout, component: ProjectPreviewWidget },
  ];

  const handleCopyLink = () => {
    const baseUrl = window.location.origin;
    const params = new URLSearchParams({
      widget: selectedWidget,
      ...options[selectedWidget]
    }).toString();
    const link = `${baseUrl}?${params}`;
    
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const SelectedWidgetComponent = widgets.find(w => w.id === selectedWidget).component;

  return (
    <div className="flex h-full bg-[#0d1117] text-white overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-black/20 border-r border-white/5 p-6 space-y-2 shrink-0">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Layout className="w-5 h-5 text-blue-400" />
          Widget Center
        </h2>
        {widgets.map(w => (
          <button
            key={w.id}
            onClick={() => setSelectedWidget(w.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              selectedWidget === w.id 
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <w.icon className="w-5 h-5" />
            <span className="font-medium">{w.title}</span>
          </button>
        ))}
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col p-8 overflow-y-auto bg-gradient-to-br from-gray-900/50 to-black/80">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Customize Widget</h1>
            <p className="text-gray-400 mt-1">Adjust parameters and copy the unique link for Notion.</p>
          </div>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-lg active:scale-95"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Embed Link'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Preview */}
          <div className="space-y-4">
             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Live Preview</h3>
             <div className="aspect-square lg:aspect-video bg-black/40 rounded-3xl border border-white/5 flex items-center justify-center p-10 overflow-hidden relative group">
                {/* Background Animation pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)]"></div>
                   <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                </div>
                
                <div className="relative transform transition-transform duration-500 group-hover:scale-105">
                   <SelectedWidgetComponent options={options[selectedWidget]} />
                </div>
             </div>
          </div>

          {/* Configuration */}
          <div className="space-y-6">
             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Settings</h3>
             <div className="bg-white/5 rounded-2xl border border-white/5 p-6 space-y-6">
                {selectedWidget === 'clock' && (
                  <>
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Show Seconds</label>
                      <input 
                        type="checkbox" 
                        checked={options.clock.showSeconds}
                        onChange={(e) => setOptions({...options, clock: {...options.clock, showSeconds: e.target.checked}})}
                        className="w-5 h-5"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm">12-Hour Format</label>
                      <input 
                        type="checkbox" 
                        checked={options.clock.hour12}
                        onChange={(e) => setOptions({...options, clock: {...options.clock, hour12: e.target.checked}})}
                        className="w-5 h-5"
                      />
                    </div>
                  </>
                )}

                {selectedWidget === 'weather' && (
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                       <label className="text-sm text-gray-400">Location</label>
                       <input 
                         type="text" 
                         value={options.weather.location}
                         onChange={(e) => setOptions({...options, weather: {...options.weather, location: e.target.value}})}
                         className="bg-black/40 border border-white/10 rounded-lg p-2 focus:border-blue-500 outline-none"
                       />
                    </div>
                  </div>
                )}

                {selectedWidget === 'countdown' && (
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                       <label className="text-sm text-gray-400">Event Title</label>
                       <input 
                         type="text" 
                         value={options.countdown.title}
                         onChange={(e) => setOptions({...options, countdown: {...options.countdown, title: e.target.value}})}
                         className="bg-black/40 border border-white/10 rounded-lg p-2 focus:border-blue-500 outline-none"
                       />
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-sm text-gray-400">Target Date</label>
                       <input 
                         type="datetime-local" 
                         value={options.countdown.targetDate}
                         onChange={(e) => setOptions({...options, countdown: {...options.countdown, targetDate: e.target.value}})}
                         className="bg-black/40 border border-white/10 rounded-lg p-2 focus:border-blue-500 outline-none"
                       />
                    </div>
                  </div>
                )}

                {selectedWidget === 'life' && (
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                       <label className="text-sm text-gray-400">Birth Date</label>
                       <input 
                         type="date" 
                         value={options.life.birthDate}
                         onChange={(e) => setOptions({...options, life: {...options.life, birthDate: e.target.value}})}
                         className="bg-black/40 border border-white/10 rounded-lg p-2 focus:border-blue-500 outline-none"
                       />
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-sm text-gray-400">Expected Life Span (Years)</label>
                       <input 
                         type="number" 
                         value={options.life.expectedAge}
                         onChange={(e) => setOptions({...options, life: {...options.life, expectedAge: parseInt(e.target.value)}})}
                         className="bg-black/40 border border-white/10 rounded-lg p-2 focus:border-blue-500 outline-none"
                       />
                    </div>
                  </div>
                )}
             </div>
                
                {selectedWidget === 'cyber' && (
                  <div className="space-y-4">
                    <p className="text-sm text-gray-400">This widget showcases your cybersecurity portfolio. Edit the code in <code className="text-blue-400">src/components/widgets/CyberWidget.jsx</code> to customize skills and stats.</p>
                  </div>
                )}

                {selectedWidget === 'project' && (
                  <div className="space-y-4">
                    <p className="text-sm text-gray-400">This widget showcases your project portfolio. Edit the code in <code className="text-blue-400">src/components/widgets/ProjectPreviewWidget.jsx</code> to customize projects.</p>
                  </div>
                )}


             <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs leading-relaxed">
                <strong>Pro Tip:</strong> In Notion, paste the generated link and select <strong>"Create Embed"</strong>. You can then resize the block to fit your layout perfectly.
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WidgetCenter;
