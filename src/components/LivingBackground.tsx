import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile, usePrefersReducedMotion, useTabVisible } from '../lib/hooks';

type Theme = 'dark' | 'light';

interface LatticeNode {
  base: THREE.Vector3;
  pos: THREE.Vector3;
  phase: number;
  speed: number;
  isHub: boolean;
}

interface PacketState {
  edgeIndex: number;
  t: number;
  speed: number;
  dir: 1 | -1;
}

interface ExclusionBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

const TRAIL_SEGMENTS = 8;
const TRAIL_SPAN = 0.28;

/* Sparse evenly spaced lattice with tiny nodes, faint lines, and a few slow
   small packets with short fading trails (head = accent, tail = exact bg). */
const LatticeScene: React.FC<{
  theme: Theme;
  isMobile: boolean;
  active: boolean;
}> = ({ theme, isMobile, active }) => {
  const nodeMeshRef = useRef<THREE.InstancedMesh>(null);
  const packetMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const headPos = useMemo(() => new THREE.Vector3(), []);
  const segStart = useMemo(() => new THREE.Vector3(), []);
  const segEnd = useMemo(() => new THREE.Vector3(), []);
  const bgColor = useMemo(() => new THREE.Color(), []);
  const accentColor = useMemo(() => new THREE.Color(), []);
  const c0 = useMemo(() => new THREE.Color(), []);
  const c1 = useMemo(() => new THREE.Color(), []);

  bgColor.set(theme === 'dark' ? '#0f1012' : '#f8f8f7');
  accentColor.set(theme === 'dark' ? '#d99a4e' : '#9a5b13');

  const { nodes, edges, edgeAttr, edgeGeometry } = useMemo(() => {
    let seed = 4207;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const cols = isMobile ? 6 : 10;
    const rows = isMobile ? 6 : 7;
    const spanX = isMobile ? 8.2 : 16.4;
    const spanY = isMobile ? 9.2 : 8.6;
    const stepX = spanX / (cols - 1);
    const stepY = spanY / (rows - 1);

    const n: LatticeNode[] = [];
    const idxAt = (c: number, r: number) => r * cols + c;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const jx = (rand() - 0.5) * stepX * 0.3;
        const jy = (rand() - 0.5) * stepY * 0.3;
        const base = new THREE.Vector3(
          -spanX / 2 + c * stepX + jx,
          -spanY / 2 + r * stepY + jy,
          (rand() - 0.5) * 0.35
        );
        n.push({
          base,
          pos: base.clone(),
          phase: rand() * Math.PI * 2,
          speed: 0.14 + rand() * 0.08,
          isHub: (r + c) % 4 === 0,
        });
      }
    }

    const e: Array<[number, number]> = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cur = idxAt(c, r);
        if (c + 1 < cols && rand() > 0.1) e.push([cur, idxAt(c + 1, r)]);
        if (r + 1 < rows && rand() > 0.14) e.push([cur, idxAt(c, r + 1)]);
        if (c + 1 < cols && r + 1 < rows && rand() > 0.7) {
          e.push([cur, idxAt(c + 1, r + 1)]);
        }
      }
    }

    const buf = new Float32Array(e.length * 6);
    const attr = new THREE.BufferAttribute(buf, 3);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', attr);
    return { nodes: n, edges: e, edgeAttr: attr, edgeGeometry: geom };
  }, [isMobile]);

  const packetCount = Math.min(isMobile ? 4 : 9, edges.length);

  const { trailPosAttr, trailColAttr, trailGeometry } = useMemo(() => {
    const verts = packetCount * TRAIL_SEGMENTS * 2;
    const posBuf = new Float32Array(verts * 3);
    const colBuf = new Float32Array(verts * 3);
    const pAttr = new THREE.BufferAttribute(posBuf, 3);
    const cAttr = new THREE.BufferAttribute(colBuf, 3);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', pAttr);
    geom.setAttribute('color', cAttr);
    return { trailPosAttr: pAttr, trailColAttr: cAttr, trailGeometry: geom };
  }, [packetCount]);

  useEffect(() => {
    return () => {
      edgeGeometry.dispose();
      trailGeometry.dispose();
    };
  }, [edgeGeometry, trailGeometry]);

  const packets = useMemo<PacketState[]>(() => {
    const stride = Math.max(1, Math.floor(edges.length / Math.max(1, packetCount)));
    return Array.from({ length: packetCount }, (_, i) => ({
      edgeIndex: (i * stride + 3) % Math.max(1, edges.length),
      t: (i * 0.17 + 0.14) % 1,
      speed: 0.085 + (i % 3) * 0.02,
      dir: i % 2 === 0 ? 1 : -1,
    }));
  }, [packetCount, edges.length]);

  useFrame((state, delta) => {
    if (!active) return;
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    if (nodeMeshRef.current) {
      for (let i = 0; i < nodes.length; i++) {
        const nd = nodes[i];
        nd.pos.set(
          nd.base.x + Math.sin(elapsed * nd.speed + nd.phase) * 0.04,
          nd.base.y + Math.cos(elapsed * nd.speed * 0.85 + nd.phase) * 0.04,
          nd.base.z
        );
        dummy.position.copy(nd.pos);
        dummy.scale.setScalar(nd.isHub ? 0.034 : 0.022);
        dummy.updateMatrix();
        nodeMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodeMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    const eArr = edgeAttr.array as Float32Array;
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i];
      eArr[i * 6] = nodes[a].pos.x;
      eArr[i * 6 + 1] = nodes[a].pos.y;
      eArr[i * 6 + 2] = nodes[a].pos.z;
      eArr[i * 6 + 3] = nodes[b].pos.x;
      eArr[i * 6 + 4] = nodes[b].pos.y;
      eArr[i * 6 + 5] = nodes[b].pos.z;
    }
    edgeAttr.needsUpdate = true;

    if (packetMeshRef.current && edges.length > 0) {
      const pArr = trailPosAttr.array as Float32Array;
      const cArr = trailColAttr.array as Float32Array;
      let cursor = 0;

      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        p.t += dt * p.speed * p.dir;
        if (p.t > 1) {
          p.t = 0;
          p.edgeIndex = (p.edgeIndex + 5) % edges.length;
        } else if (p.t < 0) {
          p.t = 1;
          p.edgeIndex = (p.edgeIndex + 7) % edges.length;
        }
        const [a, b] = edges[p.edgeIndex];
        headPos.lerpVectors(nodes[a].pos, nodes[b].pos, p.t);

        const pulse = Math.sin(p.t * Math.PI);
        // Smaller crisp packet head dot
        dummy.position.copy(headPos);
        dummy.scale.setScalar(0.011 + pulse * 0.018);
        dummy.updateMatrix();
        packetMeshRef.current.setMatrixAt(i, dummy.matrix);

        // Short fading trail right behind the packet
        for (let s = 0; s < TRAIL_SEGMENTS; s++) {
          const f0 = s / TRAIL_SEGMENTS;
          const f1 = (s + 1) / TRAIL_SEGMENTS;
          const t0 = Math.max(0, Math.min(1, p.t - p.dir * TRAIL_SPAN * f0));
          const t1 = Math.max(0, Math.min(1, p.t - p.dir * TRAIL_SPAN * f1));

          segStart.lerpVectors(nodes[a].pos, nodes[b].pos, t0);
          segEnd.lerpVectors(nodes[a].pos, nodes[b].pos, t1);

          pArr[cursor * 3] = segStart.x;
          pArr[cursor * 3 + 1] = segStart.y;
          pArr[cursor * 3 + 2] = segStart.z;
          pArr[(cursor + 1) * 3] = segEnd.x;
          pArr[(cursor + 1) * 3 + 1] = segEnd.y;
          pArr[(cursor + 1) * 3 + 2] = segEnd.z;

          const a0 = Math.pow(1 - f0, 1.55) * pulse * 0.92;
          const a1 = Math.pow(1 - f1, 1.55) * pulse * 0.92;
          c0.copy(bgColor).lerp(accentColor, a0);
          c1.copy(bgColor).lerp(accentColor, a1);

          cArr[cursor * 3] = c0.r;
          cArr[cursor * 3 + 1] = c0.g;
          cArr[cursor * 3 + 2] = c0.b;
          cArr[(cursor + 1) * 3] = c1.r;
          cArr[(cursor + 1) * 3 + 1] = c1.g;
          cArr[(cursor + 1) * 3 + 2] = c1.b;
          cursor += 2;
        }
      }
      packetMeshRef.current.instanceMatrix.needsUpdate = true;
      trailPosAttr.needsUpdate = true;
      trailColAttr.needsUpdate = true;
    }
  });

  const lineColor = theme === 'dark' ? '#cbd5e1' : '#475569';
  const lineOpacity = theme === 'dark' ? 0.16 : 0.19;
  const nodeColor = theme === 'dark' ? '#cbd5e1' : '#475569';
  const nodeOpacity = theme === 'dark' ? 0.44 : 0.38;
  const packetHex = theme === 'dark' ? '#d99a4e' : '#9a5b13';

  return (
    <group>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color={lineColor} transparent opacity={lineOpacity} depthWrite={false} />
      </lineSegments>

      <lineSegments key={`trails-${packetCount}`} geometry={trailGeometry}>
        <lineBasicMaterial vertexColors transparent opacity={0.96} depthWrite={false} />
      </lineSegments>

      <instancedMesh key={`nodes-${nodes.length}`} ref={nodeMeshRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color={nodeColor} transparent opacity={nodeOpacity} depthWrite={false} />
      </instancedMesh>

      {packetCount > 0 && (
        <instancedMesh key={`packets-${packetCount}`} ref={packetMeshRef} args={[undefined, undefined, packetCount]}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color={packetHex} transparent opacity={0.94} depthWrite={false} />
        </instancedMesh>
      )}
    </group>
  );
};

