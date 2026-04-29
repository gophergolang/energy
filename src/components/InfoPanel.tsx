import { useLayerStore } from '../store/useLayerStore';
import { LEYLINES } from '../data/leylines';
import { VORTEX_POINTS } from '../data/beckerHagensGrid';

export function InfoPanel() {
  const { selection, setSelection } = useLayerStore();

  if (!selection.type || !selection.id) return null;

  const leyline = selection.type === 'leyline'
    ? LEYLINES.find((l) => l.id === selection.id)
    : null;

  const vortex = selection.type === 'vortex'
    ? VORTEX_POINTS.find((v) => v.id === selection.id)
    : null;

  const item = leyline ?? vortex;
  if (!item) return null;

  return (
    <div className="info-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3>{item.name}</h3>
        <button
          className="btn"
          style={{ padding: '2px 8px', fontSize: '0.75rem', flexShrink: 0 }}
          onClick={() => setSelection({ type: null, id: null })}
          aria-label="Close"
        >
          ✕
        </button>
      </div>
      <p style={{ marginTop: 8 }}>{item.description}</p>
      {vortex && (
        <code>
          {vortex.lat.toFixed(4)}°{vortex.lat >= 0 ? 'N' : 'S'},{' '}
          {Math.abs(vortex.lng).toFixed(4)}°{vortex.lng >= 0 ? 'E' : 'W'}
        </code>
      )}
      {leyline && (
        <div className="leyline-swatch" style={{ background: leyline.color }} />
      )}
    </div>
  );
}
