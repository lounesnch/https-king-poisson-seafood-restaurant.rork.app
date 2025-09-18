/* drawhistory — 3D gallery of famous paintings in a wooden frame */

import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.8, 4.2);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 2.2;
controls.maxDistance = 7.0;
controls.enablePan = false;
controls.minPolarAngle = Math.PI / 3.5;
controls.maxPolarAngle = Math.PI / 1.8;

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);
const keyLight = new THREE.DirectionalLight(0xffffff, 1.0);
keyLight.position.set(2, 3, 4);
keyLight.castShadow = false;
scene.add(keyLight);

const galleryGroup = new THREE.Group();
scene.add(galleryGroup);

// Painting plane and frame
const paintingMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({ color: 0xffffff })
);
paintingMesh.position.z = 0.01; // Slightly in front of frame face

const frameGroup = new THREE.Group();
const frameDepth = 0.12; // z-depth of frame
const frameThickness = 0.14; // visible border thickness

// Create 4 rails (top, right, bottom, left)
const railMaterial = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.65, metalness: 0.05 });
const rails = {
  top: new THREE.Mesh(new THREE.BoxGeometry(1, frameThickness, frameDepth), railMaterial),
  right: new THREE.Mesh(new THREE.BoxGeometry(frameThickness, 1, frameDepth), railMaterial),
  bottom: new THREE.Mesh(new THREE.BoxGeometry(1, frameThickness, frameDepth), railMaterial),
  left: new THREE.Mesh(new THREE.BoxGeometry(frameThickness, 1, frameDepth), railMaterial)
};
Object.values(rails).forEach(mesh => { mesh.castShadow = false; mesh.receiveShadow = false; frameGroup.add(mesh); });

// Wood texture
const textureLoader = new THREE.TextureLoader();
let woodTexture = null;
textureLoader.load(
  // Wikimedia wood texture (tilable looking)
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Seamless_wood_texture.jpg/1024px-Seamless_wood_texture.jpg',
  tex => {
    woodTexture = tex;
    woodTexture.wrapS = THREE.RepeatWrapping;
    woodTexture.wrapT = THREE.RepeatWrapping;
    woodTexture.colorSpace = THREE.SRGBColorSpace;
    updateRailMaterials();
  },
  undefined,
  () => {
    // Fallback: keep the brown color material
  }
);

function updateRailMaterials() {
  if (!woodTexture) return;
  const makeMat = () => new THREE.MeshStandardMaterial({ map: woodTexture, roughness: 0.55, metalness: 0.03 });
  rails.top.material = makeMat();
  rails.right.material = makeMat();
  rails.bottom.material = makeMat();
  rails.left.material = makeMat();
}

// Layout painting and frame based on image aspect
function layoutFrameForAspect(aspect) {
  // Target height 2.0 world units; width depends on aspect
  const targetHeight = 2.0;
  const targetWidth = targetHeight * aspect;

  // Painting geometry
  paintingMesh.geometry.dispose();
  paintingMesh.geometry = new THREE.PlaneGeometry(targetWidth, targetHeight);

  // Rails sizes
  rails.top.scale.set(targetWidth + frameThickness * 2, 1, 1);
  rails.bottom.scale.set(targetWidth + frameThickness * 2, 1, 1);
  rails.left.scale.set(1, targetHeight + frameThickness * 2, 1);
  rails.right.scale.set(1, targetHeight + frameThickness * 2, 1);

  // Position rails around painting
  rails.top.position.set(0, targetHeight / 2 + frameThickness / 2, 0);
  rails.bottom.position.set(0, -targetHeight / 2 - frameThickness / 2, 0);
  rails.left.position.set(-targetWidth / 2 - frameThickness / 2, 0, 0);
  rails.right.position.set(targetWidth / 2 + frameThickness / 2, 0, 0);

  // Adjust wood texture tiling to look reasonable
  if (woodTexture) {
    const repeatX = Math.max(1, Math.round(targetWidth * 0.8));
    const repeatY = Math.max(1, Math.round(targetHeight * 0.8));
    woodTexture.repeat.set(repeatX, repeatY);
    woodTexture.needsUpdate = true;
  }
}

frameGroup.add(paintingMesh);
galleryGroup.add(frameGroup);

// Simple ground to catch light
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x111115, roughness: 1.0, metalness: 0.0 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -1.6;
scene.add(ground);

// Famous paintings (public domain, Wikimedia thumbs for lighter loads)
const paintings = [
  {
    title: 'الموناليزا', artist: 'ليوناردو دا فينشي', year: '1503–1506',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Mona_Lisa.jpg/900px-Mona_Lisa.jpg'
  },
  {
    title: 'ليلة مرصعة بالنجوم', artist: 'فينسنت فان غوخ', year: '1889',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1024px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'
  },
  {
    title: 'الموجة العظيمة قبالة كاناغاوا', artist: 'هوكوساي', year: '1831',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Great_Wave_off_Kanagawa.jpg/1024px-The_Great_Wave_off_Kanagawa.jpg'
  },
  {
    title: 'الفتاة ذات قرط اللؤلؤ', artist: 'يوهانس فيرمير', year: '1665',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Meisje_met_de_parel.jpg/900px-Meisje_met_de_parel.jpg'
  },
  {
    title: 'ولادة فينوس', artist: 'بوتيتشيلي', year: '1480s',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Birth_of_Venus_Botticelli.jpg/1100px-Birth_of_Venus_Botticelli.jpg'
  },
  {
    title: 'الحرس الليلي', artist: 'رمبرانت', year: '1642',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/The_Nightwatch_by_Rembrandt.jpg/1100px-The_Nightwatch_by_Rembrandt.jpg'
  }
];

// Populate select
const paintingSelect = document.getElementById('paintingSelect');
paintings.forEach((p, i) => {
  const option = document.createElement('option');
  option.value = String(i);
  option.textContent = `${p.title} — ${p.artist}`;
  paintingSelect.appendChild(option);
});

const infoEl = document.getElementById('info');

let currentIndex = 0;
let currentTexture = null;

function updateInfo() {
  const p = paintings[currentIndex];
  infoEl.innerHTML = `<strong>${p.title}</strong> — ${p.artist} (${p.year})`;
}

function loadPainting(index) {
  const p = paintings[index];
  const loader = new THREE.TextureLoader();
  loader.load(
    p.url,
    tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      currentTexture = tex;
      const img = tex.image;
      const aspect = img.width / img.height;
      paintingMesh.material.dispose();
      paintingMesh.material = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
      layoutFrameForAspect(aspect);
      updateInfo();
    },
    undefined,
    () => {
      // On error, keep previous
    }
  );
}

function goTo(index) {
  currentIndex = (index + paintings.length) % paintings.length;
  paintingSelect.value = String(currentIndex);
  loadPainting(currentIndex);
}

document.getElementById('prevBtn').addEventListener('click', () => goTo(currentIndex - 1));
document.getElementById('nextBtn').addEventListener('click', () => goTo(currentIndex + 1));
paintingSelect.addEventListener('change', e => {
  const v = Number(e.target.value);
  goTo(v);
});

document.getElementById('autoRotateToggle').addEventListener('change', e => {
  controls.autoRotate = e.target.checked;
});

window.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') goTo(currentIndex - 1);
  if (e.key === 'ArrowRight') goTo(currentIndex + 1);
});

// Initial state
goTo(0);

// Animate
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onResize);

function tick() {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();

