import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RotateCw, Smartphone, Camera, Eye, Layers} from 'lucide-react';
import type {Product} from '@/src/data/products';

interface PhoneShowcase3DProps {
  product: Product;
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onOrderProduct: (product: Product) => void;
}

type CameraView = 'hero' | 'front' | 'back' | 'side';

function detectSoftwareWebGL(): boolean {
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

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createScreenCanvasTexture(product: Product, maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const {screenTopHex, screenBottomHex, accentHex, tagline} = product.model3d;
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, screenTopHex);
    grad.addColorStop(0.55, screenBottomHex);
    grad.addColorStop(1, '#050914');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle geometric light arcs
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(410, 240, 220, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(80, 740, 240, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Status bar
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = '600 24px Outfit, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('5G+', 44, 54);
    ctx.textAlign = 'right';
    ctx.fillText('100%', 468, 54);

    // Punch-hole camera dot
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(256, 46, 13, 0, Math.PI * 2);
    ctx.fill();

    // Time widget
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '800 108px Outfit, Arial, sans-serif';
    ctx.fillText('10:08', 256, 220);

    ctx.font = '600 26px Plus Jakarta Sans, Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.84)';
    ctx.fillText('New Manish Mobile · Kashipur', 256, 266);

    // Brand card on lockscreen
    ctx.fillStyle = 'rgba(15, 23, 42, 0.56)';
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    const cardX = 48;
    const cardY = 340;
    const cardW = 416;
    const cardH = 310;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 28);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHex;
    ctx.font = '700 26px Outfit, Arial, sans-serif';
    ctx.fillText(product.brand.toUpperCase(), 256, 405);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px Outfit, Arial, sans-serif';
    const shortName = product.name.split('(')[0].trim();
    ctx.fillText(shortName.slice(0, 22), 256, 458);

    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '600 24px Plus Jakarta Sans, Arial, sans-serif';
    ctx.fillText(tagline, 256, 506);

    ctx.fillStyle = '#4ade80';
    ctx.font = '800 42px Outfit, Arial, sans-serif';
    ctx.fillText(`₹${product.price.toLocaleString('en-IN')}`, 256, 580);

    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = '600 20px Plus Jakarta Sans, Arial, sans-serif';
    ctx.fillText('1-Day Home Delivery · Cash on Delivery', 256, 622);

    // Bottom quick icons row
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.roundRect(72, 875, 368, 72, 36);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px Outfit, Arial, sans-serif';
    ctx.fillText('Drag 360° to Inspect Hardware', 256, 920);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.65)');
    grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.22)');
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const VIEW_ANGLES: Record<CameraView, {pos: [number, number, number]}> = {
  hero: {pos: [1.85, 0.55, 3.65]},
  front: {pos: [0, 0.25, 3.95]},
  back: {pos: [0, 0.3, -3.95]},
  side: {pos: [3.65, 0.35, 1.3]},
};

