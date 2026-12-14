import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ArrowRight, ChevronDown, ChevronUp, Layers, RotateCw } from 'lucide-react';
import { Language, STUDIO_3D_PILLARS, Studio3DPillar, ThemeMode } from '../data/studioData';

interface Studio3DShowcaseProps {
  language: Language;
  theme: ThemeMode;
  onSelectService: (serviceLabel: string) => void;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();

function createProceduralScreenTexture(
  title: string,
  subtitle: string,
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0B1120';
    ctx.fillRect(0, 0, 512, 320);

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(20, 20, 472, 42);
    ctx.fillStyle = accentHex;
    ctx.fillRect(20, 20, 8, 42);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(title, 44, 48);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '16px sans-serif';
    ctx.fillText(subtitle, 24, 96);

    const bars = [0.68, 0.88, 0.54, 0.94];
    bars.forEach((ratio, idx) => {
      const y = 132 + idx * 40;
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(24, y, 464, 22);
      ctx.fillStyle = accentHex;
      ctx.fillRect(24, y, Math.round(464 * ratio), 22);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.55)');
    grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.22)');
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildServiceGroup(
  pillar: Studio3DPillar,
  maxAnisotropy: number
): { group: THREE.Group; floatParts: THREE.Object3D[]; clickableMeshes: THREE.Mesh[] } {
  const group = new THREE.Group();
  group.position.set(pillar.position[0], 0, pillar.position[2]);

  const floatParts: THREE.Object3D[] = [];
  const clickableMeshes: THREE.Mesh[] = [];

  const accentColor = `#${pillar.accentHex.toString(16).padStart(6, '0')}`;

  const pedestalMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.58,
    metalness: 0.18,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: pillar.accentHex,
    roughness: 0.32,
    metalness: 0.35,
    emissive: pillar.accentHex,
    emissiveIntensity: 0.22,
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.34,
    metalness: 0.38,
  });

  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.92, 0.16, 32), pedestalMat);
  basePlate.position.y = 0.08;
  basePlate.castShadow = true;
  basePlate.receiveShadow = true;
  group.add(basePlate);

  const ringAccent = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.028, 12, 40), trimMat);
  ringAccent.rotation.x = Math.PI / 2;
  ringAccent.position.y = 0.17;
  group.add(ringAccent);

  const upperDeck = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.76, 0.1, 32), brushedMetalMat);
  upperDeck.position.y = 0.21;
  upperDeck.castShadow = true;
  group.add(upperDeck);

  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.98, 0.98, 2.2, 16),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitProxy.position.y = 1.1;
  hitProxy.userData.pillarId = pillar.id;
  hitProxy.layers.set(1);
  group.add(hitProxy);
  clickableMeshes.push(hitProxy);

  if (pillar.id === 'web') {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.55, 0.14), brushedMetalMat);
    stand.position.set(0, 0.52, -0.15);
    stand.castShadow = true;
    group.add(stand);

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.94, 0.08), brushedMetalMat);
    chassis.position.set(0, 1.05, 0);
    chassis.rotation.x = -0.12;
    chassis.castShadow = true;
    group.add(chassis);
    floatParts.push(chassis);

    const screenTex = createProceduralScreenTexture(
      'SHIVAY STOREFRONT',
      '0% Commission · Direct WhatsApp',
      accentColor,
      maxAnisotropy
    );
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.28, 0.8),
      new THREE.MeshStandardMaterial({ map: screenTex, roughness: 0.25, metalness: 0.1 })
    );
    screen.position.set(0, 1.05, 0.045);
    screen.rotation.x = -0.12;
    group.add(screen);
    floatParts.push(screen);

    const crownBadge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.06), trimMat);
    crownBadge.position.set(0, 1.62, 0.05);
    group.add(crownBadge);
    floatParts.push(crownBadge);
  } else if (pillar.id === 'reels') {
    const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.38, 0.07), brushedMetalMat);
    phoneBody.position.set(0, 1.05, 0);
    phoneBody.castShadow = true;
    group.add(phoneBody);
    floatParts.push(phoneBody);

    const reelTex = createProceduralScreenTexture(
      'REELS STUDIO',
      'Hindi & English Viral Campaigns',
      accentColor,
      maxAnisotropy
    );
    const reelScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 1.24),
      new THREE.MeshStandardMaterial({ map: reelTex, roughness: 0.2, metalness: 0.1 })
    );
    reelScreen.position.set(0, 1.05, 0.038);
    group.add(reelScreen);
    floatParts.push(reelScreen);

    const ringLight = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.035, 16, 48), trimMat);
    ringLight.position.set(0, 1.25, -0.22);
    group.add(ringLight);
    floatParts.push(ringLight);
  } else if (pillar.id === 'seo') {
    const pinPoints = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.18, 0.35),
      new THREE.Vector2(0.42, 0.85),
      new THREE.Vector2(0.46, 1.12),
      new THREE.Vector2(0.32, 1.35),
      new THREE.Vector2(0.01, 1.44),
    ];
    const pinGeo = new THREE.LatheGeometry(pinPoints, 28);
    const pinMesh = new THREE.Mesh(pinGeo, trimMat);
    pinMesh.position.y = 0.38;
    pinMesh.castShadow = true;
    group.add(pinMesh);
    floatParts.push(pinMesh);

    const coreOrb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), brushedMetalMat);
    coreOrb.position.set(0, 1.42, 0.32);
    group.add(coreOrb);
    floatParts.push(coreOrb);

    const radarRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.025, 12, 48), brushedMetalMat);
    radarRing.rotation.x = Math.PI / 2.4;
    radarRing.position.y = 0.82;
    group.add(radarRing);
    floatParts.push(radarRing);
  } else if (pillar.id === 'whatsapp') {
    const monolith = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.02, 0.18), trimMat);
    monolith.position.set(0, 0.92, 0);
    monolith.castShadow = true;
    group.add(monolith);
    floatParts.push(monolith);

    const waTex = createProceduralScreenTexture(
      'VYAPARWA BOT',
      'Auto-Reply · UPI Reminders',
      '#22C55E',
      maxAnisotropy
    );
    const chatFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.8, 0.86),
      new THREE.MeshStandardMaterial({ map: waTex, roughness: 0.25 })
    );
    chatFace.position.set(0, 0.92, 0.095);
    group.add(chatFace);
    floatParts.push(chatFace);

    const pointerTail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 4), trimMat);
    pointerTail.rotation.z = Math.PI;
    pointerTail.position.set(-0.26, 0.36, 0);
    group.add(pointerTail);
  } else {
    const heights = [0.45, 0.72, 1.02, 1.32];
    heights.forEach((h, i) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, h, 0.2),
        i === 3 ? trimMat : brushedMetalMat
      );
      bar.position.set(-0.36 + i * 0.24, 0.26 + h / 2, 0);
      bar.castShadow = true;
      group.add(bar);
      if (i >= 2) floatParts.push(bar);
    });

    const adBadge = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), trimMat);
    adBadge.position.set(0.36, 1.82, 0);
    group.add(adBadge);
    floatParts.push(adBadge);
  }

  return { group, floatParts, clickableMeshes };
}

