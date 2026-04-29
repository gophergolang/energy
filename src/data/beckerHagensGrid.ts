import type { VortexPoint, GridEdge } from '../types';

export const VORTEX_POINTS: VortexPoint[] = [
  { id:  '1', name: 'North Pole',               lat:  90.00, lng:    0.00, significance: 'primary',   description: 'Geographic North Pole; apex of the northern UVG grid.' },
  { id:  '2', name: 'Hudson Bay',               lat:  62.00, lng:  -83.00, significance: 'primary',   description: 'Northern Canadian node; associated with geomagnetic anomalies.' },
  { id:  '3', name: 'Northern Europe',          lat:  62.00, lng:    9.00, significance: 'primary',   description: 'Northern European node near Oslo, Norway.' },
  { id:  '4', name: 'Ob River, Siberia',        lat:  62.00, lng:   90.00, significance: 'primary',   description: 'Siberian node at the Ob River mouth.' },
  { id:  '5', name: 'Altai, Central Asia',      lat:  62.00, lng:  171.00, significance: 'primary',   description: 'Central Asian mountain node near the Altai range.' },
  { id:  '6', name: 'Aleutian Islands',         lat:  62.00, lng: -168.00, significance: 'primary',   description: 'Pacific volcanic arc; Aleutian seismic zone.' },
  { id:  '7', name: 'Bermuda Triangle',         lat:  25.00, lng:  -71.00, significance: 'primary',   description: 'Famous anomalous zone in the North Atlantic.' },
  { id:  '8', name: 'Algeria Megalith Zone',    lat:  25.00, lng:    3.00, significance: 'primary',   description: 'North African megalithic concentrations.' },
  { id:  '9', name: 'Indus Valley',             lat:  25.00, lng:   71.00, significance: 'primary',   description: 'Ancient Indus Valley civilization heartland.' },
  { id: '10', name: 'Wharton Basin',            lat:  25.00, lng:  145.00, significance: 'primary',   description: 'Deep-ocean basin; site of multiple large earthquakes.' },
  { id: '11', name: 'Hawaii / Easter Island',   lat:  25.00, lng: -145.00, significance: 'primary',   description: 'Mid-Pacific vortex node.' },
  { id: '12', name: 'Gabon / Oklo',             lat: -25.00, lng:   18.00, significance: 'primary',   description: 'Central African node; natural nuclear reactor site at Oklo.' },
  { id: '13', name: 'Sri Lanka',                lat: -25.00, lng:   84.00, significance: 'primary',   description: 'Southern Indian subcontinent node.' },
  { id: '14', name: 'Coral Sea',                lat: -25.00, lng:  155.00, significance: 'primary',   description: 'Pacific node north of New Zealand.' },
  { id: '15', name: 'South Pacific',            lat: -25.00, lng: -130.00, significance: 'primary',   description: 'South Pacific node.' },
  { id: '16', name: 'Amazon Basin',             lat: -25.00, lng:  -58.00, significance: 'primary',   description: 'Amazonian geological and ecological node.' },
  { id: '17', name: 'Giza / Cairo',             lat:  31.72, lng:   31.18, significance: 'primary',   description: 'Great Pyramid of Giza; considered the central node of the Old World grid.' },
  { id: '18', name: 'Stonehenge / Avebury',     lat:  51.18, lng:   -1.83, significance: 'secondary', description: 'Major Neolithic megalithic complex on the St Michael leyline axis.' },
  { id: '19', name: 'Delphi, Greece',           lat:  38.48, lng:   22.50, significance: 'secondary', description: 'Ancient Greek oracle site on the Apollo/Athena axis.' },
  { id: '20', name: 'Ur / Mesopotamia',         lat:  31.00, lng:   46.10, significance: 'secondary', description: 'Ancient Sumerian city-state; Tigris-Euphrates civilization.' },
  { id: '21', name: 'Mohenjo-daro',             lat:  27.33, lng:   68.14, significance: 'secondary', description: 'Ancient Indus Valley city.' },
  { id: '22', name: 'Xian, China',              lat:  34.27, lng:  108.93, significance: 'secondary', description: 'Ancient Chinese capital; pyramidal mausoleum region.' },
  { id: '23', name: 'Nan Madol, Micronesia',    lat:   6.85, lng:  158.33, significance: 'secondary', description: 'Enigmatic megalithic sea city in Micronesia.' },
  { id: '24', name: 'Mauna Kea, Hawaii',        lat:  19.82, lng: -155.47, significance: 'secondary', description: "Hawaii's highest peak; tallest mountain measured from sea floor." },
  { id: '25', name: 'Teotihuacan, Mexico',      lat:  19.68, lng:  -98.84, significance: 'secondary', description: 'Ancient Mesoamerican pyramid city near Mexico City.' },
  { id: '26', name: 'Tassili, Algeria',         lat:  24.00, lng:    8.00, significance: 'secondary', description: 'Saharan rock art site; prehistoric astronomical use.' },
  { id: '27', name: 'Mt Kailas, Tibet',         lat:  31.07, lng:   81.31, significance: 'secondary', description: 'Sacred Tibetan mountain; considered navel of the world in Hindu tradition.' },
  { id: '28', name: 'Angkor Wat, Cambodia',     lat:  13.41, lng:  103.87, significance: 'secondary', description: 'Khmer temple complex aligned to celestial geometry.' },
  { id: '29', name: 'Mt Fuji, Japan',           lat:  35.36, lng:  138.73, significance: 'secondary', description: "Japan's sacred peak; major Shinto site." },
  { id: '30', name: 'New Caledonia',            lat: -21.50, lng:  165.50, significance: 'secondary', description: 'South Pacific island node.' },
  { id: '31', name: 'Easter Island',            lat: -27.10, lng: -109.37, significance: 'primary',   description: 'Easter Island / Rapa Nui; Moai statues; isolated Pacific node.' },
  { id: '32', name: 'Tiahuanaco, Bolivia',      lat: -16.55, lng:  -68.68, significance: 'secondary', description: 'Pre-Incan megalithic complex at 3,800 m near Lake Titicaca.' },
  { id: '33', name: 'Lake Titicaca',            lat: -15.84, lng:  -69.33, significance: 'secondary', description: 'Sacred Andean lake; birthplace of Inca civilization.' },
  { id: '34', name: 'Great Zimbabwe',           lat: -20.27, lng:   30.93, significance: 'secondary', description: 'Great Zimbabwe ancient stone enclosure.' },
  { id: '35', name: 'Kilimanjaro',              lat:  -3.07, lng:   37.35, significance: 'secondary', description: "Africa's highest peak; ancient crater lake tradition." },
  { id: '36', name: "Adam's Peak, Sri Lanka",   lat:   6.81, lng:   80.50, significance: 'secondary', description: "Sri Lanka's sacred peak; four-religion pilgrimage site." },
  { id: '37', name: 'Komodo, Indonesia',        lat:  -8.56, lng:  119.48, significance: 'secondary', description: 'Eastern Indonesian volcanic arc node.' },
  { id: '38', name: 'Samoa',                    lat: -14.28, lng: -170.70, significance: 'secondary', description: 'Polynesian node in the Samoan archipelago.' },
  { id: '39', name: 'Marquesas Islands',        lat:  -9.00, lng: -140.00, significance: 'secondary', description: 'Polynesian node; high volcanic island group.' },
  { id: '40', name: 'Galapagos Islands',        lat:  -0.78, lng:  -91.00, significance: 'secondary', description: 'Pacific volcanic archipelago; tectonic triple junction.' },
  { id: '41', name: 'Gulf of Guinea (0°,0°)',   lat:   0.00, lng:    0.00, significance: 'secondary', description: "Null Island; equatorial-prime-meridian convergence point." },
  { id: '42', name: 'Ethiopian Rift Valley',    lat:   8.99, lng:   38.75, significance: 'secondary', description: 'East African Rift; major cradle of human origins.' },
  { id: '43', name: 'Lake Baikal, Siberia',     lat:  53.50, lng:  108.17, significance: 'secondary', description: "World's deepest lake; major geologic rift." },
  { id: '44', name: 'Mt Shasta, California',   lat:  41.41, lng: -122.19, significance: 'secondary', description: 'Mt Shasta, California; major esoteric tradition site.' },
  { id: '45', name: 'Gulf of Mexico',           lat:  26.00, lng:  -90.00, significance: 'secondary', description: 'Gulf of Mexico magnetic anomaly node.' },
  { id: '46', name: 'Southern New Zealand',     lat: -45.00, lng:  168.00, significance: 'secondary', description: 'Southern Pacific node near New Zealand Fjordland.' },
  { id: '47', name: 'South Atlantic Ridge',     lat: -40.00, lng:  -15.00, significance: 'secondary', description: 'South Atlantic mid-ocean ridge node.' },
  { id: '48', name: 'Buenos Aires',             lat: -34.60, lng:  -58.38, significance: 'secondary', description: 'Río de la Plata node, southern South America.' },
  { id: '49', name: 'Valdivia, Chile',          lat: -39.81, lng:  -73.24, significance: 'secondary', description: 'Chilean subduction zone; epicentre of the 1960 Mw 9.5 earthquake.' },
  { id: '50', name: 'South Africa',             lat: -29.00, lng:   26.00, significance: 'secondary', description: 'Southern African node; ancient gold mining civilization.' },
  { id: '51', name: 'SE Indian Ocean',          lat: -40.00, lng:   90.00, significance: 'secondary', description: 'South Indian Ocean node.' },
  { id: '52', name: 'South Pacific Gyre',       lat: -40.00, lng: -140.00, significance: 'secondary', description: 'South Pacific subtropical gyre centre.' },
  { id: '53', name: 'Patagonia / Drake Passage',lat: -62.00, lng:  -61.00, significance: 'primary',   description: 'Southern tip of South America / Drake Passage node.' },
  { id: '54', name: 'S. Atlantic Ridge',        lat: -62.00, lng:   18.00, significance: 'primary',   description: 'Southern Atlantic mid-ocean ridge node.' },
  { id: '55', name: 'S. Indian Ocean',          lat: -62.00, lng:   90.00, significance: 'primary',   description: 'Southern Indian Ocean node.' },
  { id: '56', name: 'Macquarie Ridge',          lat: -62.00, lng:  171.00, significance: 'primary',   description: 'Macquarie seismic ridge, SW Pacific.' },
  { id: '57', name: 'S. Pacific Node',          lat: -62.00, lng: -168.00, significance: 'primary',   description: 'Southern Pacific node.' },
  { id: '58', name: 'Weddell Sea',              lat: -78.00, lng:  -30.00, significance: 'secondary', description: 'Antarctic Weddell Sea; deep water formation zone.' },
  { id: '59', name: 'E. Antarctica',            lat: -78.00, lng:   30.00, significance: 'secondary', description: 'East Antarctic Ice Sheet node.' },
  { id: '60', name: 'Wilkes Land',              lat: -78.00, lng:  108.00, significance: 'secondary', description: 'Wilkes Land, Antarctica; major subglacial crater hypothesis.' },
  { id: '61', name: 'Ross Ice Shelf',           lat: -78.00, lng: -150.00, significance: 'secondary', description: 'Ross Sea / Ice Shelf, Antarctica.' },
  { id: '62', name: 'South Pole',               lat: -90.00, lng:    0.00, significance: 'primary',   description: 'Geographic South Pole; apex of the southern UVG grid.' },
];

