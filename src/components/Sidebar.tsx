import { LayerControls } from './LayerControls';
import { InfoPanel } from './InfoPanel';
import { SearchBar } from './SearchBar';

interface Props {
  flyTo: (lat: number, lng: number, altitude?: number) => void;
  onReset: () => void;
}

export function Sidebar({ flyTo, onReset }: Props) {
  return (
    <aside className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h1 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', letterSpacing: '0.04em' }}>
          Earth Energy Grid
        </h1>
        <button className="btn" onClick={onReset} style={{ fontSize: '0.75rem' }}>
          Reset
        </button>
      </div>

      <SearchBar flyTo={flyTo} />

      <LayerControls />

      <InfoPanel />
    </aside>
  );
}