export function Studio3DShowcase({
  language,
  theme,
  onSelectService,
}: Studio3DShowcaseProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<Studio3DPillar['id']>('web');
  const [exploded, setExploded] = useState(false);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [viewMode, setViewMode] = useState<'webgl' | 'cards'>('webgl');

  const activeIdRef = useRef(activeId);
  const explodedRef = useRef(exploded);
  const autoOrbitRef = useRef(autoOrbit);
  const themeRef = useRef(theme);
  const triggerRenderRef = useRef<() => void>(() => {});
  const focusCameraRef = useRef<(id: Studio3DPillar['id']) => void>(() => {});

  useEffect(() => {
    activeIdRef.current = activeId;
    focusCameraRef.current(activeId);
  }, [activeId]);

  useEffect(() => {
    explodedRef.current = exploded;
    triggerRenderRef.current();
  }, [exploded]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
    triggerRenderRef.current();
  }, [autoOrbit]);

  useEffect(() => {
    themeRef.current = theme;
    triggerRenderRef.current();
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let rafId = 0;
    let timerId = 0;
    let disposed = false;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false });
      } catch {
        setWebglError(true);
        return;
      }
    }

    const isSoftwareGl = (() => {
      try {
        const gl = renderer.getContext();
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);
    const aspect = width / height;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const bgLight = new THREE.Color(0xf1f5f9);
    const bgDark = new THREE.Color(0x090d16);
    const initialBg = themeRef.current === 'dark' ? bgDark : bgLight;
    scene.background = initialBg.clone();
    scene.fog = new THREE.Fog(initialBg.clone(), 12, 30);

    let envTarget: THREE.WebGLRenderTarget | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envTarget.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();
    } catch {
      envTarget = null;
    }

    const isMobileOrPortrait = width < 640 || aspect < 1.15;
    const camera = new THREE.PerspectiveCamera(isMobileOrPortrait ? 54 : 42, aspect, 0.1, 100);
    camera.position.set(0, isMobileOrPortrait ? 5.8 : 4.2, isMobileOrPortrait ? 11.4 : 7.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 15;
    controls.maxPolarAngle = Math.PI / 2.08;
    controls.minPolarAngle = 0.25;
    controls.enablePan = false;
    controls.autoRotate = autoOrbitRef.current;
    controls.autoRotateSpeed = isSoftwareGl ? 1.4 : 0.85;

    // 3-Point Studio Lighting (keeps objects vibrant even without PMREM IBL)
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.3);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.25);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x818cf8, 1.4, 18);
    fillLight.position.set(0, 3.5, 4);
    scene.add(fillLight);

    // Stage Floor & Architectural Grid
    const floorMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0x0f172a : 0xe2e8f0,
      roughness: 0.88,
      metalness: 0.08,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(16, 24, 0x3b82f6, 0x64748b);
    grid.position.y = 0.002;
    (grid.material as THREE.Material).opacity = 0.22;
    (grid.material as THREE.Material).transparent = true;
    scene.add(grid);

    const shadowTex = createContactShadowTexture();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const clickableMeshes: THREE.Mesh[] = [];
    const floatEntries: { obj: THREE.Object3D; baseY: number }[] = [];

    STUDIO_3D_PILLARS.forEach((pillar) => {
      const { group, floatParts, clickableMeshes: proxies } = buildServiceGroup(
        pillar,
        maxAnisotropy
      );
      scene.add(group);
      clickableMeshes.push(...proxies);

      floatParts.forEach((obj) => {
        floatEntries.push({ obj, baseY: obj.position.y });
      });

      const contactPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 2.2),
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.45,
        })
      );
      contactPlane.rotation.x = -Math.PI / 2;
      contactPlane.position.set(pillar.position[0], 0.015, pillar.position[2]);
      scene.add(contactPlane);
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let transitioning = false;
    const targetCamPos = new THREE.Vector3(
      0,
      isMobileOrPortrait ? 5.8 : 4.2,
      isMobileOrPortrait ? 11.4 : 7.6
    );
    const targetLookAt = new THREE.Vector3(0, 0.9, 0);

    focusCameraRef.current = (id: Studio3DPillar['id']) => {
      const p = STUDIO_3D_PILLARS.find((item) => item.id === id);
      if (!p) return;
      const curWidth = container.clientWidth || 360;
      const curHeight = container.clientHeight || 400;
      const curAspect = curWidth / curHeight;
      const mobileShift = curWidth < 640 || curAspect < 1.15 ? 1.45 : 0;
      targetLookAt.set(p.position[0], 0.9, p.position[2]);
      targetCamPos.set(
        p.position[0] * 0.72 + 0.5,
        3.2 + mobileShift * 0.55,
        p.position[2] + 4.4 + mobileShift
      );
      transitioning = true;
      triggerRenderRef.current();
    };

    controls.addEventListener('start', () => {
      transitioning = false;
    });

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!renderer) return;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 10) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.pillarId as Studio3DPillar['id'] | undefined;
        if (hitId) {
          setActiveId(hitId);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    let renderBusy = false;
    let renderDirty = false;
    let explodeProgress = 0;
    const clock = new THREE.Clock();

    function scheduleNextFrame(cb: () => void) {
      if (disposed) return;
      if (isSoftwareGl) {
        timerId = window.setTimeout(cb, 120);
      } else {
        rafId = requestAnimationFrame(cb);
      }
    }

    function requestRender() {
      if (disposed || !renderer) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;

      rafId = requestAnimationFrame(() => {
        if (disposed || !renderer) return;
        renderDirty = false;
        const dt = Math.min(clock.getDelta(), 0.08);

        const targetBg = themeRef.current === 'dark' ? bgDark : bgLight;
        (scene.background as THREE.Color).copy(targetBg);
        if (scene.fog instanceof THREE.Fog) {
          scene.fog.color.copy(targetBg);
        }
        floorMat.color.setHex(themeRef.current === 'dark' ? 0x0f172a : 0xe2e8f0);

        const targetExplode = explodedRef.current ? 1 : 0;
        const nextExplode = THREE.MathUtils.damp(explodeProgress, targetExplode, 7, dt);
        const explodeSettled = Math.abs(nextExplode - targetExplode) < 0.005;
        explodeProgress = explodeSettled ? targetExplode : nextExplode;

        floatEntries.forEach((entry, i) => {
          entry.obj.position.y = entry.baseY + explodeProgress * (0.3 + (i % 3) * 0.15);
        });

        let camSettled = true;
        if (transitioning) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamPos.x, 5, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamPos.y, 5, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamPos.z, 5, dt);

          controls.target.x = THREE.MathUtils.damp(controls.target.x, targetLookAt.x, 5, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, targetLookAt.y, 5, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, targetLookAt.z, 5, dt);

          _vec3A.copy(camera.position);
          _vec3B.copy(targetCamPos);
          if (_vec3A.distanceTo(_vec3B) < 0.05) {
            transitioning = false;
          } else {
            camSettled = false;
          }
        }

        controls.autoRotate = autoOrbitRef.current && !transitioning;
        controls.update();

        renderer.render(scene, camera);

        renderBusy = false;
        if (renderDirty || !explodeSettled || !camSettled || autoOrbitRef.current) {
          scheduleNextFrame(requestRender);
        }
      });
    }

    triggerRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    const handleResize = () => {
      if (!container || disposed || !renderer) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 360);
      const nextAspect = w / h;
      camera.aspect = nextAspect;
      camera.fov = w < 640 || nextAspect < 1.15 ? 54 : 42;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    window.addEventListener('resize', handleResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => handleResize())
        : null;
    resizeObserver?.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      if (renderer) {
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      }
      controls.dispose();
      envTarget?.dispose();
      shadowTex.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      renderer?.dispose();
      if (renderer && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activePillar =
    STUDIO_3D_PILLARS.find((p) => p.id === activeId) ?? STUDIO_3D_PILLARS[0];

  return (
    <section
      id="studio3d"
      className="scroll-mt-16 border-b border-neutral-200 bg-[#F2F4F8] py-12 sm:py-16 dark:border-neutral-800 dark:bg-[#0B101B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {language === 'hi'
                ? '3D इंटरैक्टिव डिजिटल मार्केटिंग हब'
                : '3D Interactive Digital Marketing Hub'}
            </p>
            <h2 className="mt-1.5 text-balance font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              {language === 'hi'
                ? '3D स्टूडियो घुमाएं और हमारी 5 मुख्य सेवाएं एक्सप्लोर करें'
                : 'Orbit the 3D Studio to inspect our 5 digital growth pillars'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              {language === 'hi'
                ? 'ड्रैग करें, ज़ूम करें या किसी भी 3D मॉडल पर टैप करें'
                : 'Drag to orbit, pinch to zoom, or tap any 3D pillar'}
            </p>
            <div
              role="group"
              aria-label="3D display mode"
              className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <button
                type="button"
                onClick={() => setViewMode('webgl')}
                aria-pressed={viewMode === 'webgl'}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'webgl'
                    ? 'bg-[#1D4ED8] text-white dark:bg-[#2563EB]'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white'
                }`}
              >
                {language === 'hi' ? '3D सीन' : '3D Scene'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-pressed={viewMode === 'cards'}
                className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'cards'
                    ? 'bg-[#1D4ED8] text-white dark:bg-[#2563EB]'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white'
                }`}
              >
                {language === 'hi' ? '3D कार्ड्स' : '3D Cards'}
              </button>
            </div>
          </div>
        </div>

        {/* 3D Canvas Viewport Container (Unobstructed) */}
        <div
          className={`surface-3d relative mt-5 w-full overflow-hidden rounded-2xl border border-neutral-200 bg-slate-100 sm:h-[460px] dark:border-neutral-800 dark:bg-[#090D16] ${
            webglError || viewMode === 'cards' ? 'min-h-[420px]' : 'h-[400px]'
          }`}
        >
          <div
            ref={mountRef}
            className={`h-full w-full touch-none ${
              webglError || viewMode === 'cards' ? 'hidden' : 'block'
            }`}
          />

          {(webglError || viewMode === 'cards') && (
            /* Interactive CSS-3D Isometric Pedestal Stage */
            <div className="scene-3d-stage flex min-h-[420px] w-full items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-200 px-4 pt-16 pb-16 sm:h-full sm:py-12 dark:from-[#090D16] dark:via-[#0F172A] dark:to-[#111827]">
              <div
                className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-5"
                style={{
                  transform: `rotateX(${exploded ? 10 : 16}deg) rotateY(${
                    autoOrbit ? -4 : 0
                  }deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 300ms ease-out',
                }}
              >
                {STUDIO_3D_PILLARS.map((pillar, idx) => {
                  const isSelected = activeId === pillar.id;
                  const zOffset = isSelected ? 26 : exploded ? 14 + (idx % 2) * 10 : 4;
                  const hex = `#${pillar.accentHex.toString(16).padStart(6, '0')}`;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      style={{
                        transform: `translateZ(${zOffset}px)`,
                        boxShadow: `0 ${isSelected ? 12 : 7}px 0 -2px ${hex}66, 0 16px 26px rgba(15,23,42,0.24)`,
                      }}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-200 ${
                        idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                      } ${
                        isSelected
                          ? 'border-[#1D4ED8] bg-white text-neutral-950 dark:border-[#60A5FA] dark:bg-[#17223B] dark:text-white'
                          : 'border-neutral-300 bg-white/95 text-neutral-800 dark:border-neutral-700 dark:bg-[#111726]/95 dark:text-neutral-200'
                      }`}
                    >
                      <span
                        className="mb-2 block h-2 w-8 rounded-full"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="font-tabular text-[11px] font-semibold opacity-75">
                        {pillar.index}
                      </span>
                      <span className="mt-0.5 font-display text-xs font-bold leading-tight">
                        {language === 'hi' ? pillar.labelHi : pillar.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Top-Left Compact Spec Label */}
          <div className="pointer-events-none absolute top-3 left-3 z-10 max-w-[220px] rounded-xl border border-neutral-200/80 bg-white/95 px-3 py-2 shadow-sm dark:border-neutral-800 dark:bg-[#0F172A]/90">
            <div className="font-tabular text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {activePillar.index} · {language === 'hi' ? activePillar.labelHi : activePillar.labelEn}
            </div>
          </div>

          {/* Bottom-Right Compact Scene Controls */}
          <div className="pointer-events-auto absolute right-3 bottom-3 z-10 flex items-center gap-1.5">
            {!dockCollapsed && (
              <>
                <button
                  type="button"
                  onClick={() => setExploded((prev) => !prev)}
                  aria-pressed={exploded}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold shadow-md transition-colors whitespace-nowrap ${
                    exploded
                      ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] dark:border-[#3B82F6] dark:bg-blue-950/90 dark:text-[#60A5FA]'
                      : 'border-neutral-200 bg-white/95 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-[#0F172A]/95 dark:text-neutral-200'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'लेयर्स' : 'Explode'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAutoOrbit((prev) => !prev)}
                  aria-pressed={autoOrbit}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold shadow-md transition-colors whitespace-nowrap ${
                    autoOrbit
                      ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] dark:border-[#3B82F6] dark:bg-blue-950/90 dark:text-[#60A5FA]'
                      : 'border-neutral-200 bg-white/95 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-[#0F172A]/95 dark:text-neutral-200'
                  }`}
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'रोटेट' : 'Orbit'}</span>
                </button>
              </>
            )}

            <button
              type="button"
              aria-label={dockCollapsed ? 'Show scene controls' : 'Hide scene controls'}
              onClick={() => setDockCollapsed((prev) => !prev)}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-neutral-200 bg-white/95 px-2 text-neutral-700 shadow-md dark:border-neutral-700 dark:bg-[#0F172A]/95 dark:text-neutral-200"
            >
              {dockCollapsed ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 5 Service Tabs Bar Below Canvas (Zero Mid-Canvas Occlusion on Mobile) */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
          {STUDIO_3D_PILLARS.map((pillar) => {
            const selected = activeId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? 'btn-3d-blue border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#3B82F6] dark:bg-[#2563EB]'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111726] dark:text-neutral-300 dark:hover:bg-neutral-800'
                }`}
              >
                {pillar.index}. {language === 'hi' ? pillar.labelHi : pillar.labelEn}
              </button>
            );
          })}
        </div>

        {/* Selected 3D Service Details Strip */}
        <div className="surface-3d mt-5 flex flex-col justify-between gap-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6 dark:border-neutral-800 dark:bg-[#111726]">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {language === 'hi' ? activePillar.metricHi : activePillar.metricEn}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {(language === 'hi' ? activePillar.deliverablesHi : activePillar.deliverablesEn).join(
                  ' · '
                )}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold text-neutral-950 dark:text-white">
              {language === 'hi' ? activePillar.titleHi : activePillar.titleEn}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {language === 'hi' ? activePillar.descHi : activePillar.descEn}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectService(language === 'hi' ? activePillar.titleHi : activePillar.titleEn)
            }
            className="btn-3d-blue inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
          >
            <span>
              {language === 'hi' ? 'इस सेवा का ऑडिट बुक करें' : 'Book This Service'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
