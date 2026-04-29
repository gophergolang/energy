import { buildPath } from '../lib/geodesic';
import type { LeyLine } from '../types';

export const LEYLINES: LeyLine[] = [
  {
    id: 'st-michael',
    name: "St Michael's Leyline",
    color: '#ff9800',
    description:
      "Runs SW–NE across England, connecting St Michael's Mount (Cornwall) to Hopton-on-Sea (Norfolk), passing through Glastonbury Tor, Avebury, and Bury St Edmunds. Named for the chain of Archangel Michael dedications along its path.",
    points: buildPath([
      { lat: 50.12, lng: -5.54 },
      { lat: 50.84, lng: -4.54 },
      { lat: 51.21, lng: -3.48 },
      { lat: 51.19, lng: -1.83 },
      { lat: 51.85, lng:  0.07 },
      { lat: 52.61, lng:  1.55 },
    ]),
  },
  {
    id: 'apollo-athena',
    name: 'Apollo / Athena Axis',
    color: '#4fc3f7',
    description:
      'Trans-European alignment from Skellig Michael (Ireland) through Mont Saint-Michel, Chartres, Rome, Delphi, and Mount Carmel (Israel). Represents the interplay of solar (Apollo) and wisdom (Athena) energies.',
    points: buildPath([
      { lat: 51.77, lng: -10.54 },
      { lat: 48.64, lng:  -1.51 },
      { lat: 48.45, lng:   1.49 },
      { lat: 43.77, lng:   7.62 },
      { lat: 41.90, lng:  12.49 },
      { lat: 38.48, lng:  22.50 },
      { lat: 35.30, lng:  25.13 },
      { lat: 32.72, lng:  35.06 },
    ]),
  },
  {
    id: 'great-circle',
    name: 'Stonehenge–Giza Alignment',
    color: '#ce93d8',
    description:
      'Great-circle alignment connecting Stonehenge to the Great Pyramid of Giza, passing through the Dodecanese and Mediterranean. Hundreds of megalithic sites cluster within 1° of this path.',
    points: buildPath([
      { lat: 51.18, lng:  -1.83 },
      { lat: 47.65, lng:   7.10 },
      { lat: 44.30, lng:  14.45 },
      { lat: 41.02, lng:  22.50 },
      { lat: 35.54, lng:  28.12 },
      { lat: 31.72, lng:  31.18 },
    ]),
  },
  {
    id: 'equatorial-belt',
    name: 'Equatorial Energy Belt',
    color: '#a5d6a7',
    description:
      'The equatorial ring of the UVG grid, encircling the globe through Cotopaxi (Ecuador), the Gulf of Guinea null-point (0°,0°), East African Rift nodes, Sumatran volcanic belts, and back across the Pacific.',
    points: buildPath([
      { lat:  0.00, lng: -78.50 },
      { lat:  0.00, lng:   0.00 },
      { lat:  0.00, lng:  32.59 },
      { lat:  0.00, lng:  73.50 },
      { lat:  0.00, lng: 104.00 },
      { lat:  0.00, lng: 130.00 },
      { lat:  0.00, lng: 170.00 },
      { lat:  0.00, lng:-170.00 },
      { lat:  0.00, lng:-120.00 },
      { lat:  0.00, lng: -78.50 },
    ]),
  },
];
