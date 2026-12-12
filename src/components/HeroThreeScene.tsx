import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroThreeSceneProps {
  scrollProgressRef?: React.MutableRefObject<number>;
}

const _targetVec = new THREE.Vector3();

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

export default function HeroThreeScene({ scrollProgressRef }: HeroThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let width = container.clientWidth || 1280;
    let height = container.clientHeight || 720;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 9.4);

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
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.setSize(width, height);

    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const disposables: Array<{ dispose: () => void }> = [envTarget];

    // 3-point warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.0);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6366f1, 1.7);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    const cyanAccentLight = new THREE.PointLight(0x22d3ee, 2.6, 24, 2);
    cyanAccentLight.position.set(4.2, 0.8, 3.8);
    scene.add(cyanAccentLight);

    // =========================================================================
    // OBJECT 1: Spatial AI Quantum Core (Lower-Right Anchor)
    // =========================================================================
    const coreAssembly = new THREE.Group();
    scene.add(coreAssembly);

    const innerGeo = new THREE.IcosahedronGeometry(1.02, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1730,
      metalness: 0.88,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: 0x0891b2,
      emissiveIntensity: 0.52,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreAssembly.add(innerCore);
    disposables.push(innerGeo, innerMat);

    const cageGeo = new THREE.IcosahedronGeometry(1.3, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.68,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    coreAssembly.add(cageMesh);
    disposables.push(cageGeo, cageEdges, cageMat);

    const ringGeo1 = new THREE.TorusGeometry(1.84, 0.038, 18, 72);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.9,
      roughness: 0.18,
      emissive: 0x0891b2,
      emissiveIntensity: 0.4,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 3.1, 0.25, 0);
    coreAssembly.add(ring1);
    disposables.push(ringGeo1, ringMat1);

    const ringGeo2 = new THREE.TorusGeometry(2.2, 0.026, 16, 80);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      metalness: 0.82,
      roughness: 0.42,
      emissive: 0x4338ca,
      emissiveIntensity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.4, Math.PI / 5, 0.4);
    coreAssembly.add(ring2);
    disposables.push(ringGeo2, ringMat2);

    const ringGeo3 = new THREE.TorusGeometry(2.52, 0.02, 14, 88);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.78,
      roughness: 0.58,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI / 2.7, -0.45, 0.32);
    coreAssembly.add(ring3);
    disposables.push(ringGeo3, ringMat3);

    const nodeCount = 14;
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      metalness: 0.72,
      roughness: 0.2,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.65,
    });
    const satelliteNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    satelliteNodes.frustumCulled = false;
    const dummy = new THREE.Object3D();
    const nodeOrbits = Array.from({ length: nodeCount }, (_, idx) => ({
      radius: 1.85 + (idx % 3) * 0.35,
      speed: 0.42 + (idx % 4) * 0.14,
      phase: (idx / nodeCount) * Math.PI * 2,
      tilt: ((idx % 5) - 2) * 0.3,
      scale: 0.78 + (idx % 3) * 0.22,
    }));
    coreAssembly.add(satelliteNodes);
    disposables.push(nodeGeo, nodeMat);

    // =========================================================================
    // OBJECT 2: Orbital Tesseract Cube (Upper-Right Corner)
    // =========================================================================
    const tesseractGroup = new THREE.Group();
    scene.add(tesseractGroup);

    const outerCubeGeo = new THREE.BoxGeometry(0.95, 0.95, 0.95);
    const outerCubeEdges = new THREE.EdgesGeometry(outerCubeGeo);
    const outerCubeMat = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.85,
    });
    const outerCubeWire = new THREE.LineSegments(outerCubeEdges, outerCubeMat);
    tesseractGroup.add(outerCubeWire);

    const innerCubeGeo = new THREE.BoxGeometry(0.52, 0.52, 0.52);
    const innerCubeMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      metalness: 0.85,
      roughness: 0.15,
      clearcoat: 1,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
    });
    const innerCube = new THREE.Mesh(innerCubeGeo, innerCubeMat);
    tesseractGroup.add(innerCube);

    const tesseractRingGeo = new THREE.TorusGeometry(0.84, 0.025, 14, 56);
    const tesseractRingMat = new THREE.MeshStandardMaterial({
      color: 0xa5b4fc,
      metalness: 0.82,
      roughness: 0.42,
    });
    const tesseractRing = new THREE.Mesh(tesseractRingGeo, tesseractRingMat);
    tesseractRing.rotation.x = Math.PI / 2.4;
    tesseractGroup.add(tesseractRing);
    disposables.push(
      outerCubeGeo,
      outerCubeEdges,
      outerCubeMat,
      innerCubeGeo,
      innerCubeMat,
      tesseractRingGeo,
      tesseractRingMat,
    );

    // Responsive Layout for the remaining 2 hero 3D objects
    const layoutObjects = () => {
      const aspect = width / Math.max(height, 1);
      if (aspect >= 1.35) {
        coreAssembly.position.set(4.35, -0.35, -0.2);
        coreAssembly.scale.setScalar(0.76);

        tesseractGroup.visible = true;
        tesseractGroup.position.set(5.25, 2.08, -0.65);
        tesseractGroup.scale.setScalar(0.75);
      } else if (aspect >= 0.95) {
        coreAssembly.position.set(2.9, -0.55, -0.5);
        coreAssembly.scale.setScalar(0.64);

        tesseractGroup.visible = true;
        tesseractGroup.position.set(3.6, 1.9, -0.8);
        tesseractGroup.scale.setScalar(0.64);
      } else {
        // Mobile layout: place compact 3D objects in the open right-side gaps beside CTAs
        coreAssembly.position.set(1.05, -1.18, -1.45);
        coreAssembly.scale.setScalar(0.32);

        tesseractGroup.visible = true;
        tesseractGroup.position.set(1.22, 0.15, -1.55);
        tesseractGroup.scale.setScalar(0.36);
      }
    };
    layoutObjects();

    // Wide spatial particle field across full hero canvas
    const particleCount = 320;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x818cf8),
      new THREE.Color(0x22d3ee),
      new THREE.Color(0xe2e8f0),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 4.6 + ((i * 73) % 100) * 0.11;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.35;
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.68;
      positions[i * 3 + 2] = r * Math.cos(phi) - 2.2;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Window-wide pointer interaction
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointer.x = (e.clientX / w) * 2 - 1;
      pointer.y = -(e.clientY / h) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 1280;
      height = container.clientHeight || 720;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      layoutObjects();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;

    function updateScene(elapsed: number, delta: number) {
      const scrollBoost = scrollProgressRef ? scrollProgressRef.current * 1.8 : 0;

      // 1. Spatial Core
      innerCore.rotation.y = elapsed * 0.42 + scrollBoost;
      innerCore.rotation.x = Math.sin(elapsed * 0.48) * 0.25;
      cageMesh.rotation.y = -elapsed * 0.24;
      cageMesh.rotation.z = elapsed * 0.16;
      ring1.rotation.z = elapsed * 0.34;
      ring2.rotation.z = 0.4 - elapsed * 0.24;
      ring3.rotation.x = Math.PI / 2.7 + Math.sin(elapsed * 0.3) * 0.16;
      ring3.rotation.z = 0.32 + elapsed * 0.18;

      for (let i = 0; i < nodeCount; i++) {
        const orbit = nodeOrbits[i];
        const angle = orbit.phase + elapsed * orbit.speed;
        const pulse = 1 + Math.sin(elapsed * 2.2 + i) * 0.14;
        dummy.position.set(
          Math.cos(angle) * orbit.radius,
          Math.sin(angle) * Math.sin(orbit.tilt) * orbit.radius,
          Math.sin(angle) * Math.cos(orbit.tilt) * orbit.radius,
        );
        dummy.rotation.set(elapsed + i, elapsed * 0.85, 0);
        dummy.scale.setScalar(orbit.scale * pulse);
        dummy.updateMatrix();
        satelliteNodes.setMatrixAt(i, dummy.matrix);
      }
      satelliteNodes.instanceMatrix.needsUpdate = true;

      // 2. Orbital Tesseract Cube
      outerCubeWire.rotation.x = elapsed * 0.35;
      outerCubeWire.rotation.y = elapsed * 0.5;
      innerCube.rotation.x = -elapsed * 0.65;
      innerCube.rotation.y = elapsed * 0.4;
      tesseractRing.rotation.z = elapsed * 0.7;
      tesseractGroup.rotation.z = Math.sin(elapsed * 0.6) * 0.14;

      // Particles
      particles.rotation.y = elapsed * 0.04;
      particles.rotation.x = Math.sin(elapsed * 0.15) * 0.04;

      // Smooth damped pointer + scroll parallax
      _targetVec.set(pointer.x * 0.45, pointer.y * 0.28 + 0.1 - scrollBoost * 0.35, 9.4);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetVec.x, 4.2, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetVec.y, 4.2, delta);
      camera.lookAt(0, 0.05, 0);

      coreAssembly.rotation.y = THREE.MathUtils.damp(
        coreAssembly.rotation.y,
        pointer.x * 0.42,
        3.8,
        delta,
      );
      coreAssembly.rotation.x = THREE.MathUtils.damp(
        coreAssembly.rotation.x,
        -pointer.y * 0.3,
        3.8,
        delta,
      );
    }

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
      updateScene(elapsed, delta);
      renderer.render(scene, camera);
      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      if (!disposed) tick();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    updateScene(0, 0.016);
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      aria-label="Interactive 3D multi-object spatial visualization"
      className="h-full w-full"
    />
  );
}
