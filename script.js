// ===== 1. LUXURY UI MICRO-SOUNDS (WEB AUDIO API) =====
let audioEnabled = true;
let audioCtx = null;

function playLuxuryTone(freq = 520, type = 'sine', duration = 0.12, gainVal = 0.06) {
  if (!audioEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, audioCtx.currentTime + duration);

    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (err) {
    // Ignore browser autoplay restrictions before first click
  }
}

const soundToggle = document.getElementById('soundToggle');
const soundIcon = document.getElementById('soundIcon');
const soundLabel = document.getElementById('soundLabel');

soundToggle?.addEventListener('click', () => {
  audioEnabled = !audioEnabled;
  if (audioEnabled) {
    soundIcon.className = 'fa-solid fa-volume-high';
    soundLabel.textContent = 'Audio On';
    playLuxuryTone(660, 'sine', 0.15, 0.08);
  } else {
    soundIcon.className = 'fa-solid fa-volume-xmark';
    soundLabel.textContent = 'Muted';
  }
});

document.querySelectorAll('.sound-click').forEach((el) => {
  el.addEventListener('click', () => playLuxuryTone(580, 'triangle', 0.1, 0.05));
});

// ===== 2. MAGNETIC BUTTONS EFFECT =====
document.querySelectorAll('.magnetic-btn').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.22}px, ${y * 0.25}px) scale(1.03)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px) scale(1)';
  });
});

// ===== 3. 3D TILT + DYNAMIC SHINE REFLECTION =====
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
});

// ===== 4. AMBIENT THEME SWITCHER (MIDNIGHT vs. SUNSET GOLD) =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('sunset-theme');
  const isSunset = document.body.classList.contains('sunset-theme');
  themeIcon.className = isSunset ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  themeLabel.textContent = isSunset ? 'Sunset' : 'Midnight';
});

// ===== 5. SCROLL REVEAL 3D ENTRANCE =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal-up').forEach((el) => revealObserver.observe(el));

// ===== 6. THREE.JS HERO 3D ARCHITECTURAL PAVILION & MODE SWITCHER =====
(function initHeroWebGL() {
  const canvas = document.getElementById('hero3dCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.z = 5.8;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Studio Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
  scene.add(ambientLight);

  const goldLight = new THREE.PointLight(0xf5b942, 2.8, 25);
  goldLight.position.set(4, 5, 4);
  scene.add(goldLight);

  const rimLight = new THREE.PointLight(0x38bdf8, 1.9, 25);
  rimLight.position.set(-4, -3, 3);
  scene.add(rimLight);

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5b942,
    metalness: 0.88,
    roughness: 0.16,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    metalness: 0.4,
    roughness: 0.1,
    transparent: true,
    opacity: 0.45,
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xfde68a,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });

  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // Mode 1: Architectural Chandelier Pavilion
  const pavilionGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.9, 0.14, 32), goldMat);
  basePlate.position.y = -1.15;
  pavilionGroup.add(basePlate);

  const domeRoof = new THREE.Mesh(new THREE.ConeGeometry(1.85, 0.85, 32, 1, true), wireMat);
  domeRoof.position.y = 1.25;
  pavilionGroup.add(domeRoof);

  // 8 Architectural Columns
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.1, 16), goldMat);
    pillar.position.set(Math.cos(angle) * 1.45, -0.05, Math.sin(angle) * 1.45);
    pavilionGroup.add(pillar);
  }

  // Hanging Chandelier Crystal
  const chandelier = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), glassMat);
  chandelier.position.y = 0.1;
  pavilionGroup.add(chandelier);

  // Mode 2: Royal Crown Monolith
  const crownGroup = new THREE.Group();
  const coreOcta = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), goldMat);
  const cageIcosa = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), wireMat);
  const halo1 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.03, 16, 100), goldMat);
  halo1.rotation.x = Math.PI / 3;
  crownGroup.add(coreOcta, cageIcosa, halo1);
  crownGroup.visible = false;

  // Mode 3: Celestial Gyroscope
  const celestialGroup = new THREE.Group();
  const sunCore = new THREE.Mesh(new THREE.SphereGeometry(0.75, 32, 32), goldMat);
  const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.04, 16, 100), goldMat);
  const gyro2 = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.035, 16, 100), glassMat);
  const gyro3 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.03, 16, 100), goldMat);
  gyro2.rotation.x = Math.PI / 2.5;
  gyro3.rotation.y = Math.PI / 3;
  celestialGroup.add(sunCore, gyro1, gyro2, gyro3);
  celestialGroup.visible = false;

  mainGroup.add(pavilionGroup, crownGroup, celestialGroup);

  // Ambient Gold Dust Particles
  const particlesGeo = new THREE.BufferGeometry();
  const count = 110;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 7.5;
  }
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particlesGeo,
    new THREE.PointsMaterial({ color: 0xf5b942, size: 0.045 })
  );
  scene.add(particles);

  // Switch 3D Modes
  const modeBtns = document.querySelectorAll('.webgl-mode-btn');
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset['3dmode'];
      pavilionGroup.visible = mode === 'pavilion';
      crownGroup.visible = mode === 'crown';
      celestialGroup.visible = mode === 'celestial';
    });
  });

  // Drag Rotation
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    mainGroup.rotation.y += dx * 0.01;
    mainGroup.rotation.x += dy * 0.01;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  function animate() {
    requestAnimationFrame(animate);
    if (!isDragging) {
      mainGroup.rotation.y += 0.0055;
    }
    chandelier.rotation.y -= 0.012;
    gyro1.rotation.x += 0.01;
    gyro2.rotation.y += 0.012;
    gyro3.rotation.z -= 0.009;
    particles.rotation.y += 0.0015;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });
})();

