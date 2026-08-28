/**
 * BIG BANG 3D STUDIO — NEXT-GEN THREE.JS INTERACTIVE 3D LAB
 * Author: Meet Ajay Deogirkar (+91 8261853124)
 * Course: Digital Marketing Strategy & E-Commerce Management (TAE-I)
 */

let scene, camera, renderer, controls;
let phoneGroup, screenMesh, chassisMesh, backMesh, cameraModuleGroup, chipMesh, vaporMesh;
let particlesMesh, pointLightGold, pointLightCyan, ambientLight;
let currentViewMode = "standard"; // "standard", "exploded", "xray"
let isAutoRotating = true;
let isWireframeActive = false;
let animationFrameId;

// Smartphone Base Pricing Map
const SMARTPHONE_PRICING_MAP = {
  "iphone-16-pro-max": { name: "Apple iPhone 16 Pro Max", basePrice: 144900 },
  "samsung-s24-ultra": { name: "Samsung Galaxy S24 Ultra", basePrice: 129999 },
  "pixel-9-pro-xl": { name: "Google Pixel 9 Pro XL", basePrice: 124999 },
  "oneplus-12": { name: "OnePlus 12 (5G)", basePrice: 64999 },
  "xiaomi-14-ultra": { name: "Xiaomi 14 Ultra", basePrice: 99999 },
  "nothing-phone-2": { name: "Nothing Phone (2)", basePrice: 39999 },
  "vivo-x100-pro": { name: "Vivo X100 Pro", basePrice: 89999 },
  "samsung-z-fold-6": { name: "Samsung Galaxy Z Fold6", basePrice: 164999 }
};

const COLOR_PALETTES = {
  desert: { hex: 0xC49F75, name: "DESERT TITANIUM", glow: "rgba(245, 158, 11, 0.4)", text: "Grade 5 Titanium • A18 Pro 3nm • Ceramic Shield 2.0" },
  natural: { hex: 0x94A3B8, name: "NATURAL TITANIUM", glow: "rgba(148, 163, 184, 0.4)", text: "Aerospace Microblasted Finish • 6.9\" Super Retina XDR" },
  white: { hex: 0xE2E8F0, name: "WHITE TITANIUM", glow: "rgba(255, 255, 255, 0.5)", text: "Pristine Ceramic Reflection • Grade 5 Titanium Edges" },
  black: { hex: 0x1E293B, name: "BLACK TITANIUM", glow: "rgba(30, 41, 59, 0.6)", text: "Stealth PVD Titanium Coating • Anti-Reflective Glass" },
  emerald: { hex: 0x059669, name: "CYBER EMERALD", glow: "rgba(16, 185, 129, 0.5)", text: "Limited Edition Anodized Titanium • VIP Privilege Allocation" }
};

// =============================================================================
// 1. INITIALIZATION ON DOM READY
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  init3DScene();
  initFormPricing();
  setupEventListeners();
  animate3D();
});

// =============================================================================
// 2. THREE.JS 3D SCENE & PROCEDURAL MESH ASSEMBLY
// =============================================================================
function init3DScene() {
  const container = document.getElementById("canvas3d-container");
  const canvas = document.getElementById("studio-webgl-canvas");
  if (!container || !canvas || typeof THREE === "undefined") return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  // Scene
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05070D, 0.02);

  // Camera
  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 0, 18);

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  // OrbitControls
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxDistance = 35;
  controls.minDistance = 6;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.5;

  // Lighting Setup
  ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambientLight);

  pointLightGold = new THREE.PointLight(0xF59E0B, 2.5, 50);
  pointLightGold.position.set(12, 14, 15);
  scene.add(pointLightGold);

  pointLightCyan = new THREE.PointLight(0x38BDF8, 2.2, 50);
  pointLightCyan.position.set(-14, -12, 12);
  scene.add(pointLightCyan);

  const backLight = new THREE.DirectionalLight(0xffffff, 1.2);
  backLight.position.set(0, 10, -15);
  scene.add(backLight);

  // Build Procedural 3D Phone Model
  buildProceduralPhone();

  // Build Dynamic Background Particle Galaxy
  buildParticleGalaxy();

  // Resize Handling
  window.addEventListener("resize", onWindowResize);
}

