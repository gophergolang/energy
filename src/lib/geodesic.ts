import type { LatLng } from '../types';

export function sampleGreatCircle(p1: LatLng, p2: LatLng, n: number): LatLng[] {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;

  const lat1 = toRad(p1.lat), lon1 = toRad(p1.lng);
  const lat2 = toRad(p2.lat), lon2 = toRad(p2.lng);

  const d = 2 * Math.asin(Math.sqrt(
    Math.sin((lat2 - lat1) / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2
  ));

  const result: LatLng[] = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n;
    if (d < 1e-10) { result.push({ lat: p1.lat, lng: p1.lng }); continue; }
    const A = Math.sin((1 - f) * d) / Math.sin(d);
    const B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(lat1) * Math.cos(lon1) + B * Math.cos(lat2) * Math.cos(lon2);
    const y = A * Math.cos(lat1) * Math.sin(lon1) + B * Math.cos(lat2) * Math.sin(lon2);
    const z = A * Math.sin(lat1) + B * Math.sin(lat2);
    result.push({
      lat: toDeg(Math.atan2(z, Math.sqrt(x * x + y * y))),
      lng: toDeg(Math.atan2(y, x)),
    });
  }
  return result;
}

export function buildPath(anchors: LatLng[], samplesPerSegment = 60): LatLng[] {
  const pts: LatLng[] = [];
  for (let i = 0; i < anchors.length - 1; i++) {
    pts.push(...sampleGreatCircle(anchors[i], anchors[i + 1], samplesPerSegment));
  }
  return pts;
}