export default function PhoneShowcase3D({
  product,
  featuredProducts,
  onSelectProduct,
  onOrderProduct,
}: PhoneShowcase3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeView, setActiveView] = useState<CameraView>('hero');
  const [contextLost, setContextLost] = useState(false);

  const autoRotateRef = useRef(true);
  const targetCamPosRef = useRef<THREE.Vector3 | null>(null);
  const updatePhoneAppearanceRef = useRef<((p: Product) => void) | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    requestRenderRef.current?.();
  }, [autoRotate]);

  useEffect(() => {
    updatePhoneAppearanceRef.current?.(product);
    requestRenderRef.current?.();
  }, [product]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 340;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1730, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(...VIEW_ANGLES.hero.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minDistance = 2.9;
    controls.maxDistance = 5.6;
    controls.minPolarAngle = 0.45;
    controls.maxPolarAngle = 2.1;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 0.1, 0);

    controls.addEventListener('start', () => {
      targetCamPosRef.current = null;
    });

    // 3-Point Studio Lighting (Warm key + Cool fill + Rim)
    const hemiLight = new THREE.HemisphereLight(0xc7d2fe, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(3.5, 5.2, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 14;
      const d = 2.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.5);
    rimLight.position.set(-4, 2.5, -3.5);
    scene.add(rimLight);

    // Pedestal Stage Group (grounded at bottom)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const pedestalGeo = new THREE.CylinderGeometry(1.18, 1.32, 0.16, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.65,
      metalness: 0.35,
    });
    const pedestalMesh = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestalMesh.position.y = -1.26;
    pedestalMesh.receiveShadow = !isSoftwareGl;
    stageGroup.add(pedestalMesh);

    const ringGeo = new THREE.TorusGeometry(1.2, 0.014, 16, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.8,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -1.175;
    stageGroup.add(ringMesh);

    const shadowTex = createContactShadowTexture();
    const shadowPlaneGeo = new THREE.PlaneGeometry(1.6, 1.6);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.168;
    stageGroup.add(shadowPlane);

    // Composite 3D Smartphone Assembly (8+ distinct parts)
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(0, 0.08, 0);
    scene.add(phoneGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const disposables: {dispose: () => void}[] = [
      pedestalGeo,
      pedestalMat,
      ringGeo,
      ringMat,
      shadowTex,
      shadowPlaneGeo,
      shadowPlaneMat,
    ];

    // 1. Metallic Extruded Chassis Frame
    const chassisShape = createRoundedRectShape(0.98, 2.02, 0.13);
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.085,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 4,
      curveSegments: 20,
    });
    chassisGeo.center();
    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(product.model3d.chassisHex),
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
    });
    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
    chassisMesh.castShadow = !isSoftwareGl;
    phoneGroup.add(chassisMesh);
    disposables.push(chassisGeo, chassisMat);

    // 2. Front Display Bezel & Screen
    const bezelShape = createRoundedRectShape(0.92, 1.95, 0.105);
    const bezelGeo = new THREE.ShapeGeometry(bezelShape, 20);
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x030712,
      roughness: 0.12,
      metalness: 0.1,
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.059;
    phoneGroup.add(bezelMesh);

    const screenShape = createRoundedRectShape(0.87, 1.89, 0.088);
    const screenGeo = new THREE.ShapeGeometry(screenShape, 20);
    // Normalize UVs 0..1 for ShapeGeometry
    const posAttr = screenGeo.attributes.position;
    const uvArray = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      const sx = posAttr.getX(i);
      const sy = posAttr.getY(i);
      uvArray[i * 2] = (sx + 0.435) / 0.87;
      uvArray[i * 2 + 1] = (sy + 0.945) / 1.89;
    }
    screenGeo.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2));

    let currentScreenTex = createScreenCanvasTexture(product, maxAniso);
    const screenMat = new THREE.MeshStandardMaterial({
      map: currentScreenTex,
      emissiveMap: currentScreenTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.55,
      roughness: 0.08,
      metalness: 0.05,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.061;
    phoneGroup.add(screenMesh);
    disposables.push(bezelGeo, bezelMat, screenGeo, screenMat);

    // 3. Satin Frosted Back Glass Panel
    const backShape = createRoundedRectShape(0.91, 1.94, 0.105);
    const backGeo = new THREE.ShapeGeometry(backShape, 20);
    const backMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(product.model3d.backHex),
      roughness: 0.48,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -0.059;
    phoneGroup.add(backMesh);
    disposables.push(backGeo, backMat);

    // 4. Tactile Side Buttons & USB-C Port
    const btnGeo = new THREE.BoxGeometry(0.02, 0.24, 0.032);
    const btnMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.2,
    });
    const powerBtn = new THREE.Mesh(btnGeo, btnMat);
    powerBtn.position.set(0.505, 0.22, 0);
    phoneGroup.add(powerBtn);

    const volGeo = new THREE.BoxGeometry(0.02, 0.38, 0.032);
    const volBtn = new THREE.Mesh(volGeo, btnMat);
    volBtn.position.set(0.505, 0.62, 0);
    phoneGroup.add(volBtn);

    const usbGeo = new THREE.BoxGeometry(0.18, 0.025, 0.042);
    const usbMat = new THREE.MeshStandardMaterial({color: 0x020617, roughness: 0.6, metalness: 0.4});
    const usbPort = new THREE.Mesh(usbGeo, usbMat);
    usbPort.position.set(0, -1.015, 0);
    phoneGroup.add(usbPort);
    disposables.push(btnGeo, btnMat, volGeo, usbGeo, usbMat);

    // 5. Camera Modules Group (Circular vs Quad vs Pill/Dual)
    const camRoot = new THREE.Group();
    phoneGroup.add(camRoot);

    const ringBezelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.95,
      roughness: 0.15,
    });
    const housingMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.45,
      roughness: 0.25,
    });
    const lensGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x050b18,
      metalness: 0.1,
      roughness: 0.04,
      clearcoat: 1.0,
      ior: 1.7,
    });
    const flashMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 0.35,
      roughness: 0.2,
    });
    disposables.push(ringBezelMat, housingMat, lensGlassMat, flashMat);

    // Circular Flagship Module (Vivo V70 / Oppo Find X8 / Realme P4s)
    const circularGroup = new THREE.Group();
    const circDiskGeo = new THREE.CylinderGeometry(0.28, 0.3, 0.04, 40);
    const circDisk = new THREE.Mesh(circDiskGeo, housingMat);
    circDisk.rotation.x = Math.PI / 2;
    circDisk.position.set(0, 0.46, -0.075);
    circularGroup.add(circDisk);

    const circTrimGeo = new THREE.TorusGeometry(0.29, 0.015, 16, 48);
    const circTrim = new THREE.Mesh(circTrimGeo, ringBezelMat);
    circTrim.position.set(0, 0.46, -0.09);
    circularGroup.add(circTrim);

    const subLensGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.032, 28);
    const subLensPositions: [number, number][] = [
      [-0.1, 0.54],
      [0.1, 0.54],
      [0, 0.36],
    ];
    subLensPositions.forEach(([lx, ly]) => {
      const lMesh = new THREE.Mesh(subLensGeo, lensGlassMat);
      lMesh.rotation.x = Math.PI / 2;
      lMesh.position.set(lx, ly, -0.095);
      circularGroup.add(lMesh);
    });
    const flashGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.025, 16);
    const circFlash = new THREE.Mesh(flashGeo, flashMat);
    circFlash.rotation.x = Math.PI / 2;
    circFlash.position.set(0.22, 0.68, -0.072);
    circularGroup.add(circFlash);
    camRoot.add(circularGroup);
    disposables.push(circDiskGeo, circTrimGeo, subLensGeo, flashGeo);

    // Quad / Pill Vertical Array (Samsung Ultra / Reno / Redmi / Moto)
    const verticalGroup = new THREE.Group();
    const islandShape = createRoundedRectShape(0.28, 0.62, 0.08);
    const islandGeo = new THREE.ExtrudeGeometry(islandShape, {
      depth: 0.032,
      bevelEnabled: true,
      bevelSize: 0.008,
      bevelThickness: 0.008,
      bevelSegments: 2,
    });
    const islandMesh = new THREE.Mesh(islandGeo, housingMat);
    islandMesh.position.set(0.22, 0.56, -0.092);
    verticalGroup.add(islandMesh);

    const vLensGeo = new THREE.CylinderGeometry(0.066, 0.066, 0.028, 28);
    const vTrimGeo = new THREE.TorusGeometry(0.072, 0.008, 12, 28);
    [0.74, 0.56, 0.38].forEach((ly) => {
      const lens = new THREE.Mesh(vLensGeo, lensGlassMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0.22, ly, -0.098);
      verticalGroup.add(lens);

      const trim = new THREE.Mesh(vTrimGeo, ringBezelMat);
      trim.position.set(0.22, ly, -0.108);
      verticalGroup.add(trim);
    });
    const vFlash = new THREE.Mesh(flashGeo, flashMat);
    vFlash.rotation.x = Math.PI / 2;
    vFlash.position.set(0.06, 0.66, -0.075);
    verticalGroup.add(vFlash);
    camRoot.add(verticalGroup);
    disposables.push(islandGeo, vLensGeo, vTrimGeo);

    const applyCameraLayout = (p: Product) => {
      const isCircular = p.model3d.cameraStyle === 'circular';
      circularGroup.visible = isCircular;
      verticalGroup.visible = !isCircular;
    };
    applyCameraLayout(product);

    updatePhoneAppearanceRef.current = (nextProduct: Product) => {
      chassisMat.color.set(nextProduct.model3d.chassisHex);
      backMat.color.set(nextProduct.model3d.backHex);
      ringMat.color.set(nextProduct.model3d.accentHex);
      ringMat.emissive.set(nextProduct.model3d.chassisHex);

      const nextTex = createScreenCanvasTexture(nextProduct, maxAniso);
      screenMat.map = nextTex;
      screenMat.emissiveMap = nextTex;
      screenMat.needsUpdate = true;
      currentScreenTex.dispose();
      currentScreenTex = nextTex;

      applyCameraLayout(nextProduct);
    };

    // Animation & Render Loop (Software-WebGL safe)
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    const desiredPos = new THREE.Vector3();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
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
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (autoRotateRef.current && !targetCamPosRef.current) {
        phoneGroup.rotation.y += delta * 0.55;
      }
      // Gentle hover float on pedestal
      phoneGroup.position.y = 0.08 + Math.sin(elapsed * 1.8) * 0.035;

      if (targetCamPosRef.current) {
        desiredPos.copy(targetCamPosRef.current);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.z, 6, delta);
        if (camera.position.distanceTo(desiredPos) < 0.03) {
          targetCamPosRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    requestRenderRef.current = () => {
      if (!disposed) renderer.render(scene, camera);
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const nw = container.clientWidth || 360;
      const nh = container.clientHeight || 340;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      currentScreenTex.dispose();
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  const handleSetView = (view: CameraView) => {
    setActiveView(view);
    setAutoRotate(false);
    targetCamPosRef.current = new THREE.Vector3(...VIEW_ANGLES[view].pos);
  };

  return (
    <div className="relative flex flex-col rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0b1730] text-white">
      {/* Top Bar inside 3D Studio */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#081226]">
        <div className="min-w-0">
          <p className="text-xs font-medium text-sky-300 truncate">
            {product.brand} · {product.model3d.finishLabel}
          </p>
          <p className="text-sm font-display font-semibold text-white truncate">
            {product.name.split('(')[0].trim()}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOrderProduct(product)}
          className="px-3 py-1.5 rounded-lg bg-[#2874f0] hover:bg-[#1e5fd0] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          Order · ₹{product.price.toLocaleString('en-IN')}
        </button>
      </div>

      {/* 3D WebGL Canvas Viewport */}
      <div className="relative w-full h-[310px] sm:h-[360px] bg-gradient-to-b from-[#0b1730] via-[#0e1f42] to-[#070f21]">
        {contextLost ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-36 h-44 object-contain rounded-xl bg-white p-2"
            />
            <p className="text-xs text-slate-300">
              {product.brand} · {product.model3d.tagline}
            </p>
          </div>
        ) : (
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        )}

        {/* Bottom-Center Compact Controls inside Canvas (solid rgba, zero backdrop-filter over WebGL) */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 rounded-xl bg-[#071022]/90 border border-white/15">
          <button
            type="button"
            onClick={() => handleSetView('front')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
              activeView === 'front' && !autoRotate
                ? 'bg-[#2874f0] text-white'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Front
          </button>
          <button
            type="button"
            onClick={() => handleSetView('back')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
              activeView === 'back' && !autoRotate
                ? 'bg-[#2874f0] text-white'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            Camera
          </button>
          <button
            type="button"
            onClick={() => handleSetView('side')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
              activeView === 'side' && !autoRotate
                ? 'bg-[#2874f0] text-white'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Frame
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoRotate((v) => !v);
              setActiveView('hero');
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
              autoRotate ? 'bg-emerald-600 text-white' : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            {autoRotate ? 'Spin On' : 'Spin Off'}
          </button>
        </div>
      </div>

      {/* Quick Model Switcher Strip */}
      <div className="p-2.5 bg-[#081226] border-t border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <span className="text-[11px] text-slate-400 px-1.5 whitespace-nowrap flex items-center gap-1">
          <Eye className="w-3 h-3" /> 3D Models:
        </span>
        {featuredProducts.map((item) => {
          const isSelected = item.id === product.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-white text-slate-900'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {item.brand.split(' ')[0]} · {item.name.split('(')[0].replace(item.brand, '').replace('vivo', '').replace('Samsung Galaxy', '').replace('Oppo', '').replace('Realme', '').replace('Redmi', '').replace('Motorola', '').trim().slice(0, 14)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