function buildProceduralPhone() {
  phoneGroup = new THREE.Group();
  scene.add(phoneGroup);

  const phoneW = 5.6;
  const phoneH = 11.2;
  const phoneD = 0.55;
  const cornerRadius = 0.7;

  // 1. Titanium Chassis Subframe
  const chassisGeo = createRoundedBoxGeometry(phoneW, phoneH, phoneD, cornerRadius, 16);
  const chassisMat = new THREE.MeshStandardMaterial({
    color: COLOR_PALETTES.desert.hex,
    metalness: 0.92,
    roughness: 0.22,
    envMapIntensity: 1.5
  });
  chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
  chassisMesh.name = "chassis";
  phoneGroup.add(chassisMesh);

  // 2. Front Super Retina XDR Ceramic Shield OLED Display
  const screenGeo = new THREE.PlaneGeometry(phoneW - 0.25, phoneH - 0.3);
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x070A12,
    metalness: 0.85,
    roughness: 0.1,
    emissive: 0x0A0F1D,
    emissiveIntensity: 0.4
  });
  screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = (phoneD / 2) + 0.01;
  screenMesh.name = "screen";
  phoneGroup.add(screenMesh);

  // 2.1 Dynamic Island Cutout on Screen
  const islandGeo = new THREE.PlaneGeometry(1.4, 0.38);
  const islandMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
  const islandMesh = new THREE.Mesh(islandGeo, islandMat);
  islandMesh.position.set(0, (phoneH / 2) - 0.9, (phoneD / 2) + 0.02);
  phoneGroup.add(islandMesh);

  // 3. Back Matte Frosted Glass Plate
  const backGeo = new THREE.PlaneGeometry(phoneW - 0.1, phoneH - 0.1);
  const backMat = new THREE.MeshStandardMaterial({
    color: COLOR_PALETTES.desert.hex,
    metalness: 0.5,
    roughness: 0.35,
    transparent: true,
    opacity: 0.95
  });
  backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.rotation.y = Math.PI;
  backMesh.position.z = -(phoneD / 2) - 0.01;
  backMesh.name = "backplate";
  phoneGroup.add(backMesh);

  // 3.1 Apple Logo on Back
  const logoGeo = new THREE.CircleGeometry(0.5, 32);
  const logoMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, metalness: 0.9, roughness: 0.1 });
  const logoMesh = new THREE.Mesh(logoGeo, logoMat);
  logoMesh.rotation.y = Math.PI;
  logoMesh.position.set(0, 0.4, -(phoneD / 2) - 0.02);
  phoneGroup.add(logoMesh);

  // 4. Triple 48MP Sapphire Camera Module Plate
  cameraModuleGroup = new THREE.Group();
  cameraModuleGroup.position.set(-1.3, 3.3, -(phoneD / 2) - 0.1);

  const bumpGeo = createRoundedBoxGeometry(2.4, 2.6, 0.25, 0.4, 8);
  const bumpMat = new THREE.MeshStandardMaterial({
    color: COLOR_PALETTES.desert.hex,
    metalness: 0.85,
    roughness: 0.25
  });
  const bumpMesh = new THREE.Mesh(bumpGeo, bumpMat);
  cameraModuleGroup.add(bumpMesh);

  // Triple Lenses
  const lensPositions = [
    { x: -0.55, y: 0.65 },
    { x: 0.55, y: 0.65 },
    { x: -0.55, y: -0.65 }
  ];

  lensPositions.forEach((pos) => {
    // Sapphire Metal Ring
    const ringGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.22, 32);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xD4D4D8, metalness: 0.95, roughness: 0.1 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(pos.x, pos.y, -0.15);
    cameraModuleGroup.add(ringMesh);

    // Optical Lens Glass
    const lensGlassGeo = new THREE.SphereGeometry(0.36, 32, 16);
    const lensGlassMat = new THREE.MeshStandardMaterial({
      color: 0x06B6D4,
      metalness: 0.9,
      roughness: 0.05,
      emissive: 0x083344,
      emissiveIntensity: 0.6
    });
    const lensGlassMesh = new THREE.Mesh(lensGlassGeo, lensGlassMat);
    lensGlassMesh.position.set(pos.x, pos.y, -0.2);
    cameraModuleGroup.add(lensGlassMesh);
  });

  phoneGroup.add(cameraModuleGroup);

  // 5. Tactical Camera Control Sapphire Button on Frame Edge
  const camBtnGeo = createRoundedBoxGeometry(0.12, 1.2, 0.15, 0.04, 4);
  const camBtnMat = new THREE.MeshStandardMaterial({ color: 0x0284C7, metalness: 0.9, roughness: 0.1 });
  const camBtnMesh = new THREE.Mesh(camBtnGeo, camBtnMat);
  camBtnMesh.position.set((phoneW / 2) + 0.04, -1.8, 0);
  phoneGroup.add(camBtnMesh);

  // 6. Internal A18 Pro 3nm Silicon Microchip (Visible in Exploded/X-Ray Mode)
  const chipGeo = new THREE.BoxGeometry(1.6, 1.6, 0.15);
  const chipMat = new THREE.MeshStandardMaterial({
    color: 0x1E293B,
    metalness: 0.9,
    roughness: 0.2,
    emissive: 0xF59E0B,
    emissiveIntensity: 0.7
  });
  chipMesh = new THREE.Mesh(chipGeo, chipMat);
  chipMesh.position.set(0, 0.8, 0);
  chipMesh.visible = false;
  chipMesh.name = "a18chip";
  phoneGroup.add(chipMesh);

  // 7. Internal Vapor Chamber Copper Cooling Plate
  const vaporGeo = new THREE.PlaneGeometry(phoneW - 1.2, phoneH - 3.5);
  const vaporMat = new THREE.MeshStandardMaterial({
    color: 0xB45309,
    metalness: 0.95,
    roughness: 0.3
  });
  vaporMesh = new THREE.Mesh(vaporGeo, vaporMat);
  vaporMesh.position.set(0, -0.5, 0.05);
  vaporMesh.visible = false;
  vaporMesh.name = "vaporchamber";
  phoneGroup.add(vaporMesh);
}

