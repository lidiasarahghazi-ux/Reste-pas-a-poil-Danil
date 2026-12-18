// 1. Dictionnaire du personnage (Danil uniquement, 3 catégories et noms pour chaque choix)
const charactersByName = {
  danil: {
    displayName: "Danil",
    baseSrc: "images/danil.png",
    items: {
      clothes: [
        { label: "GRRR mon skin préf", src: "" },
        { label: "Julien tanti Danil", src: "images/bleu.png" },
        { label: "C'est le diable ou quoi Danil", src: "images/diable.png" },
        { label: "TheDanil78", src: "images/tk.png" },
        { label: "Fraisou Danil arrivé comme un tank", src: "images/sara.png" },
        { label: "Danil sous penal", src: "images/juri.png" },
        { label: "je sais tas pas la ref", src: "images/jaune.png" },
        { label: "Danil sans inspi", src: "images/jdg.png" },
        { label: "Fantasme de lidia ca", src: "images/lapin.png" },
        { label: "Nightwing Danil Grrr le fiak", src: "images/avatar2_nightwing_masque_haute_def.png" },
        { label: "KAWAIII DANIL (catboy)", src: "images/avatar2_marin_haute_def (1).png" },
        { label: "Leclerc Danil", src: "images/avatar2_ferrari_detail_haute_def.png" },
        { label: "Invincible Danil ", src: "images/avatar2_invincible_haute_def.png" }
      ],
      acc: [
        { label: "Pas de personalité", src: "" },
        { label: "ARGHHH LES BICEPS HEIN", src: "images/haltere_pixel_64x64.png" },
        { label: "mugcake gout ibliss", src: "images/bebe.png" },
        { label: "puff gout paff", src: "images/Vape pixel art « JNR » 100% (1) (1).png" },
        { label: "Album nekfeu Cyborg", src: "images/album_pixel_apercu_x8.png" },
        { label: "Etoiles vagabondes", src: "images/album2_pixel_detail_apercu_x5.png" },
        { label: "Timberland Fatigué", src: "images/Botte de travail pixel art classique (1).png" },
        { label: "Bandeur de Ferrari", src: "images/Casque Ferrari en pixel art (1).png" },
        { label: "L'Étranger de camus ( je sais que tadore camus)", src: "images/Couverture pixelisée de L’Étranger.png" },
        { label: "Les Sept Femmes et oui j'ai pas oublié", src: "images/Couverture rétro pixelisée Les Sept Femmes.png" },
        { label: "Gants de Boxe pour ton boxshadow de zgeg", src: "images/Gants de boxe pixel art METAL BOXE (1).png" },
        { label: "JOSMAN QUE POUR TOI", src: "images/Promenade dorée sous les palmiers.png" },
        { label: "encore un nekfeu psq jaime ", src: "images/Silhouette en feu sur sol refletant.png" },
        { label: "Silhouette solitaire", src: "images/Silhouette solitaire sous les branches.png" },
        { label: "mon sac a dos toujours lourd meme vide ", src: "images/Sac à dos rétro en pixel art (1).png" },
        { label: "ThinkPad de notre futur informaticien ", src: "images/Ordinateur portable ThinkPad en pixel art (1).png" },
        { label: "Ton parfum psq tu sens bon ( ton pref)", src: "images/Parfum pixel art Stronger With You intensément (1).png" },
        { label: "Lampe ta3 pixar matchy", src: "images/Lampe articulée rétro en pixel art (1).png" },
        { label: "Le Q a sid", src: "images/Boîte de maïs rétro en pixel art (1).png" },
        { label: "Carte Mewtwo que t'as pas voulu me donner batard", src: "images/carte_mewtwo_pixel_detail_apercu_x5.png" },
        { label: "LEOOOOOOOO", src: "images/Chat tigré pixelisé sur fond blanc (1).png" },
        { label: "la montre que ma mama veut voler", src: "images/Montre Casio pixel art bleue (1).png" },
        { label: "airpod droit haka tu chantes dans mon oreille gauche", src: "images/Écouteur sans fil pixelisé blanc (1).png" },
        { label: "Bol Tasty Crousty li t'avais meme pas 1000da pour l'achter", src: "images/Bol pixel art Tasty Crousty (1).png" }
      ],
      bg: [
        { label: "Aucun", src: "" },
        { label: "USTHB fais genre je suis pas tombé la", src: "images/USTHB.jpg" },
        { label: "Salle de sport POUR LES BICEPSSSS", src: "images/Salle de sport rétro en pixels.png" },
        { label: "Stade d'athlétisme psq tu cours vite mashallah surtout des etudes", src: "images/Stade d’athlétisme rétro en pixels.png" },
        { label: "poudlard (dans aucun monde t'es un moldu)", src: "images/Château pixelisé au coucher du soleil.png" },
        { label: "COUS PRIME", src: "images/Bus orange en ville pixelisée.png" },
        { label: "Gare li t'es jamais en retard", src: "images/Gare pixel art sous ciel bleu.png" },
        { label: "Toilettes des puffs et la BR", src: "images/Toilettes rétro dans une salle de bains carrelée.png" },
        { label: "Gotham zeama t'es nightwing", src: "images/Gotham pixel art sous le signal de chauve-souris.png" }
      ]
    }
  }
};

