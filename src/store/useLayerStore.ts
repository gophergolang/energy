import { create } from 'zustand';
import type { LayerId, LayerState } from '../types';

interface Selection {
  type: 'leyline' | 'vortex' | null;
  id: string | null;
}

interface StoreState {
  layers: Record<LayerId, LayerState>;
  selection: Selection;
  isNightTexture: boolean;
  setLayerVisible: (id: LayerId, v: boolean) => void;
  setLayerOpacity: (id: LayerId, o: number) => void;
  setLayerColor: (id: LayerId, c: string) => void;
  setSelection: (s: Selection) => void;
  toggleDayNight: () => void;
}

const DEFAULT_LAYERS: Record<LayerId, LayerState> = {
  leylines:         { visible: true,  opacity: 0.85, color: '#ff9800' },
  beckerHagensGrid: { visible: true,  opacity: 0.50, color: '#00e5ff' },
  icosahedron:      { visible: false, opacity: 0.40, color: '#b388ff' },
  dodecahedron:     { visible: false, opacity: 0.40, color: '#69f0ae' },
  vortexPoints:     { visible: true,  opacity: 1.0,  color: '#f50057' },
};

export const useLayerStore = create<StoreState>((set) => ({
  layers: DEFAULT_LAYERS,
  selection: { type: null, id: null },
  isNightTexture: false,

  setLayerVisible: (id, v) =>
    set((s) => ({ layers: { ...s.layers, [id]: { ...s.layers[id], visible: v } } })),

  setLayerOpacity: (id, o) =>
    set((s) => ({ layers: { ...s.layers, [id]: { ...s.layers[id], opacity: o } } })),

  setLayerColor: (id, c) =>
    set((s) => ({ layers: { ...s.layers, [id]: { ...s.layers[id], color: c } } })),

  setSelection: (selection) => set({ selection }),

  toggleDayNight: () => set((s) => ({ isNightTexture: !s.isNightTexture })),
}));
