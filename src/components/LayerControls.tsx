import { useLayerStore } from '../store/useLayerStore';
import type { LayerId } from '../types';

const LAYER_LABELS: Record<LayerId, string> = {
  leylines:         'Major Leylines',
  beckerHagensGrid: 'Becker-Hagens Grid',
  icosahedron:      'Icosahedron',
  dodecahedron:     'Dodecahedron',
  vortexPoints:     'Vortex Points',
};

const LAYER_ORDER: LayerId[] = [
  'leylines',
  'beckerHagensGrid',
  'vortexPoints',
  'icosahedron',
  'dodecahedron',
];

export function LayerControls() {
  const { layers, toggleDayNight, isNightTexture, setLayerVisible, setLayerOpacity, setLayerColor } =
    useLayerStore();

  return (
    <div className="layer-controls">
      <div className="section-heading">Layers</div>

      {LAYER_ORDER.map((id) => {
        const layer = layers[id];
        return (
          <div key={id} className="layer-row">
            <input
              type="checkbox"
              checked={layer.visible}
              onChange={(e) => setLayerVisible(id, e.target.checked)}
              aria-label={`Toggle ${LAYER_LABELS[id]}`}
            />
            <span className="layer-name">{LAYER_LABELS[id]}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={layer.opacity}
              onChange={(e) => setLayerOpacity(id, parseFloat(e.target.value))}
              aria-label={`${LAYER_LABELS[id]} opacity`}
              disabled={!layer.visible}
            />
            <input
              type="color"
              value={layer.color}
              onChange={(e) => setLayerColor(id, e.target.value)}
              aria-label={`${LAYER_LABELS[id]} color`}
              disabled={!layer.visible}
            />
          </div>
        );
      })}

      <div className="section-heading" style={{ marginTop: 16 }}>Globe</div>
      <button className="btn" onClick={toggleDayNight} style={{ width: '100%', marginTop: 6 }}>
        {isNightTexture ? '☀ Day View' : '🌙 Night View'}
      </button>
    </div>
  );
}