// ===== 7. INTERACTIVE SUITE MOOD & INTERIOR STUDIO =====
(function initSuiteCustomizer() {
  const customizerImg = document.getElementById('customizerImg');
  const lightingTintLayer = document.getElementById('lightingTintLayer');
  const activeSuiteBadge = document.getElementById('activeSuiteBadge');
  const activeLightingBadge = document.getElementById('activeLightingBadge');
  const customizerTitle = document.getElementById('customizerTitle');
  const customizerDesc = document.getElementById('customizerDesc');
  const customizerRateText = document.getElementById('customizerRateText');

  if (!customizerImg) return;

  const suitesInfo = {
    imperial: {
      name: 'Imperial Gold Suite',
      rate: 340,
      img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1100&q=85',
    },
    obsidian: {
      name: 'Obsidian Sky Penthouse',
      rate: 520,
      img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1100&q=85',
    },
    azure: {
      name: 'Azure Lagoon Villa',
      rate: 410,
      img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1100&q=85',
    },
  };

  const lightScenes = {
    amber: {
      label: 'Royal Amber',
      desc: '2700K warm architectural cove lighting with automated sheer drapes.',
      gradient: 'radial-gradient(circle at top right, rgba(245, 185, 66, 0.34), transparent 72%)',
    },
    sapphire: {
      label: 'Midnight Sapphire',
      desc: 'Cool celestial blue glass tint calibrated for deep relaxation & stargazing.',
      gradient: 'radial-gradient(circle at top right, rgba(56, 189, 248, 0.36), transparent 72%)',
    },
    emerald: {
      label: 'Emerald Zen',
      desc: 'Biophilic forest luminescence paired with aromatherapy mist diffusion.',
      gradient: 'radial-gradient(circle at top right, rgba(52, 211, 153, 0.34), transparent 72%)',
    },
    crimson: {
      label: 'Velvet Sunset',
      desc: 'Warm dusk rose-gold ambiance tailored for private evening dining.',
      gradient: 'radial-gradient(circle at top right, rgba(251, 113, 133, 0.35), transparent 72%)',
    },
  };

  let currentSuiteKey = 'imperial';
  let currentLightKey = 'amber';

  function refreshCustomizer() {
    const suite = suitesInfo[currentSuiteKey];
    const light = lightScenes[currentLightKey];

    let addonTotal = 0;
    document.querySelectorAll('.suite-addon:checked').forEach((box) => {
      addonTotal += Number(box.value) || 0;
    });

    activeSuiteBadge.textContent = suite.name;
    activeLightingBadge.textContent = `Ambient: ${light.label}`;
    customizerTitle.textContent = `${suite.name} — ${light.label}`;
    customizerDesc.textContent = light.desc;
    lightingTintLayer.style.background = light.gradient;
    customizerRateText.textContent = `$${suite.rate + addonTotal}`;
  }

  document.querySelectorAll('#suiteSelectorGroup .select-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#suiteSelectorGroup .select-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentSuiteKey = btn.dataset.suite;

      customizerImg.style.opacity = '0.35';
      setTimeout(() => {
        customizerImg.src = suitesInfo[currentSuiteKey].img;
        customizerImg.style.opacity = '1';
      }, 160);

      refreshCustomizer();
    });
  });

  document.querySelectorAll('#lightingSelectorGroup .swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#lightingSelectorGroup .swatch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentLightKey = btn.dataset.light;
      refreshCustomizer();
    });
  });

  document.querySelectorAll('.suite-addon').forEach((checkbox) => {
    checkbox.addEventListener('change', refreshCustomizer);
  });
})();