let activeCharacter = null;
let currentCategory = "clothes";
let currentCategoryLabel = "VÊTEMENTS";
let lastFinalLookDataUrl = "";

const state = {
  clothes: 0,
  acc: 0,
  bg: 0
};

// --- MULTI-PISTES CHIPTUNE (Web Audio API) ---
const bgmTracks = [
  {
    name: "DS Arcade",
    tempoMs: 210,
    notes: [
      523.25, 659.25, 783.99, 659.25,
      587.33, 739.99, 880.0, 739.99,
      493.88, 659.25, 783.99, 659.25,
      440.0, 554.37, 659.25, 554.37
    ]
  },
  {
    name: "Poney Groove",
    tempoMs: 185,
    notes: [
      392.0, 523.25, 659.25, 783.99,
      659.25, 523.25, 587.33, 783.99,
      440.0, 587.33, 698.46, 880.0,
      698.46, 587.33, 523.25, 659.25
    ]
  },
  {
    name: "Minuit 8-Bit",
    tempoMs: 250,
    notes: [
      329.63, 0, 392.0, 493.88,
      587.33, 493.88, 392.0, 0,
      293.66, 0, 349.23, 440.0,
      523.25, 440.0, 392.0, 329.63
    ]
  }
];

const soundState = {
  enabled: false,
  ctx: null,
  compressor: null,
  masterGain: null,
  timerId: null,
  step: 0,
  trackIndex: 0
};

function ensureAudioContext() {
  if (!soundState.ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, ctx.currentTime);
    compressor.ratio.setValueAtTime(6, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(1.4, ctx.currentTime);

    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    soundState.ctx = ctx;
    soundState.compressor = compressor;
    soundState.masterGain = masterGain;
  }
  if (soundState.ctx.state === "suspended") {
    soundState.ctx.resume().catch(() => {});
  }
  return soundState.ctx;
}

function playTone(freq, duration = 0.14, type = "square", volume = 0.12) {
  if (!soundState.enabled || !freq) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(soundState.compressor);

  osc.start();
  osc.stop(ctx.currentTime + duration + 0.02);
}

function startBgmLoop() {
  stopBgmLoop();
  const track = bgmTracks[soundState.trackIndex % bgmTracks.length];
  soundState.timerId = setInterval(() => {
    if (!soundState.enabled) return;
    const freq = track.notes[soundState.step % track.notes.length];
    playTone(freq, 0.16, "square", 0.11);
    soundState.step += 1;
  }, track.tempoMs);
}

function stopBgmLoop() {
  if (soundState.timerId) {
    clearInterval(soundState.timerId);
    soundState.timerId = null;
  }
}

function updateSoundButton() {
  const btn = document.getElementById("sound-toggle-btn");
  if (btn) {
    btn.textContent = soundState.enabled ? "SON: ON" : "SON: OFF";
  }
  const trackBtn = document.getElementById("track-toggle-btn");
  if (trackBtn) {
    const track = bgmTracks[soundState.trackIndex % bgmTracks.length];
    trackBtn.title = `Piste : ${track.name}`;
  }
}

function toggleSound() {
  soundState.enabled = !soundState.enabled;
  if (soundState.enabled) {
    ensureAudioContext();
    startBgmLoop();
    playTone(880, 0.08, "square", 0.14);
  } else {
    stopBgmLoop();
  }
  updateSoundButton();
}

function cycleTrack() {
  soundState.trackIndex = (soundState.trackIndex + 1) % bgmTracks.length;
  soundState.step = 0;
  if (soundState.enabled) {
    startBgmLoop();
    playTone(783.99, 0.08, "square", 0.14);
  }
  updateSoundButton();
}

function playSfx(kind = "click") {
  if (!soundState.enabled) return;
  if (kind === "save") {
    playTone(659.25, 0.08, "square", 0.15);
    setTimeout(() => playTone(987.77, 0.14, "square", 0.15), 80);
    return;
  }
  playTone(587.33, 0.06, "square", 0.12);
}

