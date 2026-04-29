import { forwardRef, useCallback, useEffect, useMemo, useRef } from 'react';
import Globe from 'react-globe.gl';
import type { GlobeMethods } from 'react-globe.gl';
import * as THREE from 'three';
import { useLayerStore } from '../store/useLayerStore';
import { LEYLINES } from '../data/leylines';
import { VORTEX_POINTS, buildGridEdges } from '../data/beckerHagensGrid';
import { buildIcosahedronWireframe, buildDodecahedronWireframe } from '../lib/platonicSolids';
import { TEXTURES } from '../data/textures';
import type { LeyLine, VortexPoint } from '../types';

export interface GlobeViewHandle {
  flyTo: (lat: number, lng: number, altitude?: number) => void;
}

function hexToRgba(hex: string, opacity: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${opacity})`;
}

const GlobeView = forwardRef<GlobeViewHandle>((_props, ref) => {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const icoRef = useRef<THREE.LineSegments | null>(null);
  const dodRef = useRef<THREE.LineSegments | null>(null);

  const { layers, isNightTexture, setSelection } = useLayerStore();

  const gridEdges = useMemo(() => buildGridEdges(), []);

  // Expose flyTo to parent via ref
  const setRef = useCallback((el: GlobeMethods | undefined) => {
    globeRef.current = el;
    if (ref) {
      if (typeof ref === 'function') {
        ref({
          flyTo: (lat, lng, altitude = 2) =>
            el?.pointOfView({ lat, lng, altitude }, 1200),
        });
      } else {
        ref.current = {
          flyTo: (lat, lng, altitude = 2) =>
            el?.pointOfView({ lat, lng, altitude }, 1200),
        };
      }
    }
  }, [ref]);

  const handleGlobeReady = useCallback(() => {
    const scene = globeRef.current?.scene();
    if (!scene) return;

    icoRef.current = buildIcosahedronWireframe(
      layers.icosahedron.color,
      layers.icosahedron.opacity,
    );
    dodRef.current = buildDodecahedronWireframe(
      layers.dodecahedron.color,
      layers.dodecahedron.opacity,
    );
    icoRef.current.visible = layers.icosahedron.visible;
    dodRef.current.visible = layers.dodecahedron.visible;
    scene.add(icoRef.current);
    scene.add(dodRef.current);

    // Initial view
    globeRef.current?.pointOfView({ lat: 30, lng: 10, altitude: 2.5 }, 0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync icosahedron layer state to Three.js object
  useEffect(() => {
    if (!icoRef.current) return;
    icoRef.current.visible = layers.icosahedron.visible;
    const mat = icoRef.current.material as THREE.LineBasicMaterial;
    mat.color.set(layers.icosahedron.color);
    mat.opacity = layers.icosahedron.opacity;
  }, [layers.icosahedron]);

  // Sync dodecahedron layer state to Three.js object
  useEffect(() => {
    if (!dodRef.current) return;
    dodRef.current.visible = layers.dodecahedron.visible;
    const mat = dodRef.current.material as THREE.LineBasicMaterial;
    mat.color.set(layers.dodecahedron.color);
    mat.opacity = layers.dodecahedron.opacity;
  }, [layers.dodecahedron]);

  const handlePathClick = useCallback((path: object) => {
    const p = path as LeyLine;
    setSelection({ type: 'leyline', id: p.id });
  }, [setSelection]);

  const handleLabelClick = useCallback((label: object) => {
    const v = label as VortexPoint;
    setSelection({ type: 'vortex', id: v.id });
    globeRef.current?.pointOfView({ lat: v.lat, lng: v.lng, altitude: 1.8 }, 900);
  }, [setSelection]);

  const leylinesColor = useCallback(
    (path: object) => hexToRgba((path as LeyLine).color, layers.leylines.opacity),
    [layers.leylines.opacity],
  );

  const gridColor = useCallback(
    () => hexToRgba(layers.beckerHagensGrid.color, layers.beckerHagensGrid.opacity),
    [layers.beckerHagensGrid],
  );

  const ringColor = useCallback(
    () => [hexToRgba(layers.vortexPoints.color, layers.vortexPoints.opacity), 'transparent'] as [string, string],
    [layers.vortexPoints],
  );

  const labelColor = useCallback(
    () => hexToRgba('#ffffff', 0.85),
    [],
  );

  return (
    <Globe
      ref={setRef as unknown as React.RefObject<GlobeMethods>}
      globeImageUrl={isNightTexture ? TEXTURES.nightMap : TEXTURES.dayMap}
      bumpImageUrl={TEXTURES.bumpMap}
      showAtmosphere
      atmosphereColor="#1a6fdb"
      atmosphereAltitude={0.2}
      backgroundColor="#000008"
      onGlobeReady={handleGlobeReady}
      animateIn
      // Leylines
      pathsData={layers.leylines.visible ? LEYLINES : []}
      pathPoints="points"
      pathPointLat="lat"
      pathPointLng="lng"
      pathColor={leylinesColor}
      pathStroke={0.8}
      pathResolution={1}
      onPathClick={handlePathClick}
      // Becker-Hagens grid
      arcsData={layers.beckerHagensGrid.visible ? gridEdges : []}
      arcStartLat="startLat"
      arcStartLng="startLng"
      arcEndLat="endLat"
      arcEndLng="endLng"
      arcColor={gridColor}
      arcAltitude={0}
      arcAltitudeAutoScale={0}
      arcStroke={0.3}
      arcDashLength={1}
      arcDashGap={0}
      // Vortex pulsing rings
      ringsData={layers.vortexPoints.visible ? VORTEX_POINTS : []}
      ringLat="lat"
      ringLng="lng"
      ringColor={ringColor}
      ringMaxRadius={2.5}
      ringPropagationSpeed={1.5}
      ringRepeatPeriod={1400}
      // Vortex labels
      labelsData={layers.vortexPoints.visible ? VORTEX_POINTS : []}
      labelLat="lat"
      labelLng="lng"
      labelText="name"
      labelSize={0.45}
      labelColor={labelColor}
      labelAltitude={0.01}
      labelIncludeDot
      labelDotRadius={0.3}
      onLabelClick={handleLabelClick}
    />
  );
});

GlobeView.displayName = 'GlobeView';

export default GlobeView;