// ===== 8. INTERACTIVE 360° VIRTUAL PANORAMA VIEWER =====
(function init360Panorama() {
  const canvas = document.getElementById('panoramaCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(72, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(0, 0, 0.1);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');

  const panoImages = {
    atrium: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85',
    rooftop: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1600&q=85',
    pool: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
  };

  const sphereGeo = new THREE.SphereGeometry(50, 60, 40);
  sphereGeo.scale(-1, 1, 1);

  const sphereMat = new THREE.MeshBasicMaterial({
    map: loader.load(panoImages.atrium),
  });
  const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(sphereMesh);

  let lon = 0;
  let lat = 0;
  let isUserInteracting = false;
  let onPointerDownX = 0;
  let onPointerDownY = 0;
  let onPointerDownLon = 0;
  let onPointerDownLat = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isUserInteracting = true;
    onPointerDownX = e.clientX;
    onPointerDownY = e.clientY;
    onPointerDownLon = lon;
    onPointerDownLat = lat;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isUserInteracting) return;
    lon = (onPointerDownX - e.clientX) * 0.18 + onPointerDownLon;
    lat = (e.clientY - onPointerDownY) * 0.18 + onPointerDownLat;
  });

  window.addEventListener('pointerup', () => {
    isUserInteracting = false;
  });

  const panoTabs = document.querySelectorAll('.pano-tab');
  function switchPano(key) {
    if (!panoImages[key]) return;
    sphereMat.map = loader.load(panoImages[key]);
    sphereMat.needsUpdate = true;
    panoTabs.forEach((t) => t.classList.toggle('active', t.dataset.pano === key));
  }

  panoTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchPano(tab.dataset.pano));
  });

  document.getElementById('open360HeroBtn')?.addEventListener('click', () => {
    document.getElementById('panorama-section').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.btn-icon-360').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.panoTarget || 'atrium';
      switchPano(target);
      document.getElementById('panorama-section').scrollIntoView({ behavior: 'smooth' });
    });
  });

  function animatePano() {
    requestAnimationFrame(animatePano);
    if (!isUserInteracting) {
      lon += 0.06;
    }
    lat = Math.max(-45, Math.min(45, lat));
    const phi = THREE.MathUtils.degToRad(90 - lat);
    const theta = THREE.MathUtils.degToRad(lon);

    const target = new THREE.Vector3(
      50 * Math.sin(phi) * Math.cos(theta),
      50 * Math.cos(phi),
      50 * Math.sin(phi) * Math.sin(theta)
    );
    camera.lookAt(target);
    renderer.render(scene, camera);
  }
  animatePano();

  window.addEventListener('resize', () => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });
})();

// ===== 9. SIGNATURE TASTING MENU FILTER & PRE-ORDER =====
let selectedDishes = [];
let menuAddonAmount = 0;

const selectedDishesList = document.getElementById('selectedDishesList');
const menuAddonTotal = document.getElementById('menuAddonTotal');