/* Static SVG equivalent for prefers-reduced-motion or unavailable WebGL */
const StaticLatticeSvg: React.FC<{ theme: Theme }> = ({ theme }) => {
  const lineColor = theme === 'dark' ? 'rgba(203, 213, 225, 0.16)' : 'rgba(71, 85, 105, 0.19)';
  const nodeColor = theme === 'dark' ? 'rgba(203, 213, 225, 0.44)' : 'rgba(71, 85, 105, 0.38)';
  const accentColor = theme === 'dark' ? '#d99a4e' : '#9a5b13';

  const cols = 8;
  const rows = 6;
  const pts: Array<[number, number]> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jitterX = ((r * 7 + c * 13) % 5) * 6 - 12;
      const jitterY = ((r * 11 + c * 5) % 5) * 6 - 12;
      pts.push([68 + c * 186 + jitterX, 72 + r * 150 + jitterY]);
    }
  }
  const links: Array<[number, number]> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cur = r * cols + c;
      if (c + 1 < cols && (r + c) % 5 !== 2) links.push([cur, r * cols + c + 1]);
      if (r + 1 < rows && (r * 2 + c) % 6 !== 3) links.push([cur, (r + 1) * cols + c]);
      if (c + 1 < cols && r + 1 < rows && (r + c) % 4 === 0) {
        links.push([cur, (r + 1) * cols + c + 1]);
      }
    }
  }

  return (
    <svg
      data-network-static="true"
      className="h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="static-trail-h" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {links.map(([a, b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={lineColor} strokeWidth="1" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 2.6 : 1.9} fill={nodeColor} />
      ))}
      <line x1={pts[6][0] - 46} y1={pts[6][1]} x2={pts[6][0]} y2={pts[6][1]} stroke="url(#static-trail-h)" strokeWidth="1.3" />
      <circle cx={pts[6][0]} cy={pts[6][1]} r={2.2} fill={accentColor} opacity={0.92} />
      <line x1={pts[45][0] - 42} y1={pts[45][1]} x2={pts[45][0]} y2={pts[45][1]} stroke="url(#static-trail-h)" strokeWidth="1.3" />
      <circle cx={pts[45][0]} cy={pts[45][1]} r={2.2} fill={accentColor} opacity={0.92} />
    </svg>
  );
};

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface LivingBackgroundProps {
  theme: Theme;
}

