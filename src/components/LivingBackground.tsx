import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile, usePrefersReducedMotion, useTabVisible } from '../lib/hooks';
import { AMBIENT_FRAGMENTS } from '../data/portfolio';

interface NodeMotion {
  base: THREE.Vector3;
  pos: THREE.Vector3;
  phaseX: number;
  phaseY: number;
  phaseZ: number;
  speed: number;
  amp: number;
}

interface PacketState {
  edgeIndex: number;
  t: number;
  speed: number;
  dir: number;
}

/* Living dark-mode 3D node-and-link network:
   - Nodes drift smoothly in 3D space every frame
   - Edges breathe dynamically as connected nodes move
   - Subtle amber packets travel along the links
   - Gentle cursor parallax on desktop
   - Uses standard LineSegments + InstancedMesh spheres for identical
     rendering across Chrome, Brave, Firefox, Edge, and Safari. */
const NetworkScene: React.FC<{
  isMobile: boolean;
  active: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ isMobile, active, pointerRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const nodeMeshRef = useRef<THREE.InstancedMesh>(null);
  const packetMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempPos = useMemo(() => new THREE.Vector3(), []);

  const nodeCount = isMobile ? 28 : 52;
  const maxDist = isMobile ? 4.8 : 4.45;
  const packetCount = isMobile ? 8 : 18;

  const { nodes, edges, edgeAttr } = useMemo(() => {
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const spreadX = isMobile ? 5.6 : 9.4;
    const spreadY = isMobile ? 5.2 : 5.6;
    const spreadZ = 3.2;

    const n: NodeMotion[] = Array.from({ length: nodeCount }, () => {
      const base = new THREE.Vector3(
        (rand() - 0.5) * spreadX * 2,
        (rand() - 0.5) * spreadY * 2,
        (rand() - 0.5) * spreadZ * 2
      );
      return {
        base,
        pos: base.clone(),
        phaseX: rand() * Math.PI * 2,
        phaseY: rand() * Math.PI * 2,
        phaseZ: rand() * Math.PI * 2,
        speed: 0.22 + rand() * 0.24,
        amp: 0.22 + rand() * 0.34,
      };
    });

    const e: Array<[number, number]> = [];
    for (let i = 0; i < nodeCount; i++) {
      let c = 0;
      for (let j = i + 1; j < nodeCount; j++) {
        if (c >= 3) break;
        if (n[i].base.distanceTo(n[j].base) < maxDist) {
          e.push([i, j]);
          c++;
        }
      }
    }

    const buf = new Float32Array(e.length * 6);
    e.forEach(([a, b], i) => {
      buf[i * 6] = n[a].pos.x;
      buf[i * 6 + 1] = n[a].pos.y;
      buf[i * 6 + 2] = n[a].pos.z;
      buf[i * 6 + 3] = n[b].pos.x;
      buf[i * 6 + 4] = n[b].pos.y;
      buf[i * 6 + 5] = n[b].pos.z;
    });

    return {
      nodes: n,
      edges: e,
      edgeAttr: new THREE.BufferAttribute(buf, 3),
    };
  }, [nodeCount, maxDist, isMobile]);

  const edgeGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', edgeAttr);
    return geom;
  }, [edgeAttr]);

  useEffect(() => {
    return () => {
      edgeGeometry.dispose();
    };
  }, [edgeGeometry]);

  const packets = useMemo<PacketState[]>(() => {
    const count = Math.min(packetCount, edges.length);
    return Array.from({ length: count }, (_, idx) => ({
      edgeIndex: (idx * 7) % Math.max(1, edges.length),
      t: (idx * 0.17) % 1,
      speed: 0.14 + (idx % 5) * 0.035,
      dir: idx % 2 === 0 ? 1 : -1,
    }));
  }, [packetCount, edges.length]);

  useFrame((state, delta) => {
    if (!active || !groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const targetRotY = pointerRef.current.x * 0.11 + Math.sin(t * 0.07) * 0.05;
    const targetRotX = -pointerRef.current.y * 0.07 + Math.cos(t * 0.06) * 0.035;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, dt * 1.8);
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, dt * 1.8);

    if (nodeMeshRef.current) {
      const baseScale = isMobile ? 0.028 : 0.037;
      for (let i = 0; i < nodes.length; i++) {
        const nd = nodes[i];
        nd.pos.set(
          nd.base.x + Math.sin(t * nd.speed + nd.phaseX) * nd.amp,
          nd.base.y + Math.cos(t * nd.speed * 0.85 + nd.phaseY) * nd.amp,
          nd.base.z + Math.sin(t * nd.speed * 0.6 + nd.phaseZ) * (nd.amp * 0.5)
        );
        dummy.position.copy(nd.pos);
        dummy.scale.setScalar(baseScale + (i % 3) * 0.008);
        dummy.updateMatrix();
        nodeMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodeMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    const arr = edgeAttr.array as Float32Array;
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i];
      arr[i * 6] = nodes[a].pos.x;
      arr[i * 6 + 1] = nodes[a].pos.y;
      arr[i * 6 + 2] = nodes[a].pos.z;
      arr[i * 6 + 3] = nodes[b].pos.x;
      arr[i * 6 + 4] = nodes[b].pos.y;
      arr[i * 6 + 5] = nodes[b].pos.z;
    }
    edgeAttr.needsUpdate = true;

    if (packetMeshRef.current && edges.length > 0) {
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        p.t += dt * p.speed * p.dir;
        if (p.t > 1) {
          p.t = 0;
          p.edgeIndex = (p.edgeIndex + 3) % edges.length;
        } else if (p.t < 0) {
          p.t = 1;
          p.edgeIndex = (p.edgeIndex + 5) % edges.length;
        }
        const [a, b] = edges[p.edgeIndex];
        tempPos.lerpVectors(nodes[a].pos, nodes[b].pos, p.t);
        const pulse = Math.sin(p.t * Math.PI);
        dummy.position.copy(tempPos);
        dummy.scale.setScalar(0.018 + pulse * 0.028);
        dummy.updateMatrix();
        packetMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      packetMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#cf954b" transparent opacity={0.15} depthWrite={false} />
      </lineSegments>

      <instancedMesh key={`nodes-${nodes.length}`} ref={nodeMeshRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#e0a458" transparent opacity={0.58} depthWrite={false} />
      </instancedMesh>

      {packets.length > 0 && (
        <instancedMesh key={`packets-${packets.length}`} ref={packetMeshRef} args={[undefined, undefined, packets.length]}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#f8dca6" transparent opacity={0.90} depthWrite={false} />
        </instancedMesh>
      )}
    </group>
  );
};

/* Clean SVG fallback for reduced-motion or blocked WebGL */
const StaticSvgFallback: React.FC = () => {
  const pts = [
    [120, 160], [280, 110], [420, 260], [220, 390], [90, 520],
    [1280, 140], [1120, 290], [1340, 420], [1160, 580], [980, 180],
    [640, 120], [780, 620], [340, 660], [1040, 740],
  ];
  const links = [
    [0, 1], [1, 2], [0, 3], [3, 4], [2, 3], [5, 6], [6, 7], [6, 8],
    [5, 9], [9, 6], [10, 1], [10, 9], [11, 8], [12, 3], [13, 8],
  ];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {links.map(([a, b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="rgba(224,164,88,0.16)" strokeWidth="1" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.5 : 2.5} fill="rgba(224,164,88,0.44)" />
      ))}
    </svg>
  );
};

class CanvasErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const LivingBackground: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const isMobile = useIsMobile(768);
  const tabVisible = useTabVisible();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  const fragments = isMobile ? AMBIENT_FRAGMENTS.slice(0, 4) : AMBIENT_FRAGMENTS;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Deep warm ambient radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 55% at 18% 12%, rgba(224, 164, 88, 0.08), transparent 66%), radial-gradient(ellipse 55% 48% at 84% 80%, rgba(224, 164, 88, 0.045), transparent 65%)',
        }}
      />

      {/* Crisp subtle dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(224, 218, 206, 0.065) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Living 3D node-and-link network */}
      {!prefersReduced && webglReady ? (
        <CanvasErrorBoundary fallback={<StaticSvgFallback />}>
          <div className="absolute inset-0">
            <Canvas
              dpr={isMobile ? [1, 1.25] : [1, 1.5]}
              camera={{ position: [0, 0, isMobile ? 10.6 : 9.2], fov: 50, near: 0.1, far: 40 }}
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
              <NetworkScene
                key={isMobile ? 'mobile-net' : 'desktop-net'}
                isMobile={isMobile}
                active={tabVisible}
                pointerRef={pointerRef}
              />
            </Canvas>
          </div>
        </CanvasErrorBoundary>
      ) : (
        <StaticSvgFallback />
      )}

      {/* Faint dynamically drifting red-team / security research fragments */}
      <div className="hidden sm:block absolute inset-0 overflow-hidden">
        {fragments.map((frag, idx) => (
          <span
            key={idx}
            className={`${
              frag.dir === 'a' ? 'ambient-drift-a' : 'ambient-drift-b'
            } absolute font-mono text-[10.5px] font-normal tracking-wide whitespace-nowrap select-none`}
            style={
              {
                left: frag.x,
                top: frag.y,
                color: 'rgba(224, 164, 88, 0.25)',
                '--frag-dur': frag.dur,
                '--frag-delay': frag.delay,
              } as React.CSSProperties
            }
          >
            {frag.text}
          </span>
        ))}
      </div>

      {/* Gentle readability scrim behind center text */}
      <div className="reading-scrim" />
    </div>
  );
};

export default LivingBackground;