document.querySelectorAll('.menu-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.course;

    document.querySelectorAll('.menu-card').forEach((card) => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

document.querySelectorAll('.btn-add-dish').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dishName = btn.dataset.dish;
    const dishPrice = Number(btn.dataset.price) || 0;

    const existingIndex = selectedDishes.findIndex((d) => d.name === dishName);
    if (existingIndex > -1) {
      selectedDishes.splice(existingIndex, 1);
      btn.classList.remove('added');
      btn.innerHTML = `<i class="fa-solid fa-plus"></i> Add`;
    } else {
      selectedDishes.push({ name: dishName, price: dishPrice });
      btn.classList.add('added');
      btn.innerHTML = `<i class="fa-solid fa-check"></i> Added`;
    }

    menuAddonAmount = selectedDishes.reduce((sum, item) => sum + item.price, 0);
    selectedDishesList.textContent =
      selectedDishes.length > 0 ? selectedDishes.map((d) => d.name).join(', ') : 'None';
    menuAddonTotal.textContent = `$${menuAddonAmount}`;

    updateSummary();
  });
});

// ===== 10. LIVE ZONE IMAGE PREVIEW & PRICING =====
const zoneSelect = document.getElementById('zoneSelect');
const zonePreviewImg = document.getElementById('zonePreviewImg');
const zonePreviewTag = document.getElementById('zonePreviewTag');
const zonePreviewTitle = document.getElementById('zonePreviewTitle');
const zonePreviewDesc = document.getElementById('zonePreviewDesc');

const zoneData = {
  'Rooftop Sky Deck': {
    price: 50,
    tag: '360° OPEN SKY VIEW',
    title: 'Rooftop Sky Deck',
    desc: 'Elevated open-air dining with live acoustic music & city lights.',
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85',
  },
  'Royal Indoor Atrium': {
    price: 40,
    tag: 'CHANDELIER LOUNGE',
    title: 'Royal Indoor Atrium',
    desc: 'Velvet booths under warm architectural glass domes and fine wine service.',
    img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85',
  },
  'Poolside Cabana': {
    price: 65,
    tag: 'PRIVATE WATERFRONT',
    title: 'Poolside Cabana',
    desc: 'Exclusive candlelit cabanas beside the illuminated infinity lagoon.',
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85',
  },
};

function updateZonePreview() {
  const info = zoneData[zoneSelect.value];
  if (!info) return;

  zonePreviewImg.style.opacity = '0.3';
  setTimeout(() => {
    zonePreviewImg.src = info.img;
    zonePreviewTag.textContent = info.tag;
    zonePreviewTitle.textContent = info.title;
    zonePreviewDesc.textContent = info.desc;
    zonePreviewImg.style.opacity = '1';
  }, 180);

  updateSummary();
}
zoneSelect.addEventListener('change', updateZonePreview);

// ===== 11. ISOMETRIC 3D FLOOR PLAN & SEAT BOOKING =====
const seatsGrid = document.getElementById('seatsGrid');
const selectedSeatsText = document.getElementById('selectedSeatsText');
const totalPriceText = document.getElementById('totalPriceText');
const bookingDateInput = document.getElementById('bookingDate');
const isoFloorPlane = document.getElementById('isoFloorPlane');
const toggleIsoViewBtn = document.getElementById('toggleIsoViewBtn');

bookingDateInput.valueAsDate = new Date();

toggleIsoViewBtn.addEventListener('click', () => {
  isoFloorPlane.classList.toggle('is-3d');
  const is3D = isoFloorPlane.classList.contains('is-3d');
  toggleIsoViewBtn.querySelector('span').textContent = is3D
    ? '3D Isometric: ON'
    : 'Top-Down View';
});

const totalSeats = [
  { id: 'POD-01', occupied: false },
  { id: 'POD-02', occupied: true },
  { id: 'POD-03', occupied: false },
  { id: 'POD-04', occupied: false },
  { id: 'POD-05', occupied: false },
  { id: 'POD-06', occupied: false },
  { id: 'POD-07', occupied: true },
  { id: 'POD-08', occupied: false },
  { id: 'VIP-01', occupied: false },
  { id: 'VIP-02', occupied: true },
  { id: 'VIP-03', occupied: false },
  { id: 'VIP-04', occupied: false },
];

let selectedSeats = [];

