import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface SkillsThreeSceneProps {
  activeCategory: string;
}

const CATEGORY_COLORS: Record<string, number> = {
  programming: 0x38bdf8,
  frontend: 0x60a5fa,
  'ai-data': 0xa78bfa,
  tools: 0x22d3ee,
};

const CATEGORY_ANGLES: Record<string, number> = {
  programming: 0,
  frontend: Math.PI / 2,
  'ai-data': Math.PI,
  tools: (Math.PI * 3) / 2,
};

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function SkillsThreeScene({ activeCategory }: SkillsThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeCategoryRef = useRef(activeCategory);

  useEffect(() => {
    activeCategoryRef.current = activeCategory;
  }, [activeCategory]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let width = container.clientWidth || 420;
    let height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b17, 0.055);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 60);
    camera.position.set(0, 1.45, 6.4);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    scene.add(new THREE.HemisphereLight(0x7dd3fc, 0x0f172a, 0.95));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.7);
    dirLight.position.set(4, 5, 4);
    scene.add(dirLight);

    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    // 1. Central octahedron hub + inner halo ring
    const hubGeo = new THREE.OctahedronGeometry(0.84, 0);
    const hubMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 1,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.4,
    });
    const hub = new THREE.Mesh(hubGeo, hubMat);
    clusterGroup.add(hub);

    const innerHaloGeo = new THREE.TorusGeometry(1.22, 0.022, 12, 56);
    const innerHaloMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.85,
      roughness: 0.22,
      emissive: 0x0284c7,
      emissiveIntensity: 0.38,
    });
    const innerHalo = new THREE.Mesh(innerHaloGeo, innerHaloMat);
    innerHalo.rotation.x = Math.PI / 3;
    clusterGroup.add(innerHalo);

    // 2. Primary orbit ring + tilted outer gyro ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.026, 12, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.8,
      roughness: 0.32,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    clusterGroup.add(ring);

    const outerRingGeo = new THREE.TorusGeometry(2.45, 0.018, 12, 72);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      metalness: 0.78,
      roughness: 0.45,
      emissive: 0x4338ca,
      emissiveIntensity: 0.25,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(Math.PI / 2.6, 0.35, 0);
    clusterGroup.add(outerRing);

    // 3. 4 category satellite nodes
    const nodeSpecs = [
      { id: 'programming', color: 0x38bdf8, geo: new THREE.BoxGeometry(0.46, 0.46, 0.46) },
      { id: 'frontend', color: 0x60a5fa, geo: new THREE.DodecahedronGeometry(0.32, 0) },
      { id: 'ai-data', color: 0xa78bfa, geo: new THREE.IcosahedronGeometry(0.33, 0) },
      { id: 'tools', color: 0x22d3ee, geo: new THREE.CylinderGeometry(0.24, 0.24, 0.48, 6) },
    ];

    const nodes = nodeSpecs.map((spec, idx) => {
      const angle = (idx * Math.PI) / 2;
      const mat = new THREE.MeshStandardMaterial({
        color: spec.color,
        metalness: 0.72,
        roughness: 0.22,
        emissive: spec.color,
        emissiveIntensity: 0.38,
      });
      const mesh = new THREE.Mesh(spec.geo, mat);
      mesh.position.set(Math.cos(angle) * 2.05, 0, Math.sin(angle) * 2.05);
      clusterGroup.add(mesh);
      return { ...spec, mesh, mat };
    });

    // 4. 4 secondary orbiting micro-pyramids on the outer ring
    const microGeo = new THREE.TetrahedronGeometry(0.14, 0);
    const microMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      metalness: 0.7,
      roughness: 0.25,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.45,
    });
    const microNodes = Array.from({ length: 4 }, (_, idx) => {
      const m = new THREE.Mesh(microGeo, microMat);
      scene.add(m);
      return { mesh: m, phase: (idx * Math.PI) / 2 + Math.PI / 4 };
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      width = container.clientWidth || 420;
      height = container.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;
    const targetColor = new THREE.Color(0x38bdf8);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTimeMs) / 1000, 0.1);
      const elapsed = (now - startTimeMs) / 1000;
      lastTimeMs = now;
      const active = activeCategoryRef.current;

      const targetAngle = -(CATEGORY_ANGLES[active] ?? 0) + Math.PI / 2;
      clusterGroup.rotation.y = THREE.MathUtils.damp(
        clusterGroup.rotation.y,
        targetAngle + Math.sin(elapsed * 0.4) * 0.12,
        4.2,
        delta,
      );

      targetColor.setHex(CATEGORY_COLORS[active] ?? 0x38bdf8);
      hubMat.emissive.lerp(targetColor, Math.min(1, delta * 5));
      hub.rotation.y = elapsed * 0.55;
      hub.rotation.x = Math.sin(elapsed * 0.7) * 0.24;

      innerHalo.rotation.z = elapsed * 0.75;
      innerHalo.rotation.y = -elapsed * 0.4;
      outerRing.rotation.z = -elapsed * 0.35;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isActive = node.id === active;
        const targetScale = isActive ? 1.38 : 0.88;
        const s = THREE.MathUtils.damp(node.mesh.scale.x, targetScale, 6, delta);
        node.mesh.scale.setScalar(s);
        node.mesh.rotation.y = elapsed * (isActive ? 1.1 : 0.45);
        node.mesh.rotation.x = elapsed * 0.35;
        node.mesh.position.y = Math.sin(elapsed * 1.6 + i) * 0.12;
      }

      for (let i = 0; i < microNodes.length; i++) {
        const m = microNodes[i];
        const ang = m.phase + elapsed * 0.55;
        m.mesh.position.set(Math.cos(ang) * 2.45, Math.sin(elapsed * 1.3 + i) * 0.45, Math.sin(ang) * 2.45);
        m.mesh.rotation.x = elapsed * 0.9 + i;
        m.mesh.rotation.y = elapsed * 0.7;
      }

      renderer.render(scene, camera);
      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      hubGeo.dispose();
      hubMat.dispose();
      innerHaloGeo.dispose();
      innerHaloMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      microGeo.dispose();
      microMat.dispose();
      for (const n of nodes) {
        n.geo.dispose();
        n.mat.dispose();
      }
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="skills-3d-canvas"
      aria-label="Interactive 3D skill cluster"
      className="h-full w-full"
    />
  );
}
