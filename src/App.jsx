import React, { useState, useEffect } from 'react';
import Desktop from './components/desktop/Desktop';
import { WindowProvider } from './components/windows/WindowManager.jsx';
import BootSequence from './components/system/BootSequence';
import ClockWidget from './components/widgets/ClockWidget';
import WeatherWidget from './components/widgets/WeatherWidget';
import CountdownWidget from './components/widgets/CountdownWidget';
import QuotesWidget from './components/widgets/QuotesWidget';
import LifeProgressWidget from './components/widgets/LifeProgressWidget';
import CyberWidget from './components/widgets/CyberWidget';
import ProjectPreviewWidget from './components/widgets/ProjectPreviewWidget';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 bg-red-900 text-white font-mono h-screen w-screen overflow-auto">
          <h1 className="text-xl font-bold mb-2">Something went wrong.</h1>
          <details className="whitespace-pre-wrap">
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo && this.state.errorInfo.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [booted, setBooted] = useState(false);
  const [embedMode, setEmbedMode] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const widget = params.get('widget');
    if (widget) {
      const options = {};
      params.forEach((value, key) => {
        if (key !== 'widget') {
          // Type conversion for common types
          if (value === 'true') options[key] = true;
          else if (value === 'false') options[key] = false;
          else if (!isNaN(value) && value.trim() !== '') options[key] = Number(value);
          else options[key] = value;
        }
      });
      setEmbedMode({ type: widget, options });
    }
  }, []);

  // Smooth Scrolling Initialization
  useEffect(() => {
    if (booted && !embedMode) {
      // Import Lenis dynamically to avoid SSR issues if any, though this is Vite
      import('lenis').then(({ default: Lenis }) => {
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          direction: 'vertical',
          gestureDirection: 'vertical',
          smoothHover: true,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 2,
          infinite: false,
        });

        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Store lenis on window for debugging/access if needed
        window.lenis = lenis;

        return () => {
          lenis.destroy();
        };
      });
    }
  }, [booted, embedMode]);


  if (embedMode) {
    const renderWidget = () => {
      switch(embedMode.type) {
        case 'clock': return <ClockWidget options={embedMode.options} />;
        case 'weather': return <WeatherWidget options={embedMode.options} />;
        case 'countdown': return <CountdownWidget options={embedMode.options} />;
        case 'quotes': return <QuotesWidget options={embedMode.options} />;
        case 'life': return <LifeProgressWidget options={embedMode.options} />;
        case 'cyber': return <CyberWidget options={embedMode.options} />;
        case 'project': return <ProjectPreviewWidget options={embedMode.options} />;
        default: return <div className="text-white">Widget not found</div>;
      }
    };

    return (
      <div className="h-screen w-screen bg-transparent flex items-center justify-center overflow-hidden">
        {renderWidget()}
      </div>
    );
  }

  return (
    <ErrorBoundary>
        {!booted ? (
            <BootSequence onComplete={() => setBooted(true)} />
        ) : (
            <WindowProvider>
                <div className="h-screen w-screen overflow-hidden bg-kali-bg text-kali-text">
                    <Desktop />
                </div>
            </WindowProvider>
        )}
    </ErrorBoundary>
  );
}

export default App;