function renderSeats() {
  seatsGrid.innerHTML = '';
  totalSeats.forEach((seat) => {
    const seatEl = document.createElement('div');
    seatEl.classList.add('seat');
    if (seat.occupied) seatEl.classList.add('occupied');
    if (selectedSeats.includes(seat.id)) seatEl.classList.add('selected');

    seatEl.innerHTML = `<i class="fa-solid fa-couch"></i><br>${seat.id}`;

    seatEl.addEventListener('click', () => {
      if (seat.occupied) return;

      if (selectedSeats.includes(seat.id)) {
        selectedSeats = selectedSeats.filter((item) => item !== seat.id);
        playLuxuryTone(420, 'sine', 0.1, 0.05);
      } else {
        selectedSeats.push(seat.id);
        playLuxuryTone(740, 'sine', 0.14, 0.07);
      }
      renderSeats();
      updateSummary();
    });

    seatsGrid.appendChild(seatEl);
  });
}

function updateSummary() {
  const pricePerPod = zoneData[zoneSelect.value]?.price || 50;
  const podsTotal = selectedSeats.length * pricePerPod;
  const grandTotal = podsTotal + menuAddonAmount;

  selectedSeatsText.textContent =
    selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None';
  totalPriceText.textContent = `$${grandTotal}`;
}

renderSeats();

// ===== 12. 3D VIP DIGITAL PASS GENERATOR =====
const bookingForm = document.getElementById('bookingForm');
const confirmModal = document.getElementById('confirmModal');
const modalDetails = document.getElementById('modalDetails');
const passIdText = document.getElementById('passIdText');
const closeModalBtn = document.getElementById('closeModalBtn');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (selectedSeats.length === 0) {
    alert('Please select at least one 3D pod on the floor map first!');
    return;
  }

  playLuxuryTone(880, 'triangle', 0.25, 0.09);

  const name = document.getElementById('guestName').value;
  const date = bookingDateInput.value;
  const time = document.getElementById('bookingTime').value;
  const zone = zoneSelect.value;
  const grandTotal = totalPriceText.textContent;
  const randomPassId = `#AUR-${Math.floor(1000 + Math.random() * 9000)}`;
  const dishesSummary =
    selectedDishes.length > 0 ? selectedDishes.map((d) => d.name).join(', ') : 'À La Carte';

  passIdText.textContent = randomPassId;

  modalDetails.innerHTML = `
    <div class="pass-field full">
      <span>VIP Guest Name</span>
      <strong>${name}</strong>
    </div>
    <div class="pass-field full">
      <span>Experience Zone</span>
      <strong>${zone}</strong>
    </div>
    <div class="pass-field">
      <span>Date & Time</span>
      <strong>${date} • ${time}</strong>
    </div>
    <div class="pass-field">
      <span>Reserved Pods</span>
      <strong>${selectedSeats.join(', ')}</strong>
    </div>
    <div class="pass-field full">
      <span>Tasting Menu Pre-Order</span>
      <strong>${dishesSummary}</strong>
    </div>
    <div class="pass-field full">
      <span>Total Grand Amount</span>
      <strong style="color: var(--accent); font-size: 1.15rem;">${grandTotal}</strong>
    </div>
  `;

  totalSeats.forEach((seat) => {
    if (selectedSeats.includes(seat.id)) {
      seat.occupied = true;
    }
  });

  selectedSeats = [];
  selectedDishes = [];
  menuAddonAmount = 0;
  selectedDishesList.textContent = 'None';
  menuAddonTotal.textContent = '$0';
  document.querySelectorAll('.btn-add-dish').forEach((btn) => {
    btn.classList.remove('added');
    btn.innerHTML = `<i class="fa-solid fa-plus"></i> Add`;
  });

  renderSeats();
  updateSummary();
  bookingForm.reset();
  bookingDateInput.valueAsDate = new Date();
  updateZonePreview();

  confirmModal.classList.add('active');
});

closeModalBtn.addEventListener('click', () => {
  confirmModal.classList.remove('active');
});

confirmModal.addEventListener('click', (e) => {
  if (e.target === confirmModal) {
    confirmModal.classList.remove('active');
  }
});