/* Uses a true alpha SVG mask (`url(#hero-network-mask)`) — never painted color
   rectangles — so zero background tint shift can ever appear in any browser or
   theme, while guaranteeing network lines, nodes, and packets stay completely
   away from every hero text block and the stats column. */
export const LivingBackground: React.FC<LivingBackgroundProps> = ({ theme }) => {
  const prefersReduced = usePrefersReducedMotion();
  const isMobile = useIsMobile(768);
  const tabVisible = useTabVisible();
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const marginMaskRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [exclusions, setExclusions] = useState<{ vw: number; vh: number; boxes: ExclusionBox[] }>({
    vw: 1440,
    vh: 900,
    boxes: [],
  });

  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padX = isMobile ? 16 : 30;
      const padY = isMobile ? 12 : 24;
      const selectors = ['[data-hero-intro]', '[data-hero-stats]'];
      const boxes: ExclusionBox[] = [];
      selectors.forEach((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        boxes.push({
          x: r.left - padX,
          y: r.top - padY,
          w: r.width + padX * 2,
          h: r.height + padY * 2,
        });
      });
      setExclusions({ vw, vh, boxes });
    };

    const raf = window.requestAnimationFrame(measure);
    const timer = window.setTimeout(measure, 300);
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, [isMobile]);

  useEffect(() => {
    const heroEl = heroLayerRef.current;
    const marginEl = marginMaskRef.current;
    if (!heroEl) return;

    let rafId = 0;
    const apply = () => {
      rafId = 0;
      const vh = Math.max(1, window.innerHeight);
      const t = Math.max(0, Math.min(1, window.scrollY / (vh * 0.58)));
      const heroOpacity = 1 - t;
      heroEl.style.opacity = String(heroOpacity * (isMobile ? 0.55 : 0.96));
      if (marginEl) {
        marginEl.style.opacity = String(isMobile ? 0.08 * t : 0.22 * t);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isMobile]);

  // Margin-only mask below the hero so text column stays completely clean
  const marginMaskStyle: React.CSSProperties = {
    WebkitMaskImage:
      'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 7%, transparent 15%, transparent 85%, rgba(0,0,0,0.45) 93%, rgba(0,0,0,0.9) 100%)',
    maskImage:
      'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 7%, transparent 15%, transparent 85%, rgba(0,0,0,0.45) 93%, rgba(0,0,0,0.9) 100%)',
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Zero-size SVG alpha mask definition (true transparency cutout, zero tint shift) */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="hero-mask-soft" colorInterpolationFilters="sRGB" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <mask
            id="hero-network-mask"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={exclusions.vw}
            height={exclusions.vh}
          >
            <rect x="0" y="0" width={exclusions.vw} height={exclusions.vh} fill="#ffffff" />
            {exclusions.boxes.map((b, i) => (
              <rect
                key={i}
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx={16}
                fill="#000000"
                filter="url(#hero-mask-soft)"
              />
            ))}
          </mask>
        </defs>
      </svg>

      {/* Primary sparse lattice with fading-trail packets */}
      <div
        ref={heroLayerRef}
        className="absolute inset-0 will-change-[opacity]"
        style={{
          opacity: isMobile ? 0.55 : 0.96,
          mask: 'url(#hero-network-mask)',
          WebkitMask: 'url(#hero-network-mask)',
        }}
      >
        {!prefersReduced && webglReady ? (
          <CanvasErrorBoundary fallback={<StaticLatticeSvg theme={theme} />}>
            <Canvas
              dpr={isMobile ? [1, 1.25] : [1, 1.5]}
              camera={{ position: [0, 0, isMobile ? 10 : 8.6], fov: 46, near: 0.1, far: 30 }}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'default',
              }}
              frameloop={tabVisible ? 'always' : 'demand'}
              onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  setWebglReady(false);
                });
              }}
            >
              <LatticeScene
                key={`${isMobile ? 'm' : 'd'}-${theme}`}
                theme={theme}
                isMobile={isMobile}
                active={tabVisible}
              />
            </Canvas>
          </CanvasErrorBoundary>
        ) : (
          <StaticLatticeSvg theme={theme} />
        )}
      </div>

      {/* Barely noticeable margin-only lattice echo below the hero */}
      {!prefersReduced && webglReady && (
        <div
          ref={marginMaskRef}
          className="absolute inset-0 will-change-[opacity]"
          style={{
            ...marginMaskStyle,
            opacity: 0,
          }}
        >
          <svg className="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g stroke={theme === 'dark' ? 'rgba(203,213,225,0.45)' : 'rgba(71,85,105,0.45)'} strokeWidth="1">
              <line x1="24" y1="120" x2="112" y2="210" />
              <line x1="112" y1="210" x2="54" y2="390" />
              <line x1="54" y1="390" x2="132" y2="540" />
              <line x1="132" y1="540" x2="36" y2="720" />
              <line x1="24" y1="120" x2="54" y2="390" />
              <line x1="1416" y1="150" x2="1328" y2="260" />
              <line x1="1328" y1="260" x2="1392" y2="430" />
              <line x1="1392" y1="430" x2="1310" y2="590" />
              <line x1="1310" y1="590" x2="1404" y2="740" />
              <line x1="1416" y1="150" x2="1392" y2="430" />
            </g>
            <g fill={theme === 'dark' ? 'rgba(203,213,225,0.75)' : 'rgba(71,85,105,0.75)'}>
              <circle cx="24" cy="120" r="2.2" />
              <circle cx="112" cy="210" r="2.2" />
              <circle cx="54" cy="390" r="2.2" />
              <circle cx="132" cy="540" r="2.2" />
              <circle cx="36" cy="720" r="2.2" />
              <circle cx="1416" cy="150" r="2.2" />
              <circle cx="1328" cy="260" r="2.2" />
              <circle cx="1392" cy="430" r="2.2" />
              <circle cx="1310" cy="590" r="2.2" />
              <circle cx="1404" cy="740" r="2.2" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
};

export default LivingBackground;