function getActiveItems() {
  if (activeCharacter && activeCharacter.items) {
    return activeCharacter.items;
  }
  return {
    clothes: [{ label: "Aucun", src: "" }],
    acc: [{ label: "Aucun", src: "" }],
    bg: [{ label: "Aucun", src: "" }]
  };
}

function normalizeName(str) {
  return str
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getItemSrc(entry) {
  if (!entry) return "";
  if (typeof entry === "string") return entry;
  return entry.fullSrc || entry.src || "";
}

function getItemLabel(entry, index) {
  if (!entry) return index === 0 ? "Aucun" : `Option ${index + 1}`;
  if (typeof entry === "string") return `Option ${index + 1}`;
  return entry.label || `Option ${index + 1}`;
}

function renderRosterChips() {
  const container = document.getElementById("roster-chips");
  container.innerHTML = "";

  Object.values(charactersByName).forEach((charObj) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = charObj.displayName;
    btn.onclick = () => {
      document.getElementById("player-name").value = charObj.displayName;
      launchCharacter(charObj);
    };
    container.appendChild(btn);
  });
}

function handleNameSubmit(event) {
  event.preventDefault();
  const rawInput = document.getElementById("player-name").value;
  const key = normalizeName(rawInput);
  const feedback = document.getElementById("name-feedback");

  if (charactersByName[key]) {
    feedback.textContent = "";
    launchCharacter(charactersByName[key]);
  } else {
    feedback.textContent = `Aucun personnage trouvé pour "${rawInput.trim()}". Essaie "Danil" !`;
  }
}

function launchCharacter(charObj) {
  activeCharacter = charObj;
  resetFit();
  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");
  document.getElementById("active-player-title").textContent = charObj.displayName.toUpperCase();
  document.getElementById("active-cat-label").textContent = currentCategoryLabel;

  if (!soundState.enabled) {
    soundState.enabled = true;
    ensureAudioContext();
    startBgmLoop();
    updateSoundButton();
  }

  renderGame();
}

function goToWelcome() {
  playSfx("click");
  document.getElementById("game-screen").classList.add("hidden");
  document.getElementById("welcome-screen").classList.remove("hidden");
  document.getElementById("name-feedback").textContent = "";
}

function updateCounterAndName() {
  const charItems = getActiveItems();
  const list = charItems[currentCategory] || [{ label: "Aucun", src: "" }];
  const index = state[currentCategory] % list.length;
  const currentEntry = list[index];
  const src = getItemSrc(currentEntry);
  const label = getItemLabel(currentEntry, index);

  const counterEl = document.getElementById("item-counter");
  const nameEl = document.getElementById("item-name");

  if (!src) {
    counterEl.textContent = `VIDE (${index + 1}/${list.length})`;
  } else {
    counterEl.textContent = `ITEM ${index + 1}/${list.length}`;
  }

  if (nameEl) {
    nameEl.textContent = label;
  }
}

function renderGame() {
  if (!activeCharacter) return;

  const charItems = getActiveItems();
  const clothesList = charItems.clothes || [{ label: "Aucun", src: "" }];
  const clothIndex = state.clothes % clothesList.length;
  const selectedCloth = clothesList[clothIndex];

  const baseLayer = document.getElementById("layer-base");
  const clothesLayer = document.getElementById("layer-clothes");

  if (selectedCloth && typeof selectedCloth === "object" && selectedCloth.fullSrc) {
    baseLayer.src = selectedCloth.fullSrc;
    clothesLayer.src = "";
  } else {
    baseLayer.src = activeCharacter.baseSrc;
    clothesLayer.src = getItemSrc(selectedCloth);
  }

  ["acc", "bg"].forEach((cat) => {
    const list = charItems[cat] || [{ label: "Aucun", src: "" }];
    const index = state[cat] % list.length;
    const entry = list[index];
    document.getElementById(`layer-${cat}`).src = getItemSrc(entry);
  });

  updateCounterAndName();
}

function selectCategory(cat, label, btn) {
  playSfx("click");
  currentCategory = cat;
  currentCategoryLabel = label;
  document.getElementById("active-cat-label").textContent = currentCategoryLabel;
  document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  updateCounterAndName();
}

function nextItem() {
  playSfx("click");
  const charItems = getActiveItems();
  const list = charItems[currentCategory];
  if (!list || list.length === 0) return;
  state[currentCategory] = (state[currentCategory] + 1) % list.length;
  renderGame();
}

function prevItem() {
  playSfx("click");
  const charItems = getActiveItems();
  const list = charItems[currentCategory];
  if (!list || list.length === 0) return;
  state[currentCategory] = (state[currentCategory] - 1 + list.length) % list.length;
  renderGame();
}

