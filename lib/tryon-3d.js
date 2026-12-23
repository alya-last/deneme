// Gerçek 3D model (.glb) ile yüzük denemesi: three.js ekran dışı bir tuvale çizer, deneme ekranı onu videonun üstüne basar.
// Model ekseni: Y = bant ekseni (parmak yönü), +Z = dışa bakan yüz (çiçekler). Birim: metre. Merkez: bant çemberinin ortası.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Ürün kodu -> model dosyası ve ölçüleri (mm). Yeni parça eklemek için buraya satır eklenir.
export const MODELS = {
  'ORHR0025-00': { url: '/models/black-orchid-yuzuk.glb', innerMm: 16.8, bandCenterZ: -0.08 },
};

export const modelFor = (code) => MODELS[code] || null;

const FINGER_MM = 17.2; // yüzük parmağı taban genişliği için varsayılan (ölçek bu orana göre kurulur)

export async function createRing3D(cfg) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; // malzeme başına şiddet için sahneye değil malzemeye bağlanır
  const key = new THREE.DirectionalLight(0xffe9cc, 0.45); key.position.set(-300, 400, 600); scene.add(key);
  const cam = new THREE.OrthographicCamera(0, 1, 0, -1, -4000, 4000);
  cam.position.z = 1000;

  const gltf = await new GLTFLoader().loadAsync(cfg.url);
  const pivot = new THREE.Group(); // piksel uzayında konum/dönüş/ölçek
  const model = gltf.scene; model.scale.setScalar(1000); // m -> mm
  model.position.z = -cfg.bandCenterZ;
  // parmak silindiri: yalnızca derinlik yazar, bandın parmağın arkasında kalan yarısını gizler
  const occ = new THREE.Mesh(
    new THREE.CylinderGeometry(cfg.innerMm / 2 - 0.12, cfg.innerMm / 2 - 0.12, 90, 48, 1, false),
    new THREE.MeshBasicMaterial({ colorWrite: false })
  );
  occ.renderOrder = -1;
  const ENV = { gold_18k: 0.3, antique_gold: 0.4, ruby: 0.5, black_enamel: 0.05 };
  model.traverse((o) => { if (o.isMesh) { o.renderOrder = 1; if (o.material) { o.material.envMap = env; o.material.envMapIntensity = ENV[o.material.name] ?? 0.8; if (o.material.name === 'gold_18k') o.material.roughness = 0.3; o.material.needsUpdate = true; } } });
  pivot.add(occ); pivot.add(model); scene.add(pivot);

  let W = 0, H = 0;
  const size = (w, h) => {
    if (w === W && h === H) return; W = w; H = h;
    renderer.setSize(w, h, false);
    cam.right = w; cam.bottom = -h; cam.updateProjectionMatrix();
  };

  // a: yüzük pozisyonu (piksel, ayna görüntüsü), dir: parmak yönü (MCP->PIP), fw: parmak genişliği (px)
  const draw = (w, h, a, dir, fw, adjS, light) => {
    size(w, h);
    const pxPerMm = (fw / FINGER_MM) * adjS;
    pivot.position.set(a.x, -a.y, 0);
    pivot.scale.setScalar(pxPerMm);
    pivot.rotation.set(0, 0, Math.atan2(-dir.x, -dir.y)); // Y ekseni parmak ucuna, ekran y aşağı
    renderer.toneMappingExposure = 0.4 + 0.3 * light;
    renderer.render(scene, cam);
    return renderer.domElement;
  };

  const dispose = () => { renderer.dispose(); pmrem.dispose(); scene.traverse((o) => { o.geometry?.dispose?.(); }); };
  return { draw, dispose };
}
