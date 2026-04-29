import * as THREE from 'three';

// Globe internal scene radius in three-globe is 100 units
const GLOBE_RADIUS = 100;
const SCALE = 1.005;

function makeWireframe(geometry: THREE.BufferGeometry, color: string, opacity: number): THREE.LineSegments {
  const edges = new THREE.EdgesGeometry(geometry);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  return new THREE.LineSegments(edges, mat);
}

export function buildIcosahedronWireframe(color: string, opacity: number): THREE.LineSegments {
  const geo = new THREE.IcosahedronGeometry(GLOBE_RADIUS * SCALE);
  return makeWireframe(geo, color, opacity);
}

export function buildDodecahedronWireframe(color: string, opacity: number): THREE.LineSegments {
  const geo = new THREE.DodecahedronGeometry(GLOBE_RADIUS * SCALE);
  return makeWireframe(geo, color, opacity);
}