function toXYZ(lat: number, lng: number): [number, number, number] {
  const phi = (lat * Math.PI) / 180;
  const lam = (lng * Math.PI) / 180;
  return [Math.cos(phi) * Math.cos(lam), Math.cos(phi) * Math.sin(lam), Math.sin(phi)];
}

function angularDist(a: [number, number, number], b: [number, number, number]): number {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  return Math.acos(Math.min(1, Math.max(-1, dot)));
}

export function buildGridEdges(): GridEdge[] {
  const coords = VORTEX_POINTS.map((p) => toXYZ(p.lat, p.lng));
  const K = 5;
  const edgeSet = new Set<string>();
  const edges: GridEdge[] = [];

  for (let i = 0; i < VORTEX_POINTS.length; i++) {
    const distances = VORTEX_POINTS
      .map((_, j) => ({ j, dist: j === i ? Infinity : angularDist(coords[i], coords[j]) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, K);

    for (const { j } of distances) {
      const key = `${Math.min(i, j)}-${Math.max(i, j)}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push({
          startLat: VORTEX_POINTS[i].lat, startLng: VORTEX_POINTS[i].lng,
          endLat:   VORTEX_POINTS[j].lat, endLng:   VORTEX_POINTS[j].lng,
        });
      }
    }
  }

  return edges;
}
