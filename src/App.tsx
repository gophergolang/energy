import { useCallback, useRef } from 'react';
import GlobeView from './components/GlobeView';
import { Sidebar } from './components/Sidebar';
import type { GlobeViewHandle } from './components/GlobeView';

function App() {
  const globeRef = useRef<GlobeViewHandle>(null);

  const flyTo = useCallback((lat: number, lng: number, altitude?: number) => {
    globeRef.current?.flyTo(lat, lng, altitude);
  }, []);

  const handleReset = useCallback(() => {
    globeRef.current?.flyTo(30, 10, 2.5);
  }, []);

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden', background: '#000008' }}>
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <GlobeView ref={globeRef} />
      </div>
      <Sidebar flyTo={flyTo} onReset={handleReset} />
    </div>
  );
}

export default App;