function randomizeFit() {
  playSfx("click");
  const charItems = getActiveItems();
  Object.keys(state).forEach((cat) => {
    const list = charItems[cat];
    if (list && list.length > 0) {
      state[cat] = Math.floor(Math.random() * list.length);
    }
  });
  renderGame();
}

function resetFit() {
  playSfx("click");
  state.clothes = 0;
  state.acc = 0;
  state.bg = 0;
  renderGame();
}

function loadCanvasImage(src) {
  return new Promise((resolve, reject) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Impossible de charger : ${src}`));
    img.src = src;
  });
}

function getAccessoryBox(src, canvasSize) {
  let widthRatio = 0.22;
  let leftRatio = 0.69;
  let topRatio = 0.64;

  if (src.includes("bebe.png")) {
    widthRatio = 0.26;
    leftRatio = 0.72;
    topRatio = 0.62;
  } else if (src.includes("carte_mewtwo_pixel_detail_apercu_x5.png")) {
    widthRatio = 0.17;
    leftRatio = 0.7;
    topRatio = 0.65;
  } else if (src.includes("Chat tigré pixelisé sur fond blanc (1).png")) {
    widthRatio = 0.26;
    leftRatio = 0.71;
    topRatio = 0.63;
  } else if (src.includes("Bol pixel art Tasty Crousty (1).png")) {
    widthRatio = 0.25;
    leftRatio = 0.7;
    topRatio = 0.63;
  }

  return {
    width: canvasSize * widthRatio,
    centerX: canvasSize * leftRatio,
    top: canvasSize * topRatio
  };
}

function drawContainedLayer(ctx, img, size) {
  if (!img) return;
  const ratio = Math.min(size / img.naturalWidth, size / img.naturalHeight);
  const drawW = img.naturalWidth * ratio;
  const drawH = img.naturalHeight * ratio;
  const x = (size - drawW) / 2;
  const y = (size - drawH) / 2;
  ctx.drawImage(img, x, y, drawW, drawH);
}

function drawCoverLayer(ctx, img, size) {
  if (!img) return;
  const ratio = Math.max(size / img.naturalWidth, size / img.naturalHeight);
  const drawW = img.naturalWidth * ratio;
  const drawH = img.naturalHeight * ratio;
  const x = (size - drawW) / 2;
  const y = (size - drawH) / 2;
  ctx.drawImage(img, x, y, drawW, drawH);
}

async function saveFinalLook() {
  if (!activeCharacter) return;
  playSfx("save");

  const size = 900;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.imageSmoothingEnabled = false;

  const bgSrc = document.getElementById("layer-bg").getAttribute("src") || "";
  const accSrc = document.getElementById("layer-acc").getAttribute("src") || "";
  const baseSrc = document.getElementById("layer-base").getAttribute("src") || "";
  const clothesSrc = document.getElementById("layer-clothes").getAttribute("src") || "";

  try {
    const [bgImg, accImg, baseImg, clothesImg] = await Promise.all([
      loadCanvasImage(bgSrc),
      loadCanvasImage(accSrc),
      loadCanvasImage(baseSrc),
      loadCanvasImage(clothesSrc)
    ]);

    drawCoverLayer(ctx, bgImg, size);

    if (accImg) {
      const box = getAccessoryBox(accSrc, size);
      const aspect = accImg.naturalHeight / accImg.naturalWidth;
      const drawH = box.width * aspect;
      const drawX = box.centerX - box.width / 2;
      ctx.drawImage(accImg, drawX, box.top, box.width, drawH);
    }

    drawContainedLayer(ctx, baseImg, size);
    drawContainedLayer(ctx, clothesImg, size);

    lastFinalLookDataUrl = canvas.toDataURL("image/png");
    const previewImg = document.getElementById("final-look-img");
    previewImg.src = lastFinalLookDataUrl;
    document.getElementById("final-look-modal").classList.remove("hidden");
  } catch (err) {
    console.error(err);
    alert("Export impossible en local direct : lance le projet avec un serveur local (ex. Live Server).");
  }
}

function downloadFinalLook() {
  if (!lastFinalLookDataUrl || !activeCharacter) return;
  playSfx("save");
  const link = document.createElement("a");
  const charSlug = activeCharacter.displayName.toLowerCase();
  link.download = `${charSlug}-look-final.png`;
  link.href = lastFinalLookDataUrl;
  link.click();
}

function closeFinalLookModal() {
  document.getElementById("final-look-modal").classList.add("hidden");
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeFinalLookModal();
  }
});

// Initialisation
renderRosterChips();
updateSoundButton();