function buildParticleGalaxy() {
  const count = 1200;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const colorGold = new THREE.Color(0xF59E0B);
  const colorCyan = new THREE.Color(0x38BDF8);

  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 60;
    positions[i + 1] = (Math.random() - 0.5) * 60;
    positions[i + 2] = (Math.random() - 0.5) * 50;

    const mixed = Math.random() > 0.5 ? colorGold : colorCyan;
    colors[i] = mixed.r;
    colors[i + 1] = mixed.g;
    colors[i + 2] = mixed.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.28,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending
  });

  particlesMesh = new THREE.Points(geometry, material);
  scene.add(particlesMesh);
}

// Custom Helper for Curved Rounded Boxes
function createRoundedBoxGeometry(width, height, depth, radius, smoothness) {
  return new THREE.BoxGeometry(width, height, depth, smoothness, smoothness, smoothness);
}

// =============================================================================
// 3. 3D INTERACTIVE VIEW MODES (STANDARD, EXPLODED, X-RAY)
// =============================================================================
window.set3DViewMode = function(mode) {
  currentViewMode = mode;

  document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
  const activeBtn = document.getElementById(`btn-mode-${mode}`);
  if (activeBtn) activeBtn.classList.add("active");

  if (typeof gsap === "undefined") return;

  if (mode === "exploded") {
    // Reveal internals & smoothly float components apart along Z-axis
    if (chipMesh) chipMesh.visible = true;
    if (vaporMesh) vaporMesh.visible = true;

    gsap.to(screenMesh.position, { z: 2.8, duration: 1.2, ease: "power3.out" });
    gsap.to(vaporMesh.position, { z: 1.4, duration: 1.2, ease: "power3.out" });
    gsap.to(chipMesh.position, { z: 0.6, duration: 1.2, ease: "power3.out" });
    gsap.to(chassisMesh.position, { z: 0, duration: 1.2, ease: "power3.out" });
    gsap.to(backMesh.position, { z: -2.8, duration: 1.2, ease: "power3.out" });
    gsap.to(cameraModuleGroup.position, { z: -3.8, duration: 1.2, ease: "power3.out" });

    showToast("3D Exploded View Activated: A18 Pro 3nm Silicon & Vapor Chamber Revealed.");
  } else if (mode === "xray") {
    // Cyber Wireframe X-Ray
    if (chipMesh) chipMesh.visible = true;
    if (vaporMesh) vaporMesh.visible = true;

    phoneGroup.traverse(child => {
      if (child.isMesh && child.material) {
        child.material.wireframe = true;
      }
    });

    gsap.to(screenMesh.position, { z: 0.3, duration: 0.8 });
    gsap.to(vaporMesh.position, { z: 0.1, duration: 0.8 });
    gsap.to(chipMesh.position, { z: 0, duration: 0.8 });
    gsap.to(backMesh.position, { z: -0.3, duration: 0.8 });
    gsap.to(cameraModuleGroup.position, { z: -0.4, duration: 0.8 });

    showToast("Cyber X-Ray Wireframe Mode Activated.");
  } else {
    // Standard Showroom Assembly
    phoneGroup.traverse(child => {
      if (child.isMesh && child.material) {
        child.material.wireframe = false;
      }
    });

    gsap.to(screenMesh.position, { z: 0.285, duration: 0.9, ease: "power2.inOut" });
    gsap.to(vaporMesh.position, { z: 0.05, duration: 0.9, ease: "power2.inOut" });
    gsap.to(chipMesh.position, { z: 0, duration: 0.9, ease: "power2.inOut", onComplete: () => {
      if (chipMesh) chipMesh.visible = false;
      if (vaporMesh) vaporMesh.visible = false;
    }});
    gsap.to(backMesh.position, { z: -0.285, duration: 0.9, ease: "power2.inOut" });
    gsap.to(cameraModuleGroup.position, { z: -0.38, duration: 0.9, ease: "power2.inOut" });

    showToast("Standard Showroom View Restored.");
  }
};

