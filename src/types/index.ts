export interface LatLng {
  lat: number;
  lng: number;
}

export interface LeyLine {
  id: string;
  name: string;
  description: string;
  color: string;
  points: LatLng[];
}

export interface VortexPoint {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  significance: 'primary' | 'secondary';
}

export interface GridEdge {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
}

export type LayerId =
  | 'leylines'
  | 'beckerHagensGrid'
  | 'icosahedron'
  | 'dodecahedron'
  | 'vortexPoints';

export interface LayerState {
  visible: boolean;
  opacity: number;
  color: string;
}