// =============================================================================
// 4. 3D COLOR FINISH CUSTOMIZER
// =============================================================================
window.set3DTitaniumColor = function(colorKey, btn) {
  const palette = COLOR_PALETTES[colorKey];
  if (!palette) return;

  document.querySelectorAll(".swatch-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  if (chassisMesh && chassisMesh.material) {
    gsap.to(chassisMesh.material.color, {
      r: (palette.hex >> 16 & 255) / 255,
      g: (palette.hex >> 8 & 255) / 255,
      b: (palette.hex & 255) / 255,
      duration: 0.6
    });
  }

  if (backMesh && backMesh.material) {
    gsap.to(backMesh.material.color, {
      r: (palette.hex >> 16 & 255) / 255,
      g: (palette.hex >> 8 & 255) / 255,
      b: (palette.hex & 255) / 255,
      duration: 0.6
    });
  }

  // Update HUD text
  const hudName = document.getElementById("hud-finish-name");
  if (hudName) {
    hudName.textContent = palette.name;
    hudName.style.textShadow = `0 0 20px ${palette.glow}`;
  }

  // Update Form Choice
  const colorChoiceSelect = document.getElementById("form-color-choice");
  if (colorChoiceSelect) {
    const formatted = palette.name.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    colorChoiceSelect.value = formatted;
  }

  showToast(`Titanium Finish Updated: ${palette.name}`);
};

// =============================================================================
// 5. 3D LIGHTING ENVIRONMENT PRESETS
// =============================================================================
window.set3DLighting = function(preset, btn) {
  document.querySelectorAll(".light-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  if (preset === "gold") {
    gsap.to(pointLightGold.color, { r: 1, g: 0.62, b: 0.04, duration: 0.6 });
    gsap.to(pointLightCyan.color, { r: 0.22, g: 0.74, b: 0.97, duration: 0.6 });
    pointLightGold.intensity = 2.5;
  } else if (preset === "cyber") {
    gsap.to(pointLightGold.color, { r: 0.02, g: 0.71, b: 0.89, duration: 0.6 });
    gsap.to(pointLightCyan.color, { r: 0.93, g: 0.28, b: 0.6, duration: 0.6 });
    pointLightGold.intensity = 3.0;
  } else {
    gsap.to(pointLightGold.color, { r: 1, g: 1, b: 1, duration: 0.6 });
    gsap.to(pointLightCyan.color, { r: 0.85, g: 0.85, b: 0.9, duration: 0.6 });
    pointLightGold.intensity = 2.0;
  }
};

// =============================================================================
// 6. 3D ORBITAL & CAMERA ANIMATION CONTROLS
// =============================================================================
window.toggle3DAutoRotate = function() {
  isAutoRotating = !isAutoRotating;
  controls.autoRotate = isAutoRotating;
  const btnText = document.getElementById("spin-btn-text");
  if (btnText) btnText.textContent = isAutoRotating ? "Pause Auto-Rotate" : "Resume Auto-Rotate";
  showToast(isAutoRotating ? "360° Auto-rotation resumed." : "Auto-rotation paused.");
};

window.reset3DCamera = function() {
  gsap.to(camera.position, { x: 0, y: 0, z: 18, duration: 1.0, ease: "power2.out" });
  gsap.to(phoneGroup.rotation, { x: 0, y: 0, z: 0, duration: 1.0, ease: "power2.out" });
  controls.target.set(0, 0, 0);
  showToast("Camera perspective reset to center.");
};

window.toggle3DWireframe = function() {
  isWireframeActive = !isWireframeActive;
  phoneGroup.traverse(child => {
    if (child.isMesh && child.material) {
      child.material.wireframe = isWireframeActive;
    }
  });
  showToast(`Wireframe mesh: ${isWireframeActive ? 'ON' : 'OFF'}`);
};

// =============================================================================
// 7. VIP BOOKING & LEAD GENERATION FORM CONTROLLER ("BUILDING FORM STARTING")
// =============================================================================
window.toggleVipForm = function() {
  const drawer = document.getElementById("vip-form-drawer");
  if (!drawer) return;
  drawer.classList.toggle("closed");
};

function initFormPricing() {
  recalculateFormPricing();
}

window.recalculateFormPricing = function() {
  const phoneSelect = document.getElementById("form-phone-model");
  const storageSelect = document.getElementById("form-storage-tier");

  const netPriceEl = document.getElementById("summary-net-price");
  const gstTaxEl = document.getElementById("summary-gst-tax");
  const totalPayableEl = document.getElementById("summary-total-payable");
  const emiTextEl = document.getElementById("summary-emi-text");

  if (!phoneSelect || !storageSelect) return;

  const phoneKey = phoneSelect.value;
  const phoneData = SMARTPHONE_PRICING_MAP[phoneKey] || SMARTPHONE_PRICING_MAP["iphone-16-pro-max"];

  let basePrice = phoneData.basePrice;
  if (storageSelect.value === "512gb") basePrice += 20000;
  else if (storageSelect.value === "1tb") basePrice += 40000;

  const netPrice = Math.round(basePrice / 1.18);
  const gstTax = basePrice - netPrice;
  const emiPerMonth = Math.round(basePrice / 24);

  if (netPriceEl) netPriceEl.textContent = `₹${netPrice.toLocaleString('en-IN')}`;
  if (gstTaxEl) gstTaxEl.textContent = `+₹${gstTax.toLocaleString('en-IN')}`;
  if (totalPayableEl) totalPayableEl.textContent = `₹${basePrice.toLocaleString('en-IN')}`;
  if (emiTextEl) {
    emiTextEl.innerHTML = `<i class="fa-solid fa-credit-card"></i> 0% No-Cost EMI: <strong>₹${emiPerMonth.toLocaleString('en-IN')}/mo</strong> for 24 months`;
  }
};

window.handleVipFormSubmit = function(event) {
  event.preventDefault();

  const phoneSelect = document.getElementById("form-phone-model");
  const storageSelect = document.getElementById("form-storage-tier");
  const colorSelect = document.getElementById("form-color-choice");
  const loungeSelect = document.getElementById("form-lounge-city");
  const nameInput = document.getElementById("form-client-name");
  const phoneInput = document.getElementById("form-client-phone");
  const totalPayableEl = document.getElementById("summary-total-payable");

  const clientName = nameInput ? nameInput.value.trim() : "VIP Client";
  const clientPhone = phoneInput ? phoneInput.value.trim() : "N/A";
  const selectedPhone = phoneSelect ? phoneSelect.options[phoneSelect.selectedIndex].text : "iPhone 16 Pro Max";
  const storage = storageSelect ? storageSelect.value.toUpperCase() : "256GB";
  const color = colorSelect ? colorSelect.value : "Desert Titanium";
  const lounge = loungeSelect ? loungeSelect.value : "Mumbai BKC Flagship";
  const total = totalPayableEl ? totalPayableEl.textContent : "₹1,44,900";

  const message = `👑 *BIG BANG 3D VIP RESERVATION*\n\n` +
    `*Lead Strategist:* Meet Ajay Deogirkar\n` +
    `*Client Name:* ${clientName}\n` +
    `*Client Contact:* ${clientPhone}\n` +
    `*Device Selected:* ${selectedPhone}\n` +
    `*Configuration:* ${storage} • ${color}\n` +
    `*VIP Lounge / City:* ${lounge}\n` +
    `*Total Gross Value:* ${total} (Incl. 18% GST)\n\n` +
    `_Kindly confirm my 30-minute private unboxing slot & white-glove data migration concierge._`;

  showToast("Reservation Generated! Routing to WhatsApp Concierge...");

  setTimeout(() => {
    window.open(`https://wa.me/918261853124?text=${encodeURIComponent(message)}`, "_blank");
  }, 600);
};

// =============================================================================
// 8. ANIMATION LOOP & RESIZE HANDLER
// =============================================================================
function animate3D() {
  animationFrameId = requestAnimationFrame(animate3D);

  controls.update();

  if (particlesMesh) {
    particlesMesh.rotation.y += 0.0008;
    particlesMesh.rotation.x += 0.0004;
  }

  renderer.render(scene, camera);
}

function onWindowResize() {
  const container = document.getElementById("canvas3d-container");
  if (!container || !camera || !renderer) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function setupEventListeners() {
  // Key shortcut to toggle form
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const drawer = document.getElementById("vip-form-drawer");
      if (drawer && !drawer.classList.contains("closed")) {
        drawer.classList.add("closed");
      }
    }
  });
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-cube" style="color: var(--accent-cyan);"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
