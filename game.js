/**
 * Azlay Fridge Run - Kitchen Escape v2
 * Physics comedy platformer in the vein of "Level Devil"
 * Developed for CrazyGames SDK v3 & Mobile by Azlay Studio
 * 100% Vector & Artisanal — Zero Emojis
 */

(function () {
  'use strict';

  // Canvas roundRect polyfill for maximum device compatibility
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      if (w < 2 * r) r = w / 2;
      if (h < 2 * r) r = h / 2;
      this.beginPath();
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y + w, y, r);
      this.closePath();
      return this;
    };
  }

  // --- AUDIO SYNTHESIZER (Web Audio API - Procedural & Asset-Free) ---
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playBoing() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(420, t + 0.16);

      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.2);
    }

    playDoubleJump() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280, t);
      osc.frequency.exponentialRampToValueAtTime(560, t + 0.14);

      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.16);
    }

    playCheckpoint() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + idx * 0.08);
        gain.gain.setValueAtTime(0.2, t + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + idx * 0.08);
        osc.stop(t + idx * 0.08 + 0.25);
      });
    }

    playSplat() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.15);

      gain.gain.setValueAtTime(0.35, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.16);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.16);
    }

    playTroll() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.linearRampToValueAtTime(180, t + 0.22);
      osc.frequency.linearRampToValueAtTime(110, t + 0.42);

      gain.gain.setValueAtTime(0.25, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.42);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.42);
    }

    playSnap() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(600, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.08);

      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.08);
    }

    playWin() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const notes = [392, 523.25, 659.25, 783.99]; // G4, C5, E5, G5
      notes.forEach((freq, i) => {
        const t = this.ctx.currentTime + i * 0.09;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.3, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.35);
      });
    }

    playClick() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, t);
      osc.frequency.exponentialRampToValueAtTime(400, t + 0.04);

      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.04);
    }
  }

  const sfx = new SoundFX();

  // --- CRAZYGAMES SDK v3 WRAPPER ---
  class CrazyGamesIntegration {
    constructor() {
      this.sdk = null;
      this.initialized = false;
      this.deathsSinceAd = 0;
    }

    async init() {
      if (window.location.protocol === 'file:') {
        console.log('[CrazyGames SDK v3] Local file:// protocol detected, using offline mode.');
        return;
      }
      if (window.CrazyGames && window.CrazyGames.SDK) {
        try {
          this.sdk = window.CrazyGames.SDK;
          await Promise.race([
            this.sdk.init(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('SDK init timeout')), 1500))
          ]);
          this.initialized = true;
          console.log('[CrazyGames SDK v3] Initialized');
        } catch (e) {
          console.warn('[CrazyGames SDK v3] Offline or local fallback', e);
        }
      }
    }

    loadingStart() {
      if (this.initialized && this.sdk.game) this.sdk.game.loadingStart();
    }

    loadingStop() {
      if (this.initialized && this.sdk.game) this.sdk.game.loadingStop();
    }

    gameplayStart() {
      if (this.initialized && this.sdk.game) this.sdk.game.gameplayStart();
    }

    gameplayStop() {
      if (this.initialized && this.sdk.game) this.sdk.game.gameplayStop();
    }

    happytime() {
      if (this.initialized && this.sdk.game) this.sdk.game.happytime();
    }

    showMidgameAd() {
      this.deathsSinceAd++;
      if (this.deathsSinceAd < 5) return;
      this.deathsSinceAd = 0;

      if (this.initialized && this.sdk.ad) {
        this.sdk.ad.requestAd('midgame', {
          adStarted: () => { sfx.enabled = false; },
          adFinished: () => { sfx.enabled = true; },
          adError: () => { sfx.enabled = true; }
        });
      }
    }

    showRewardedAd(onRewardGranted) {
      if (this.initialized && this.sdk.ad) {
        this.sdk.ad.requestAd('rewarded', {
          adStarted: () => { sfx.enabled = false; },
          adFinished: () => {
            sfx.enabled = true;
            onRewardGranted();
          },
          adError: () => {
            sfx.enabled = true;
            onRewardGranted();
          }
        });
      } else {
        this.simulateRewardedAd(onRewardGranted);
      }
    }

    simulateRewardedAd(onRewardGranted) {
      const modal = document.getElementById('ad-sim-modal');
      const timerEl = document.getElementById('ad-sim-timer');
      modal.classList.remove('hidden');

      let seconds = 2;
      timerEl.textContent = `Reward unlocks in ${seconds}s`;

      const interval = setInterval(() => {
        seconds--;
        if (seconds <= 0) {
          clearInterval(interval);
          modal.classList.add('hidden');
          onRewardGranted();
        } else {
          timerEl.textContent = `Reward unlocks in ${seconds}s`;
        }
      }, 1000);
    }
  }

  const crazy = new CrazyGamesIntegration();

  // --- SVG HELPER GENERATORS (Zero Emojis) ---
  const SVG_STAR_FILLED = `<svg viewBox="0 0 24 24" class="svg-star-icon"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#F6C344" stroke="#2B2118" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const SVG_STAR_EMPTY = `<svg viewBox="0 0 24 24" class="svg-star-icon"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#E8DEC9" stroke="#2B2118" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const SVG_LOCK = `<svg viewBox="0 0 20 20" style="width:14px;height:14px;fill:#8C7B6C"><path d="M10 2a4 4 0 0 0-4 4v3H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1V6a4 4 0 0 0-4-4zm-2 7V6a2 2 0 1 1 4 0v3H8z"/></svg>`;

  // --- GAME STATE & STORAGE ---
  const STORAGE_KEY = 'azlay_fridge_run_save_v2';
  const SKINS = [
    { id: 'cream', name: 'Retro Cream', color: '#F5EAD4', trim: '#DFC09E', handle: '#9E8062', unlocked: true, desc: 'Classic 1950s kitchen' },
    { id: 'mint', name: 'Mint Pastel', color: '#A0DEC8', trim: '#72C4A8', handle: '#4B8E78', unlocked: false, reqStars: 9, desc: '9 Stars required' },
    { id: 'cherry', name: 'Cherry Red', color: '#DE4B43', trim: '#B9332C', handle: '#751B15', unlocked: false, reqStars: 18, desc: '18 Stars required' },
    { id: 'cow', name: 'Cow Spot', color: '#F7F3E9', trim: '#2B2118', handle: '#2B2118', isPattern: true, unlocked: false, reqStars: 27, desc: '27 Stars required' },
    { id: 'ninja', name: 'Ninja Tape', color: '#2B2B2B', trim: '#DE4B43', handle: '#DE4B43', unlocked: false, reqStars: 36, desc: '36 Stars required' },
    { id: 'crown', name: 'Golden Crown', color: '#FFD700', trim: '#FFA500', handle: '#FFFFFF', isCrown: true, unlocked: false, reqFinish: true, desc: 'Complete Level 15 to Unlock' }
  ];

  let gameData = {
    unlockedLevel: 1,
    stars: {}, // { 1: 3, 2: 2, ... }
    selectedSkin: 'cream',
    unlockedSkins: ['cream']
  };

  function loadGameData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        gameData = Object.assign(gameData, parsed);
      }
    } catch (e) {
      console.warn('Could not load save data', e);
    }
    updateSkinUnlocks();
  }

  function saveGameData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameData));
    } catch (e) {
      console.warn('Could not save game data', e);
    }
    updateSkinUnlocks();
  }

  function getTotalStars() {
    let sum = 0;
    for (let i = 1; i <= 15; i++) {
      sum += (gameData.stars[i] || 0);
    }
    return sum;
  }

  function updateSkinUnlocks() {
    const total = getTotalStars();
    SKINS.forEach(skin => {
      if (skin.reqStars && total >= skin.reqStars) {
        if (!gameData.unlockedSkins.includes(skin.id)) {
          gameData.unlockedSkins.push(skin.id);
        }
      }
    });
  }

  // --- MATTER.JS SETUP ---
  const { Engine, World, Bodies, Body, Composite, Constraint, Events, Vector } = Matter;

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const V_WIDTH = 960;
  const V_HEIGHT = 540;

  let engine = null;
  let world = null;

  // Game Engine State
  let currentLevel = 1;
  let currentLevelWidth = 960;
  let gameState = 'MENU'; // 'MENU', 'PLAYING', 'DEAD', 'WIN', 'FINALE'
  let isRestarting = false;
  let eggMagnetActive = false;
  let cameraX = 0;

  // Checkpoint State
  let activeCheckpoint = null; // { x, y, foodIntact: [true, true, true] }
  let checkpointObj = null; // { x, y, reached: false, flagProgress: 0 }

  // Player physics bodies & jumping controls
  let player = {
    body: null,
    leftWheel: null,
    rightWheel: null,
    leftSpring: null,
    rightSpring: null,
    food: [], // Array of { body, type: 'egg'|'milk'|'jam', intact: true }
    facing: 1,
    eyesTarget: null,
    isGrounded: false,
    jumpsLeft: 2,
    lastGroundedTime: 0,
    lastJumpTime: 0
  };

  // Jump tuning constants (Kid-friendly & snappy platforming)
  const COYOTE_TIME_MS = 130;
  const JUMP_BUFFER_MS = 130;
  let lastJumpPressTime = -9999;

  // Level elements & traps
  let levelObjects = [];
  let levelTraps = [];
  let exitZone = null;
  let decorItems = [];
  let particles = [];

  // Input states
  const keys = {
    left: false,
    right: false,
    jumpPressed: false
  };

  // --- COMIC SPEECH BUBBLE FEEDBACK (Level Devil Signature - Zero Emojis) ---
  const comicBubble = document.getElementById('comic-bubble');
  const comicText = document.getElementById('comic-text');
  const TROLL_QUOTES = ['?!', 'OH NO!', "D'OH!", 'NO WAY!', "TROLL'D!", 'OUCH!', 'WHAT?!', 'BRUH!'];

  function showComicBubble(screenX, screenY, text) {
    comicText.textContent = text || TROLL_QUOTES[Math.floor(Math.random() * TROLL_QUOTES.length)];
    comicBubble.style.left = `${screenX}px`;
    comicBubble.style.top = `${screenY}px`;
    comicBubble.classList.remove('hidden');

    setTimeout(() => {
      comicBubble.classList.add('hidden');
    }, 450);
  }

  // --- PLAYER CREATION ---
  function createFridgePlayer(spawnX, spawnY, savedFoodStatus) {
    const fW = 46;
    const fH = 68;
    const fridgeBody = Bodies.rectangle(spawnX, spawnY, fW, fH, {
      chamfer: { radius: 8 },
      density: 0.002,
      friction: 0.1,
      restitution: 0.04,
      collisionFilter: { group: -1 },
      label: 'fridge'
    });

    const wheelR = 12;
    const legOffsetY = 42;
    const legOffsetX = 16;

    const leftWheel = Bodies.circle(spawnX - legOffsetX, spawnY + legOffsetY, wheelR, {
      friction: 0.95,
      restitution: 0.1,
      density: 0.003,
      collisionFilter: { group: -1 },
      label: 'fridge_wheel'
    });

    const rightWheel = Bodies.circle(spawnX + legOffsetX, spawnY + legOffsetY, wheelR, {
      friction: 0.95,
      restitution: 0.1,
      density: 0.003,
      collisionFilter: { group: -1 },
      label: 'fridge_wheel'
    });

    const springStiffness = 0.65;
    const springDamping = 0.18;

    const leftSpring = Constraint.create({
      bodyA: fridgeBody,
      pointA: { x: -legOffsetX, y: fH / 2 - 4 },
      bodyB: leftWheel,
      stiffness: springStiffness,
      damping: springDamping,
      length: 12
    });

    const rightSpring = Constraint.create({
      bodyA: fridgeBody,
      pointA: { x: legOffsetX, y: fH / 2 - 4 },
      bodyB: rightWheel,
      stiffness: springStiffness,
      damping: springDamping,
      length: 12
    });

    const crossLeft = Constraint.create({
      bodyA: fridgeBody,
      pointA: { x: 0, y: 0 },
      bodyB: leftWheel,
      stiffness: 0.35,
      damping: 0.15,
      length: 44
    });

    const crossRight = Constraint.create({
      bodyA: fridgeBody,
      pointA: { x: 0, y: 0 },
      bodyB: rightWheel,
      stiffness: 0.35,
      damping: 0.15,
      length: 44
    });

    // Food stack
    const foodItems = [];
    const roofY = spawnY - fH / 2 - 10;

    const eggIntact = savedFoodStatus ? savedFoodStatus[0] : true;
    const milkIntact = savedFoodStatus ? savedFoodStatus[1] : true;
    const jamIntact = savedFoodStatus ? savedFoodStatus[2] : true;

    if (eggIntact) {
      const eggBody = Bodies.rectangle(spawnX - 12, roofY, 22, 14, {
        friction: 0.8,
        density: 0.0008,
        restitution: 0.1,
        label: 'food_egg'
      });
      foodItems.push({ body: eggBody, type: 'egg', intact: true });
    } else {
      foodItems.push({ body: null, type: 'egg', intact: false });
    }

    if (milkIntact) {
      const milkBody = Bodies.rectangle(spawnX + 7, roofY, 15, 24, {
        friction: 0.8,
        density: 0.0009,
        restitution: 0.1,
        label: 'food_milk'
      });
      foodItems.push({ body: milkBody, type: 'milk', intact: true });
    } else {
      foodItems.push({ body: null, type: 'milk', intact: false });
    }

    if (jamIntact) {
      const jamBody = Bodies.rectangle(spawnX - 3, roofY - 18, 16, 16, {
        friction: 0.8,
        density: 0.0009,
        restitution: 0.1,
        label: 'food_jam'
      });
      foodItems.push({ body: jamBody, type: 'jam', intact: true });
    } else {
      foodItems.push({ body: null, type: 'jam', intact: false });
    }

    const bodiesToAdd = [fridgeBody, leftWheel, rightWheel, leftSpring, rightSpring, crossLeft, crossRight];
    foodItems.forEach(item => {
      if (item.body) bodiesToAdd.push(item.body);
    });

    // If EGG MAGNET is active, add magnetic constraints
    if (eggMagnetActive) {
      foodItems.forEach(item => {
        if (item.body) {
          const magnetConstraint = Constraint.create({
            bodyA: fridgeBody,
            pointA: { x: item.body.position.x - spawnX, y: -fH / 2 },
            bodyB: item.body,
            stiffness: 0.95,
            damping: 0.2,
            length: 8
          });
          bodiesToAdd.push(magnetConstraint);
        }
      });
    }

    World.add(world, bodiesToAdd);

    player.body = fridgeBody;
    player.leftWheel = leftWheel;
    player.rightWheel = rightWheel;
    player.leftSpring = leftSpring;
    player.rightSpring = rightSpring;
    player.food = foodItems;
    player.facing = 1;
    player.eyesTarget = null;
    player.isGrounded = false;
    player.jumpsLeft = 2;
    player.lastGroundedTime = performance.now();
    player.lastJumpTime = 0;
  }

  // --- DEATH & INSTANT RESTART (0.45s) ---
  function killPlayer(reason, hazardX, hazardY) {
    if (gameState !== 'PLAYING' || isRestarting) return;
    gameState = 'DEAD';
    isRestarting = true;

    sfx.playTroll();
    crazy.showMidgameAd();

    if (hazardX !== undefined && hazardY !== undefined) {
      player.eyesTarget = { x: hazardX, y: hazardY };
    }

    const screenX = (player.body.position.x - cameraX) * (canvas.clientWidth / V_WIDTH);
    const screenY = player.body.position.y * (canvas.clientHeight / V_HEIGHT);
    showComicBubble(screenX, screenY, reason);

    for (let i = 0; i < 14; i++) {
      particles.push({
        x: player.body.position.x,
        y: player.body.position.y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.8) * 8,
        r: Math.random() * 5 + 3,
        color: '#DE4B43',
        life: 1.0,
        decay: 0.05
      });
    }

    // 0.45s rapid restart - if checkpoint reached, respawn there!
    setTimeout(() => {
      loadLevel(currentLevel, !!activeCheckpoint);
      isRestarting = false;
    }, 450);
  }

  // --- 15 HANDCRAFTED EXTENDED LEVELS (2-3 SEQUENTIAL PUZZLES & CHECKPOINTS) ---
  const LEVEL_DEFINITIONS = [
    // Level 1: "The Fake Bridge" (Tutorial gap)
    {
      id: 1,
      title: "The Fake Bridge",
      width: 960,
      spawn: { x: 100, y: 380 },
      exit: { x: 800, y: 390 },
      checkpoint: null,
      build: () => {
        createCounter(0, 420, 240, 160);
        const bridge = createPlank(360, 420, 180, 22, { isStatic: true });
        createCounter(680, 420, 320, 160);

        let bridgeTriggered = false;
        levelTraps.push({
          type: 'proximity',
          update: () => {
            if (player.body.position.x > 240 && !bridgeTriggered) {
              bridgeTriggered = true;
              sfx.playSnap();
              player.eyesTarget = { x: bridge.position.x, y: bridge.position.y };
              let slideSpeed = 8;
              const slideInterval = setInterval(() => {
                if (bridge.position.x > 180) {
                  Body.setPosition(bridge, { x: bridge.position.x - slideSpeed, y: bridge.position.y });
                } else {
                  clearInterval(slideInterval);
                  World.remove(world, bridge);
                }
              }, 16);
            }
          }
        });
      }
    },

    // Level 2: "Mind Your Head"
    {
      id: 2,
      title: "Mind Your Head",
      width: 960,
      spawn: { x: 100, y: 380 },
      exit: { x: 820, y: 390 },
      checkpoint: null,
      build: () => {
        createCounter(0, 420, 960, 160);
        const cupboard = createCupboard(460, 180, 160, 120);

        let cupboardTriggered = false;
        levelTraps.push({
          type: 'proximity',
          update: () => {
            if (player.body.position.x > 330 && !cupboardTriggered) {
              cupboardTriggered = true;
              sfx.playSnap();
              player.eyesTarget = { x: cupboard.position.x, y: cupboard.position.y };
              let drop = 0;
              const dropInterval = setInterval(() => {
                if (drop < 80) {
                  Body.setPosition(cupboard, { x: cupboard.position.x, y: cupboard.position.y + 10 });
                  drop += 10;
                } else {
                  clearInterval(dropInterval);
                }
              }, 16);
            }
          }
        });
      }
    },

    // Level 3: "Runaway Exit"
    {
      id: 3,
      title: "Runaway Exit",
      width: 960,
      spawn: { x: 100, y: 380 },
      exit: { x: 580, y: 390 },
      checkpoint: null,
      build: () => {
        createCounter(0, 420, 960, 160);

        let exitRunTriggered = false;
        levelTraps.push({
          type: 'proximity',
          update: () => {
            if (player.body.position.x > 450 && !exitRunTriggered) {
              exitRunTriggered = true;
              sfx.playBoing();
              player.eyesTarget = { x: exitZone.x, y: exitZone.y };
              let moves = 0;
              const moveInterval = setInterval(() => {
                if (moves < 220) {
                  exitZone.x += 12;
                  moves += 12;
                } else {
                  clearInterval(moveInterval);
                }
              }, 16);
            }
          }
        });
      }
    },

    // Level 4: "Toaster Rocket & Shelf" (Lengthened to 1200px)
    {
      id: 4,
      title: "Toaster Rocket",
      width: 1200,
      spawn: { x: 80, y: 380 },
      exit: { x: 1080, y: 390 },
      checkpoint: null,
      build: () => {
        createCounter(0, 420, 320, 160);
        createSink(320, 430, 220, 150);
        // Middle counter shelf
        createCounter(540, 420, 280, 160);
        // Small gap to exit counter
        createSink(820, 430, 140, 150);
        createCounter(960, 420, 240, 160);

        decorItems.push({ type: 'toaster', x: 740, y: 375 });

        let toastTriggered = false;
        levelTraps.push({
          type: 'toaster_shot',
          update: () => {
            if (player.body.position.x > 420 && !toastTriggered) {
              toastTriggered = true;
              sfx.playSnap();
              const toast = Bodies.rectangle(740, 360, 36, 32, {
                friction: 0.1,
                density: 0.01,
                label: 'hazard_toast'
              });
              World.add(world, toast);
              Body.setVelocity(toast, { x: -14, y: -2 });
              player.eyesTarget = { x: toast.position.x, y: toast.position.y };

              levelObjects.push({
                body: toast,
                render: (c) => {
                  c.save();
                  c.translate(toast.position.x, toast.position.y);
                  c.rotate(toast.angle);
                  c.fillStyle = '#C68B59';
                  c.strokeStyle = '#2B2118';
                  c.lineWidth = 2.5;
                  c.fillRect(-18, -16, 36, 32);
                  c.strokeRect(-18, -16, 36, 32);
                  c.fillStyle = '#8C5833';
                  c.fillRect(-12, -10, 24, 20);
                  c.restore();
                }
              });
            }
          }
        });
      }
    },

    // Level 5: "Slippery Seesaw & Checkpoint" (Lengthened to 1350px with Checkpoint!)
    {
      id: 5,
      title: "Slippery Seesaw",
      width: 1350,
      spawn: { x: 100, y: 380 },
      exit: { x: 1220, y: 390 },
      checkpoint: { x: 680, y: 390 },
      build: () => {
        createCounter(0, 420, 220, 160);
        createSink(220, 440, 340, 150);

        // Seesaw cutting board 1
        const seesaw = Bodies.rectangle(370, 415, 260, 20, { friction: 0.2, density: 0.005, label: 'cutting_board' });
        const pivot = Constraint.create({ pointA: { x: 370, y: 415 }, bodyB: seesaw, stiffness: 1, length: 0 });
        World.add(world, [seesaw, pivot]);

        levelObjects.push({
          body: seesaw,
          render: (c) => {
            c.save();
            c.translate(seesaw.position.x, seesaw.position.y);
            c.rotate(seesaw.angle);
            c.fillStyle = '#C68B59';
            c.strokeStyle = '#2B2118';
            c.lineWidth = 2.5;
            c.fillRect(-130, -10, 260, 20);
            c.strokeRect(-130, -10, 260, 20);
            c.restore();
          }
        });

        // Checkpoint Island Counter
        createCounter(560, 420, 240, 160);

        // Second sink with two stepping planks
        createSink(800, 440, 280, 150);
        createPlank(940, 420, 120, 20, { isStatic: true });

        // Final exit counter
        createCounter(1080, 420, 270, 160);
      }
    },

    // Level 6: "The Heavy Seasoning" (Lengthened to 1400px + Checkpoint)
    {
      id: 6,
      title: "The Heavy Seasoning",
      width: 1400,
      spawn: { x: 100, y: 380 },
      exit: { x: 1260, y: 390 },
      checkpoint: { x: 720, y: 390 },
      build: () => {
        createCounter(0, 420, 600, 160);
        createSink(600, 440, 120, 150);
        createCounter(720, 420, 680, 160);

        // Overhead dropping pepper mill 1
        const shaker1 = Bodies.rectangle(440, 160, 45, 90, { isStatic: true, label: 'shaker' });
        // Overhead dropping giant salt shaker 2 near exit
        const shaker2 = Bodies.rectangle(1100, 140, 50, 100, { isStatic: true, label: 'shaker' });
        World.add(world, [shaker1, shaker2]);

        const renderShaker = (s, color) => ({
          body: s,
          render: (c) => {
            c.save();
            c.translate(s.position.x, s.position.y);
            c.fillStyle = color;
            c.strokeStyle = '#2B2118';
            c.lineWidth = 2.5;
            c.fillRect(-22, -45, 44, 90);
            c.strokeRect(-22, -45, 44, 90);
            c.fillStyle = '#2B2118';
            c.fillRect(-16, -40, 32, 10);
            c.restore();
          }
        });
        levelObjects.push(renderShaker(shaker1, '#8C5833'));
        levelObjects.push(renderShaker(shaker2, '#FAF6ED'));

        let s1Triggered = false;
        let s2Triggered = false;

        levelTraps.push({
          type: 'seasoning_traps',
          update: () => {
            if (player.body.position.x > 340 && !s1Triggered) {
              s1Triggered = true;
              sfx.playSnap();
              Body.setStatic(shaker1, false);
              Body.setVelocity(shaker1, { x: 0, y: 14 });
            }
            if (player.body.position.x > 990 && !s2Triggered) {
              s2Triggered = true;
              sfx.playSnap();
              Body.setStatic(shaker2, false);
              Body.setVelocity(shaker2, { x: 0, y: 15 });
            }
          }
        });
      }
    },

    // Level 7: "Retro Fan Gust" (Lengthened to 1450px + Checkpoint)
    {
      id: 7,
      title: "Retro Fan Gust",
      width: 1450,
      spawn: { x: 100, y: 380 },
      exit: { x: 1320, y: 390 },
      checkpoint: { x: 740, y: 390 },
      build: () => {
        createCounter(0, 420, 650, 160);
        createSink(650, 440, 90, 150);
        createCounter(740, 420, 710, 160);

        decorItems.push({ type: 'fan', x: 600, y: 370 });
        decorItems.push({ type: 'fan', x: 1250, y: 370 });

        levelTraps.push({
          type: 'wind',
          update: () => {
            if ((player.body.position.x > 260 && player.body.position.x < 580) ||
                (player.body.position.x > 880 && player.body.position.x < 1220)) {
              Body.applyForce(player.body, player.body.position, { x: -0.005, y: -0.0004 });
              if (Math.random() < 0.4) {
                particles.push({
                  x: player.body.position.x + 120,
                  y: 360 + (Math.random() - 0.5) * 80,
                  vx: -12 - Math.random() * 4,
                  vy: (Math.random() - 0.5) * 2,
                  r: Math.random() * 3 + 2,
                  color: 'rgba(255,255,255,0.7)',
                  life: 1.0,
                  decay: 0.04
                });
              }
            }
          }
        });
      }
    },

    // Level 8: "The Decoy Door" (Lengthened to 1450px + Checkpoint)
    {
      id: 8,
      title: "The Decoy Door",
      width: 1450,
      spawn: { x: 100, y: 380 },
      exit: { x: 500, y: 390 }, // Decoy exit at 500
      checkpoint: { x: 780, y: 390 },
      build: () => {
        createCounter(0, 420, 360, 160);
        const trapdoor = createPlank(500, 420, 180, 20, { isStatic: true });
        createCounter(680, 420, 770, 160);

        let decoyTriggered = false;
        levelTraps.push({
          type: 'decoy_door',
          update: () => {
            if (player.body.position.x > 420 && !decoyTriggered) {
              decoyTriggered = true;
              sfx.playSnap();
              showComicBubble(
                (500 - cameraX) * (canvas.clientWidth / V_WIDTH),
                360 * (canvas.clientHeight / V_HEIGHT),
                "NOPE!"
              );
              World.remove(world, trapdoor);
              exitZone.x = 1320;
              exitZone.y = 390;
            }
          }
        });
      }
    },

    // Level 9: "The Whisker Gauntlet" (Lengthened to 1500px + Checkpoint)
    {
      id: 9,
      title: "The Whisker Gauntlet",
      width: 1500,
      spawn: { x: 100, y: 380 },
      exit: { x: 1360, y: 390 },
      checkpoint: { x: 780, y: 390 },
      build: () => {
        createCounter(0, 420, 1500, 160);

        const whisk1 = Bodies.rectangle(480, 260, 18, 90, { isStatic: true, label: 'hazard_whisk' });
        const whisk2 = Bodies.rectangle(1100, 250, 18, 100, { isStatic: true, label: 'hazard_whisk' });
        World.add(world, [whisk1, whisk2]);

        let angle1 = 0;
        let angle2 = 0;
        levelObjects.push({
          body: whisk1,
          render: (c) => {
            c.save();
            c.translate(480, 260);
            angle1 += 0.12;
            c.rotate(angle1);
            c.fillStyle = '#A0A0A0';
            c.strokeStyle = '#2B2118';
            c.lineWidth = 2.5;
            c.fillRect(-9, -45, 18, 90);
            c.strokeRect(-9, -45, 18, 90);
            c.restore();
          }
        });
        levelObjects.push({
          body: whisk2,
          render: (c) => {
            c.save();
            c.translate(1100, 250);
            angle2 -= 0.14;
            c.rotate(angle2);
            c.fillStyle = '#A0A0A0';
            c.strokeStyle = '#2B2118';
            c.lineWidth = 2.5;
            c.fillRect(-9, -50, 18, 100);
            c.strokeRect(-9, -50, 18, 100);
            c.restore();
          }
        });
      }
    },

    // Level 10: "Vanishing Steps" (Lengthened to 1500px + Checkpoint)
    {
      id: 10,
      title: "Vanishing Steps",
      width: 1500,
      spawn: { x: 80, y: 380 },
      exit: { x: 1380, y: 390 },
      checkpoint: { x: 780, y: 390 },
      build: () => {
        createCounter(0, 420, 220, 160);
        createSink(220, 440, 360, 150);
        createPlank(300, 420, 100, 20, { isStatic: true });
        const fakeBoard1 = createPlank(460, 420, 100, 20, { isStatic: true });

        createCounter(580, 420, 300, 160);
        createSink(880, 440, 320, 150);
        createPlank(960, 420, 100, 20, { isStatic: true });
        const fakeBoard2 = createPlank(1100, 420, 100, 20, { isStatic: true });

        createCounter(1200, 420, 300, 160);

        let v1 = false;
        let v2 = false;
        levelTraps.push({
          type: 'vanish_series',
          update: () => {
            if (player.body.position.x > 410 && !v1) {
              v1 = true;
              sfx.playSnap();
              setTimeout(() => { World.remove(world, fakeBoard1); }, 130);
            }
            if (player.body.position.x > 1050 && !v2) {
              v2 = true;
              sfx.playSnap();
              setTimeout(() => { World.remove(world, fakeBoard2); }, 130);
            }
          }
        });
      }
    },

    // Level 11: "Rolling Pin Valley" (Lengthened to 1600px + Checkpoint)
    {
      id: 11,
      title: "Rolling Pin Valley",
      width: 1600,
      spawn: { x: 100, y: 380 },
      exit: { x: 1460, y: 390 },
      checkpoint: { x: 820, y: 390 },
      build: () => {
        createCounter(0, 420, 720, 160);
        createSink(720, 440, 100, 150);
        createCounter(820, 420, 780, 160);

        // Ramp 1
        const ramp1 = Bodies.rectangle(550, 200, 220, 16, { isStatic: true, angle: -0.3 });
        const rollingPin1 = Bodies.circle(620, 140, 22, { isStatic: true, density: 0.01, friction: 0.05, label: 'hazard_pin' });
        // Ramp 2
        const ramp2 = Bodies.rectangle(1250, 200, 240, 16, { isStatic: true, angle: -0.32 });
        const rollingPin2 = Bodies.circle(1330, 130, 24, { isStatic: true, density: 0.01, friction: 0.05, label: 'hazard_pin' });

        World.add(world, [ramp1, rollingPin1, ramp2, rollingPin2]);

        const renderPin = (pin) => ({
          body: pin,
          render: (c) => {
            c.save();
            c.translate(pin.position.x, pin.position.y);
            c.rotate(pin.angle);
            c.fillStyle = '#C68B59';
            c.strokeStyle = '#2B2118';
            c.lineWidth = 2.5;
            c.beginPath();
            c.arc(0, 0, 22, 0, Math.PI * 2);
            c.fill();
            c.stroke();
            c.restore();
          }
        });
        levelObjects.push(renderPin(rollingPin1));
        levelObjects.push(renderPin(rollingPin2));

        let p1 = false;
        let p2 = false;
        levelTraps.push({
          type: 'pins',
          update: () => {
            if (player.body.position.x > 320 && !p1) {
              p1 = true;
              sfx.playSnap();
              Body.setStatic(rollingPin1, false);
              Body.setVelocity(rollingPin1, { x: -8, y: 2 });
            }
            if (player.body.position.x > 1020 && !p2) {
              p2 = true;
              sfx.playSnap();
              Body.setStatic(rollingPin2, false);
              Body.setVelocity(rollingPin2, { x: -9, y: 2 });
            }
          }
        });
      }
    },

    // Level 12: "Jammy Cavern" (Lengthened to 1600px + Checkpoint)
    {
      id: 12,
      title: "Jammy Cavern",
      width: 1600,
      spawn: { x: 100, y: 380 },
      exit: { x: 1480, y: 390 },
      checkpoint: { x: 840, y: 390 },
      build: () => {
        createCounter(0, 420, 1600, 160);
        // Low ceiling 1
        createPlank(450, 280, 360, 24, { isStatic: true });
        decorItems.push({ type: 'jam_splatter', x: 450, y: 295 });
        // Low ceiling 2
        createPlank(1200, 270, 360, 24, { isStatic: true });
        decorItems.push({ type: 'jam_splatter', x: 1200, y: 285 });

        levelTraps.push({
          type: 'jam_drag',
          update: () => {
            const p = player.body.position;
            if ((p.y < 320 && p.x > 270 && p.x < 630) || (p.y < 310 && p.x > 1020 && p.x < 1380)) {
              Body.setVelocity(player.body, { x: player.body.velocity.x * 0.5, y: 2 });
            }
          }
        });
      }
    },

    // Level 13: "The Inverted Switch" (Lengthened to 1650px + Checkpoint)
    {
      id: 13,
      title: "The Inverted Switch",
      width: 1650,
      spawn: { x: 100, y: 380 },
      exit: { x: 1520, y: 390 },
      checkpoint: { x: 880, y: 390 },
      build: () => {
        createCounter(0, 420, 1650, 160);
        const gate = Bodies.rectangle(1380, 220, 26, 180, { isStatic: true });
        World.add(world, gate);

        decorItems.push({ type: 'red_button', x: 520, y: 410 });
        decorItems.push({ type: 'red_button', x: 1180, y: 410 });

        let switchTriggered = false;
        levelTraps.push({
          type: 'button_troll',
          update: () => {
            if ((Math.abs(player.body.position.x - 520) < 30 || Math.abs(player.body.position.x - 1180) < 30) &&
                player.body.position.y > 360 && !switchTriggered) {
              switchTriggered = true;
              sfx.playSnap();
              showComicBubble(
                (player.body.position.x - cameraX) * (canvas.clientWidth / V_WIDTH),
                350 * (canvas.clientHeight / V_HEIGHT),
                "DOOR CLOSED!"
              );
              Body.setPosition(gate, { x: 1380, y: 340 });
            }
          }
        });
      }
    },

    // Level 14: "The Double Troll" (Lengthened to 1650px + Checkpoint)
    {
      id: 14,
      title: "The Double Troll",
      width: 1650,
      spawn: { x: 100, y: 380 },
      exit: { x: 1520, y: 390 },
      checkpoint: { x: 850, y: 390 },
      build: () => {
        createCounter(0, 420, 240, 160);
        createPlank(360, 420, 180, 22, { isStatic: true });
        createCounter(680, 420, 970, 160);

        const swatCeiling = createCupboard(360, 180, 180, 100);

        let airSwatTriggered = false;
        levelTraps.push({
          type: 'air_swat',
          update: () => {
            if (player.body.position.x > 260 && player.body.position.x < 480 && player.body.position.y < 330 && !airSwatTriggered) {
              airSwatTriggered = true;
              sfx.playSnap();
              Body.setPosition(swatCeiling, { x: swatCeiling.position.x, y: swatCeiling.position.y + 70 });
            }
          }
        });
      }
    },

    // Level 15: "The Kitchen Gauntlet" (Grand Master Finale - 1850px)
    {
      id: 15,
      title: "The Kitchen Gauntlet",
      width: 1850,
      spawn: { x: 80, y: 380 },
      exit: { x: 1720, y: 390 },
      checkpoint: { x: 920, y: 390 },
      build: () => {
        createCounter(0, 420, 240, 160);
        createSink(240, 440, 260, 150);

        // Seesaw 1
        const seesaw = Bodies.rectangle(370, 415, 200, 20, { friction: 0.2, label: 'cutting_board' });
        const pivot = Constraint.create({ pointA: { x: 370, y: 415 }, bodyB: seesaw, stiffness: 1, length: 0 });
        World.add(world, [seesaw, pivot]);

        // Middle Checkpoint Island
        createCounter(500, 420, 520, 160);

        // Rolling pin ramp
        const ramp = Bodies.rectangle(820, 210, 200, 16, { isStatic: true, angle: -0.3 });
        const rollingPin = Bodies.circle(880, 150, 22, { isStatic: true, density: 0.01, label: 'hazard_pin' });
        World.add(world, [ramp, rollingPin]);
        levelObjects.push({
          body: rollingPin,
          render: (c) => {
            c.save();
            c.translate(rollingPin.position.x, rollingPin.position.y);
            c.rotate(rollingPin.angle);
            c.fillStyle = '#C68B59';
            c.strokeStyle = '#2B2118';
            c.lineWidth = 2.5;
            c.beginPath();
            c.arc(0, 0, 22, 0, Math.PI * 2);
            c.fill();
            c.stroke();
            c.restore();
          }
        });

        // Second sink & final counter
        createSink(1020, 440, 180, 150);
        createCounter(1200, 420, 650, 160);
        decorItems.push({ type: 'toaster', x: 1500, y: 375 });

        let toastFired = false;
        let pinFired = false;
        let exitMoved = false;

        levelTraps.push({
          type: 'gauntlet',
          update: () => {
            if (player.body.position.x > 620 && !pinFired) {
              pinFired = true;
              sfx.playSnap();
              Body.setStatic(rollingPin, false);
              Body.setVelocity(rollingPin, { x: -8, y: 2 });
            }
            if (player.body.position.x > 1250 && !toastFired) {
              toastFired = true;
              sfx.playSnap();
              const toast = Bodies.rectangle(1500, 360, 36, 32, { label: 'hazard_toast' });
              World.add(world, toast);
              Body.setVelocity(toast, { x: -14, y: -2 });
            }
            if (player.body.position.x > 1620 && !exitMoved) {
              exitMoved = true;
              sfx.playBoing();
              exitZone.x = 1790;
            }
          }
        });
      }
    }
  ];

  // Helper physics builders
  function createCounter(x, y, w, h) {
    const body = Bodies.rectangle(x + w / 2, y + h / 2, w, h, {
      isStatic: true,
      friction: 0.8,
      label: 'counter'
    });
    World.add(world, body);
    levelObjects.push({
      body,
      render: (c) => {
        c.fillStyle = '#C68B59';
        c.fillRect(x, y, w, h);
        c.lineWidth = 2.5;
        c.strokeStyle = '#2B2118';
        c.strokeRect(x, y, w, h);

        c.fillStyle = '#DFC09E';
        c.fillRect(x, y, w, 12);
        c.strokeRect(x, y, w, 12);
      }
    });
    return body;
  }

  function createPlank(x, y, w, h, options) {
    const body = Bodies.rectangle(x, y, w, h, options);
    World.add(world, body);
    levelObjects.push({
      body,
      render: (c) => {
        c.save();
        c.translate(body.position.x, body.position.y);
        c.rotate(body.angle);
        c.fillStyle = '#C68B59';
        c.strokeStyle = '#2B2118';
        c.lineWidth = 2.5;
        c.fillRect(-w / 2, -h / 2, w, h);
        c.strokeRect(-w / 2, -h / 2, w, h);
        c.restore();
      }
    });
    return body;
  }

  function createCupboard(x, y, w, h) {
    const body = Bodies.rectangle(x, y, w, h, { isStatic: true, label: 'cupboard' });
    World.add(world, body);
    levelObjects.push({
      body,
      render: (c) => {
        c.save();
        c.translate(body.position.x, body.position.y);
        c.fillStyle = '#FAF6ED';
        c.strokeStyle = '#2B2118';
        c.lineWidth = 2.5;
        c.fillRect(-w / 2, -h / 2, w, h);
        c.strokeRect(-w / 2, -h / 2, w, h);
        c.fillStyle = '#2B2118';
        c.fillRect(-10, h / 2 - 20, 20, 6);
        c.restore();
      }
    });
    return body;
  }

  function createSink(x, y, w, h) {
    decorItems.push({ type: 'sink', x, y, w, h });
  }

  // --- LOAD LEVEL ---
  function loadLevel(lvlNum, respawnAtCheckpoint = false) {
    currentLevel = lvlNum;
    if (engine) {
      World.clear(world);
      Engine.clear(engine);
    }

    engine = Engine.create({ gravity: { y: 1.25 } });
    world = engine.world;

    levelObjects = [];
    levelTraps = [];
    decorItems = [];
    particles = [];

    const def = LEVEL_DEFINITIONS[lvlNum - 1];
    currentLevelWidth = def.width || 960;
    exitZone = { x: def.exit.x, y: def.exit.y, w: 60, h: 70 };

    // Setup Checkpoint
    if (def.checkpoint) {
      checkpointObj = {
        x: def.checkpoint.x,
        y: def.checkpoint.y,
        reached: respawnAtCheckpoint && activeCheckpoint ? true : false,
        flagProgress: respawnAtCheckpoint && activeCheckpoint ? 1.0 : 0
      };
    } else {
      checkpointObj = null;
      activeCheckpoint = null;
    }

    // Build layout
    def.build();

    // Spawn player (at checkpoint if respawning there)
    const spawnX = respawnAtCheckpoint && activeCheckpoint ? activeCheckpoint.x : def.spawn.x;
    const spawnY = respawnAtCheckpoint && activeCheckpoint ? activeCheckpoint.y : def.spawn.y;
    const savedFood = respawnAtCheckpoint && activeCheckpoint ? activeCheckpoint.foodIntact : null;

    createFridgePlayer(spawnX, spawnY, savedFood);
    cameraX = Math.max(0, Math.min(currentLevelWidth - V_WIDTH, spawnX - V_WIDTH * 0.35));

    // Update HUD
    document.getElementById('hud-level-title').textContent = `Level ${lvlNum}: ${def.title}`;
    updateFoodTrackerHUD();
    document.getElementById('hud-magnet-badge').classList.toggle('hidden', !eggMagnetActive);
    document.getElementById('hud-checkpoint-badge').classList.toggle('hidden', !(checkpointObj && checkpointObj.reached));

    // Collisions
    Events.on(engine, 'collisionStart', (e) => {
      e.pairs.forEach((pair) => {
        const labels = [pair.bodyA.label, pair.bodyB.label];

        if (labels.some(l => l && l.startsWith('hazard_'))) {
          if (labels.includes('fridge') || labels.includes('fridge_wheel')) {
            killPlayer('DOH!', pair.bodyA.position.x, pair.bodyA.position.y);
          }
        }

        player.food.forEach(item => {
          if (item.body && (pair.bodyA === item.body || pair.bodyB === item.body) && item.intact) {
            const relVel = Vector.magnitude(Vector.sub(pair.bodyA.velocity, pair.bodyB.velocity));
            if (relVel > 6.8) {
              item.intact = false;
              sfx.playSplat();
              updateFoodTrackerHUD();
            }
          }
        });
      });
    });

    gameState = 'PLAYING';
    crazy.gameplayStart();
  }

  function updateFoodTrackerHUD() {
    const eggIcon = document.getElementById('tracker-egg');
    const milkIcon = document.getElementById('tracker-milk');
    const jamIcon = document.getElementById('tracker-jam');

    const egg = player.food.find(f => f.type === 'egg');
    const milk = player.food.find(f => f.type === 'milk');
    const jam = player.food.find(f => f.type === 'jam');

    eggIcon.classList.toggle('lost', !egg || !egg.intact);
    milkIcon.classList.toggle('lost', !milk || !milk.intact);
    jamIcon.classList.toggle('lost', !jam || !jam.intact);
  }

  // --- VICTORY & LEVEL COMPLETION ---
  function checkLevelComplete() {
    if (gameState !== 'PLAYING') return;

    // Check Checkpoint reach
    if (checkpointObj && !checkpointObj.reached) {
      if (player.body.position.x >= checkpointObj.x) {
        checkpointObj.reached = true;
        sfx.playCheckpoint();
        document.getElementById('hud-checkpoint-badge').classList.remove('hidden');

        activeCheckpoint = {
          x: checkpointObj.x,
          y: checkpointObj.y,
          foodIntact: player.food.map(f => f.intact)
        };

        // Little celebratory star particles
        for (let i = 0; i < 8; i++) {
          particles.push({
            x: checkpointObj.x,
            y: checkpointObj.y - 40,
            vx: (Math.random() - 0.5) * 5,
            vy: -Math.random() * 4 - 2,
            r: 4,
            color: '#F6C344',
            life: 1.0,
            decay: 0.03
          });
        }
      }
    }

    const fPos = player.body.position;
    if (Math.abs(fPos.x - exitZone.x) < 38 && Math.abs(fPos.y - exitZone.y) < 55) {
      gameState = 'WIN';
      activeCheckpoint = null; // Clear checkpoint on stage clear
      sfx.playWin();
      crazy.happytime();
      crazy.gameplayStop();

      let starsCount = 1;
      player.food.forEach(item => {
        if (item.body && item.intact && Vector.magnitude(Vector.sub(item.body.position, player.body.position)) < 90) {
          starsCount++;
        }
      });
      starsCount = Math.min(3, starsCount);

      const currentBest = gameData.stars[currentLevel] || 0;
      if (starsCount > currentBest) {
        gameData.stars[currentLevel] = starsCount;
      }

      if (currentLevel < 15) {
        gameData.unlockedLevel = Math.max(gameData.unlockedLevel, currentLevel + 1);
        saveGameData();
        showWinModal(starsCount);
      } else {
        gameData.unlockedLevel = 15;
        if (!gameData.unlockedSkins.includes('crown')) {
          gameData.unlockedSkins.push('crown');
        }
        saveGameData();
        showFinaleModal();
      }
    }

    if (fPos.y > 540) {
      killPlayer('SPLASH!', fPos.x, 500);
    }
  }

  function showWinModal(stars) {
    const modal = document.getElementById('win-modal');
    document.getElementById('win-level-title').textContent = `Stage ${currentLevel} Cleared!`;
    const starsContainer = document.getElementById('win-stars-display');
    starsContainer.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      starsContainer.innerHTML += (i < stars ? SVG_STAR_FILLED : SVG_STAR_EMPTY);
    }

    const comments = [
      'Phew! You made it out alive!',
      'Careful delivery! Breakfast preserved!',
      'Master Fridge Navigator! Perfect 3 Stars!'
    ];
    document.getElementById('win-comment').textContent = comments[stars - 1] || comments[0];
    modal.classList.remove('hidden');
  }

  function showFinaleModal() {
    const modal = document.getElementById('finale-modal');
    document.getElementById('finale-stars').textContent = `${getTotalStars()} / 45`;
    modal.classList.remove('hidden');
  }

  // --- GAME UPDATE & RENDER LOOP ---
  let lastTime = performance.now();

  function gameLoop(now) {
    requestAnimationFrame(gameLoop);
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    if (gameState === 'PLAYING' || gameState === 'DEAD') {
      handlePlayerInput(now);
      Engine.update(engine, 1000 / 60);

      // Smooth horizontal camera tracking
      const targetCamX = player.body.position.x - V_WIDTH * 0.35;
      cameraX += (targetCamX - cameraX) * 0.1;
      cameraX = Math.max(0, Math.min(currentLevelWidth - V_WIDTH, cameraX));

      // Update level traps
      levelTraps.forEach(trap => {
        if (trap.update) trap.update();
      });

      // Update checkpoint flag animation
      if (checkpointObj && checkpointObj.reached && checkpointObj.flagProgress < 1.0) {
        checkpointObj.flagProgress = Math.min(1.0, checkpointObj.flagProgress + 0.05);
      }

      checkLevelComplete();
    }

    render(now);
  }

  // --- FORGIVING & KID-FRIENDLY CONTROLS: DOUBLE JUMP, COYOTE TIME & JUMP BUFFER ---
  function handlePlayerInput(now) {
    if (gameState !== 'PLAYING') return;

    const fBody = player.body;
    const lWheel = player.leftWheel;
    const rWheel = player.rightWheel;

    const moveForce = 0.0036;
    const rollSpeed = 0.19;

    if (keys.right) {
      player.facing = 1;
      Body.applyForce(fBody, fBody.position, { x: moveForce, y: 0 });
      Body.setAngularVelocity(lWheel, rollSpeed);
      Body.setAngularVelocity(rWheel, rollSpeed);
    } else if (keys.left) {
      player.facing = -1;
      Body.applyForce(fBody, fBody.position, { x: -moveForce, y: 0 });
      Body.setAngularVelocity(lWheel, -rollSpeed);
      Body.setAngularVelocity(rWheel, -rollSpeed);
    }

    // Check if wheels are on ground
    const onGround = (lWheel.velocity.y > -0.25 && rWheel.velocity.y > -0.25) && Math.abs(fBody.velocity.y) < 1.2;
    if (onGround) {
      player.isGrounded = true;
      player.lastGroundedTime = now;
      player.jumpsLeft = 2; // Refresh double jump on landing
    } else {
      player.isGrounded = false;
    }

    // Check Jump Trigger (Grounded Jump with Coyote Time & Jump Buffer, or Mid-Air Double Jump)
    const withinJumpBuffer = (now - lastJumpPressTime) < JUMP_BUFFER_MS;
    const withinCoyoteTime = (now - player.lastGroundedTime) < COYOTE_TIME_MS;

    if (withinJumpBuffer) {
      if (player.isGrounded || withinCoyoteTime) {
        // --- 1ST JUMP (GROUNDED) ---
        lastJumpPressTime = -9999;
        player.lastGroundedTime = -9999;
        player.jumpsLeft = 1;
        player.lastJumpTime = now;

        sfx.playBoing();
        Body.setVelocity(fBody, { x: fBody.velocity.x * 1.05, y: -11.0 });
        Body.setVelocity(lWheel, { x: lWheel.velocity.x, y: -9.5 });
        Body.setVelocity(rWheel, { x: rWheel.velocity.x, y: -9.5 });

        // Dust puff
        for (let i = 0; i < 5; i++) {
          particles.push({
            x: fBody.position.x + (Math.random() - 0.5) * 24,
            y: lWheel.position.y + 4,
            vx: (Math.random() - 0.5) * 3,
            vy: -Math.random() * 2,
            r: 3,
            color: '#DFC09E',
            life: 1.0,
            decay: 0.05
          });
        }
      } else if (player.jumpsLeft === 1 && (now - player.lastJumpTime) > 130) {
        // --- 2ND JUMP (DOUBLE JUMP IN MID-AIR: 65% OF FIRST JUMP) ---
        lastJumpPressTime = -9999;
        player.jumpsLeft = 0;
        player.lastJumpTime = now;

        sfx.playDoubleJump();
        // Snappy trajectory correction
        Body.setVelocity(fBody, { x: fBody.velocity.x * 1.02, y: -7.5 });
        Body.setVelocity(lWheel, { x: lWheel.velocity.x, y: -6.5 });
        Body.setVelocity(rWheel, { x: rWheel.velocity.x, y: -6.5 });

        // Cute white/cream steam puffs under the wheels
        for (let i = 0; i < 6; i++) {
          particles.push({
            x: fBody.position.x + (Math.random() - 0.5) * 22,
            y: lWheel.position.y + 2,
            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 2 + 1,
            r: Math.random() * 5 + 4,
            color: 'rgba(255, 250, 240, 0.85)',
            life: 1.0,
            decay: 0.06
          });
        }
      }
    }
  }

  // --- ARTISANAL VECTOR CANVAS RENDERING ---
  function render(now) {
    ctx.clearRect(0, 0, V_WIDTH, V_HEIGHT);

    if (gameState === 'MENU') {
      drawChicMenuKitchen(now);
      drawParticles();
      return;
    }

    // Gameplay background with camera offset
    drawKitchenBackdrop();

    ctx.save();
    ctx.translate(-cameraX, 0);

    // Decorative kitchen elements
    drawDecorations();

    // Checkpoint Flag
    if (checkpointObj) {
      drawCheckpointFlag(checkpointObj.x, checkpointObj.y, checkpointObj.flagProgress);
    }

    // Exit Door
    if (exitZone) {
      drawExitGoal(exitZone.x, exitZone.y);
    }

    // Physical Level Platforms & Objects
    levelObjects.forEach(obj => {
      if (obj.render) obj.render(ctx);
    });

    // Fridge Character & Food Stack
    if (player.body) {
      drawFridgeCharacter();
      drawFoodStack();
    }

    // Particles
    drawParticles();

    ctx.restore();
  }

  // --- CHIC TITLE SCREEN BACKGROUND (Warm morning sunbeams & steaming cup) ---
  function drawChicMenuKitchen(now) {
    // 1. Warm Cream Tile Wall
    ctx.fillStyle = '#F7F3E9';
    ctx.fillRect(0, 0, V_WIDTH, V_HEIGHT);

    // Grout lines
    ctx.strokeStyle = 'rgba(210, 198, 180, 0.45)';
    ctx.lineWidth = 1.5;
    const tileSize = 60;
    for (let x = 0; x < V_WIDTH; x += tileSize) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, V_HEIGHT); ctx.stroke();
    }
    for (let y = 0; y < V_HEIGHT; y += tileSize) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(V_WIDTH, y); ctx.stroke();
    }

    // Large kitchen window with morning sky
    ctx.save();
    ctx.fillStyle = '#E8F2F8';
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 3.5;
    ctx.fillRect(60, 40, 180, 220);
    ctx.strokeRect(60, 40, 180, 220);
    ctx.beginPath();
    ctx.moveTo(150, 40); ctx.lineTo(150, 260);
    ctx.moveTo(60, 150); ctx.lineTo(240, 150);
    ctx.stroke();

    // Oblique morning sunbeams cutting through
    ctx.fillStyle = 'rgba(255, 242, 175, 0.22)';
    ctx.beginPath();
    ctx.moveTo(150, 40);
    ctx.lineTo(580, 540);
    ctx.lineTo(180, 540);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Hanging potted plant
    drawHangingPlant(820, 30);

    // Warm Oak Countertop in foreground
    ctx.fillStyle = '#C68B59';
    ctx.fillRect(0, 430, V_WIDTH, 110);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#2B2118';
    ctx.strokeRect(0, 430, V_WIDTH, 110);
    ctx.fillStyle = '#DFC09E';
    ctx.fillRect(0, 430, V_WIDTH, 14);
    ctx.strokeRect(0, 430, V_WIDTH, 14);

    // Warm ceramic coffee mug with animated curling steam
    const mugX = 170;
    const mugY = 415;
    ctx.save();
    ctx.fillStyle = '#FAF6ED';
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 2.5;
    ctx.fillRect(mugX - 16, mugY - 26, 32, 26);
    ctx.strokeRect(mugX - 16, mugY - 26, 32, 26);
    // Handle
    ctx.beginPath();
    ctx.arc(mugX + 16, mugY - 13, 7, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();

    // Steam curls
    const t = now * 0.003;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 2;
    for (let s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      const sx = mugX + s * 6;
      ctx.moveTo(sx, mugY - 28);
      ctx.bezierCurveTo(
        sx + Math.sin(t + s) * 8, mugY - 45,
        sx - Math.cos(t + s) * 8, mugY - 60,
        sx, mugY - 75
      );
      ctx.stroke();
    }
    ctx.restore();

    // Animated cute fridge hopping happily on the oak counter!
    const hopY = Math.abs(Math.sin(now * 0.005)) * 14;
    drawAnimatedMenuFridge(760, 410 - hopY);
  }

  function drawAnimatedMenuFridge(x, y) {
    const skin = SKINS.find(s => s.id === gameData.selectedSkin) || SKINS[0];
    ctx.save();
    ctx.translate(x, y);

    // Springs
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-16, 28); ctx.lineTo(-16, 42);
    ctx.moveTo(16, 28); ctx.lineTo(16, 42);
    ctx.stroke();

    ctx.fillStyle = '#4A3B2C';
    ctx.beginPath();
    ctx.arc(-16, 42, 9, 0, Math.PI * 2);
    ctx.arc(16, 42, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Body
    ctx.fillStyle = skin.color;
    ctx.beginPath();
    ctx.roundRect(-24, -36, 48, 66, 8);
    ctx.fill();
    ctx.stroke();

    if (skin.isPattern) {
      ctx.fillStyle = '#2B2118';
      ctx.beginPath();
      ctx.ellipse(-10, -10, 8, 12, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(-24, -10); ctx.lineTo(24, -10);
    ctx.stroke();

    // Cartoon Eyes looking happily
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(-8, -22, 6.5, 0, Math.PI * 2);
    ctx.arc(8, -22, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#2B2118';
    ctx.beginPath();
    ctx.arc(-6, -22, 2.5, 0, Math.PI * 2);
    ctx.arc(10, -22, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Food on roof
    drawHandcraftedEggCarton(-14, -46);
    drawHandcraftedMilkBottle(4, -50);
    drawHandcraftedJamJar(-4, -62);

    if (skin.isCrown) {
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.moveTo(-14, -36);
      ctx.lineTo(-14, -50);
      ctx.lineTo(-7, -42);
      ctx.lineTo(0, -54);
      ctx.lineTo(7, -42);
      ctx.lineTo(14, -50);
      ctx.lineTo(14, -36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawKitchenBackdrop() {
    ctx.fillStyle = '#F7F3E9';
    ctx.fillRect(0, 0, V_WIDTH, V_HEIGHT);

    ctx.strokeStyle = 'rgba(210, 198, 180, 0.45)';
    ctx.lineWidth = 1.5;
    const tileSize = 60;
    const offsetX = -(cameraX * 0.3) % tileSize;
    for (let x = offsetX; x < V_WIDTH; x += tileSize) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, V_HEIGHT); ctx.stroke();
    }
    for (let y = 0; y < V_HEIGHT; y += tileSize) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(V_WIDTH, y); ctx.stroke();
    }

    // Windows with morning light
    ctx.save();
    ctx.fillStyle = '#E8F2F8';
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 3;
    const winX = 80 - cameraX * 0.2;
    ctx.fillRect(winX, 60, 140, 160);
    ctx.strokeRect(winX, 60, 140, 160);
    ctx.beginPath();
    ctx.moveTo(winX + 70, 60); ctx.lineTo(winX + 70, 220);
    ctx.moveTo(winX, 140); ctx.lineTo(winX + 140, 140);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 240, 180, 0.16)';
    ctx.beginPath();
    ctx.moveTo(winX + 70, 60);
    ctx.lineTo(winX + 180, 420);
    ctx.lineTo(winX - 20, 420);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHangingPlant(x, y) {
    ctx.save();
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x, y + 40);
    ctx.stroke();
    ctx.fillStyle = '#D97D54';
    ctx.fillRect(x - 18, y + 40, 36, 26);
    ctx.strokeRect(x - 18, y + 40, 36, 26);
    ctx.fillStyle = '#48A968';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(x + i * 8, y + 36, 12, 6, i * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCheckpointFlag(x, y, progress) {
    ctx.save();
    ctx.translate(x, y);

    // Pole
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 25);
    ctx.lineTo(0, -60);
    ctx.stroke();

    // Checkered kitchen tea towel flag
    const flagY = -20 - progress * 35;
    const flagW = 28;
    const flagH = 20;

    ctx.fillStyle = '#DE4B43';
    ctx.fillRect(0, flagY, flagW, flagH);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#2B2118';
    ctx.strokeRect(0, flagY, flagW, flagH);

    // Checkered pattern
    ctx.fillStyle = '#FAF6ED';
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        if ((row + col) % 2 === 0) {
          ctx.fillRect(col * (flagW / 3), flagY + row * (flagH / 2), flagW / 3, flagH / 2);
        }
      }
    }
    ctx.strokeRect(0, flagY, flagW, flagH);

    ctx.restore();
  }

  function drawDecorations() {
    decorItems.forEach(item => {
      if (item.type === 'sink') {
        ctx.save();
        ctx.fillStyle = '#C8D3DB';
        ctx.fillRect(item.x, item.y, item.w, item.h);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#2B2118';
        ctx.strokeRect(item.x, item.y, item.w, item.h);

        ctx.fillStyle = 'rgba(110, 185, 220, 0.65)';
        ctx.fillRect(item.x + 8, item.y + 20, item.w - 16, item.h - 20);

        ctx.fillStyle = '#FFFFFF';
        for (let bx = item.x + 20; bx < item.x + item.w - 20; bx += 24) {
          ctx.beginPath();
          ctx.arc(bx, item.y + 22, 6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (item.type === 'toaster') {
        ctx.save();
        ctx.fillStyle = '#E0E0E0';
        ctx.strokeStyle = '#2B2118';
        ctx.lineWidth = 2.5;
        ctx.fillRect(item.x - 22, item.y - 18, 44, 36);
        ctx.strokeRect(item.x - 22, item.y - 18, 44, 36);
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(item.x - 14, item.y - 18, 8, 4);
        ctx.fillRect(item.x + 6, item.y - 18, 8, 4);
        ctx.restore();
      } else if (item.type === 'fan') {
        ctx.save();
        ctx.strokeStyle = '#2B2118';
        ctx.lineWidth = 2.5;
        ctx.fillStyle = '#72C4A8';
        ctx.beginPath();
        ctx.arc(item.x, item.y - 16, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeRect(item.x - 4, item.y + 8, 8, 16);
        ctx.fillRect(item.x - 16, item.y + 24, 32, 6);
        ctx.strokeRect(item.x - 16, item.y + 24, 32, 6);
        ctx.restore();
      } else if (item.type === 'red_button') {
        ctx.save();
        ctx.fillStyle = '#DE4B43';
        ctx.strokeStyle = '#2B2118';
        ctx.lineWidth = 2.5;
        ctx.fillRect(item.x - 18, item.y - 8, 36, 12);
        ctx.strokeRect(item.x - 18, item.y - 8, 36, 12);
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('EXIT', item.x - 10, item.y + 1);
        ctx.restore();
      }
    });
  }

  function drawExitGoal(x, y) {
    ctx.save();
    ctx.fillStyle = '#48A968';
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 3;
    ctx.fillRect(x - 28, y - 55, 56, 80);
    ctx.strokeRect(x - 28, y - 55, 56, 80);

    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(x + 16, y - 15, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x - 22, y - 72, 44, 14);
    ctx.strokeRect(x - 22, y - 72, 44, 14);
    ctx.fillStyle = '#48A968';
    ctx.font = 'bold 10px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('EXIT', x, y - 61);

    ctx.fillStyle = '#8C5833';
    ctx.fillRect(x - 32, y + 22, 64, 8);
    ctx.strokeRect(x - 32, y + 22, 64, 8);
    ctx.restore();
  }

  function drawFridgeCharacter() {
    const b = player.body;
    const lW = player.leftWheel;
    const rW = player.rightWheel;
    const skin = SKINS.find(s => s.id === gameData.selectedSkin) || SKINS[0];

    ctx.save();

    // Springs
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(b.position.x - 16, b.position.y + 30);
    ctx.lineTo(lW.position.x, lW.position.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(b.position.x + 16, b.position.y + 30);
    ctx.lineTo(rW.position.x, rW.position.y);
    ctx.stroke();

    // Feet wheels
    ctx.fillStyle = '#4A3B2C';
    ctx.beginPath();
    ctx.arc(lW.position.x, lW.position.y, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(rW.position.x, rW.position.y, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fridge Body
    ctx.translate(b.position.x, b.position.y);
    ctx.rotate(b.angle);

    const fW = 46;
    const fH = 68;
    const rad = 8;

    ctx.fillStyle = skin.color;
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.roundRect(-fW / 2, -fH / 2, fW, fH, rad);
    ctx.fill();
    ctx.stroke();

    if (skin.isPattern) {
      ctx.fillStyle = '#2B2118';
      ctx.beginPath();
      ctx.ellipse(-10, -12, 8, 12, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(12, 16, 10, 8, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(-fW / 2, -10);
    ctx.lineTo(fW / 2, -10);
    ctx.stroke();

    ctx.fillStyle = skin.handle;
    const handleX = player.facing === 1 ? fW / 2 - 8 : -fW / 2 + 3;
    ctx.fillRect(handleX, -4, 5, 18);
    ctx.strokeRect(handleX, -4, 5, 18);

    // Magnets
    ctx.fillStyle = '#DE4B43';
    ctx.beginPath();
    ctx.arc(-8, 14, 4, 0, Math.PI * 2);
    ctx.fill();

    // Expressive Cartoon Eyes
    let lookDirX = player.facing * 3;
    let lookDirY = 0;

    if (player.eyesTarget) {
      const dx = player.eyesTarget.x - b.position.x;
      const dy = player.eyesTarget.y - b.position.y;
      const angleToTrap = Math.atan2(dy, dx);
      lookDirX = Math.cos(angleToTrap) * 4;
      lookDirY = Math.sin(angleToTrap) * 4;
    }

    const eyeSize = 6.5;
    const eyeY = -22;

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-8, eyeY, eyeSize, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(8, eyeY, eyeSize, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#2B2118';
    ctx.beginPath();
    ctx.arc(-8 + lookDirX, eyeY + lookDirY, 2.5, 0, Math.PI * 2);
    ctx.arc(8 + lookDirX, eyeY + lookDirY, 2.5, 0, Math.PI * 2);
    ctx.fill();

    if (skin.isCrown) {
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.moveTo(-16, -fH / 2);
      ctx.lineTo(-16, -fH / 2 - 14);
      ctx.lineTo(-8, -fH / 2 - 8);
      ctx.lineTo(0, -fH / 2 - 18);
      ctx.lineTo(8, -fH / 2 - 8);
      ctx.lineTo(16, -fH / 2 - 14);
      ctx.lineTo(16, -fH / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  // --- HAND-DRAWN VECTOR FOOD ON HEAD ---
  function drawFoodStack() {
    player.food.forEach(item => {
      if (!item.body || !item.intact) return;
      const b = item.body;
      ctx.save();
      ctx.translate(b.position.x, b.position.y);
      ctx.rotate(b.angle);

      if (item.type === 'egg') {
        drawHandcraftedEggCarton(0, 0);
      } else if (item.type === 'milk') {
        drawHandcraftedMilkBottle(0, 0);
      } else if (item.type === 'jam') {
        drawHandcraftedJamJar(0, 0);
      }
      ctx.restore();
    });
  }

  function drawHandcraftedEggCarton(cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#2B2118';

    // Carton box base
    ctx.fillStyle = '#D8C2A7';
    ctx.beginPath();
    ctx.roundRect(-11, -7, 22, 14, 3);
    ctx.fill();
    ctx.stroke();

    // Two white eggs visible inside
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-5, -3, 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(5, -3, 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Carton divider line
    ctx.beginPath();
    ctx.moveTo(-11, 1); ctx.lineTo(11, 1);
    ctx.stroke();
    ctx.restore();
  }

  function drawHandcraftedMilkBottle(cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#2B2118';

    // Glass bottle with milk
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-4, -12);
    ctx.lineTo(4, -12);
    ctx.lineTo(4, -7);
    ctx.lineTo(7, -3);
    ctx.lineTo(7, 11);
    ctx.lineTo(-7, 11);
    ctx.lineTo(-7, -3);
    ctx.lineTo(-4, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Blue retro cap
    ctx.fillStyle = '#4A89DC';
    ctx.fillRect(-5, -14, 10, 4);
    ctx.strokeRect(-5, -14, 10, 4);

    // Milk wave line
    ctx.strokeStyle = '#DCE8F5';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-5, 2); ctx.lineTo(5, 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawHandcraftedJamJar(cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#2B2118';

    // Red strawberry jam jar
    ctx.fillStyle = '#DE4B43';
    ctx.beginPath();
    ctx.roundRect(-8, -6, 16, 14, 3);
    ctx.fill();
    ctx.stroke();

    // Gingham checkered lid
    ctx.fillStyle = '#FAF6ED';
    ctx.fillRect(-9, -10, 18, 5);
    ctx.strokeRect(-9, -10, 18, 5);
    ctx.strokeStyle = '#DE4B43';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -10); ctx.lineTo(-4, -5);
    ctx.moveTo(0, -10); ctx.lineTo(2, -5);
    ctx.moveTo(6, -10); ctx.lineTo(8, -5);
    ctx.stroke();

    // Label on jar
    ctx.fillStyle = '#FAF6ED';
    ctx.strokeStyle = '#2B2118';
    ctx.lineWidth = 1.2;
    ctx.fillRect(-5, -2, 10, 7);
    ctx.strokeRect(-5, -2, 10, 7);
    ctx.fillStyle = '#DE4B43';
    ctx.beginPath();
    ctx.arc(0, 1.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // --- UI CONTROLS & EVENT LISTENERS ---
  function setupInputs() {
    window.addEventListener('keydown', (e) => {
      sfx.init();
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'KeyQ') keys.left = true;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'KeyZ') {
        lastJumpPressTime = performance.now();
      }
      if (e.code === 'KeyR') {
        if (gameState === 'PLAYING') loadLevel(currentLevel, false);
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'KeyQ') keys.left = false;
    });

    const bindTouchMove = (id, keyName) => {
      const el = document.getElementById(id);
      if (!el) return;
      const start = (e) => {
        e.preventDefault();
        sfx.init();
        keys[keyName] = true;
        el.classList.add('active');
      };
      const end = (e) => {
        e.preventDefault();
        keys[keyName] = false;
        el.classList.remove('active');
      };
      el.addEventListener('mousedown', start);
      el.addEventListener('mouseup', end);
      el.addEventListener('mouseleave', end);
      el.addEventListener('touchstart', start, { passive: false });
      el.addEventListener('touchend', end, { passive: false });
      el.addEventListener('touchcancel', end, { passive: false });
    };

    bindTouchMove('btn-touch-left', 'left');
    bindTouchMove('btn-touch-right', 'right');

    const jumpBtn = document.getElementById('btn-touch-jump');
    if (jumpBtn) {
      const triggerJump = (e) => {
        e.preventDefault();
        sfx.init();
        lastJumpPressTime = performance.now();
        jumpBtn.classList.add('active');
      };
      const endJump = (e) => {
        e.preventDefault();
        jumpBtn.classList.remove('active');
      };
      jumpBtn.addEventListener('mousedown', triggerJump);
      jumpBtn.addEventListener('mouseup', endJump);
      jumpBtn.addEventListener('mouseleave', endJump);
      jumpBtn.addEventListener('touchstart', triggerJump, { passive: false });
      jumpBtn.addEventListener('touchend', endJump, { passive: false });
    }

    document.getElementById('btn-hud-restart').addEventListener('click', () => {
      sfx.playClick();
      loadLevel(currentLevel, false);
    });

    document.getElementById('btn-hud-menu').addEventListener('click', () => {
      sfx.playClick();
      gameState = 'MENU';
      document.getElementById('menu-screen').classList.remove('hidden');
      document.getElementById('game-hud').classList.add('hidden');
      document.getElementById('touch-controls').classList.add('hidden');
      updateMenuStars();
    });

    document.getElementById('btn-skip-level-ad').addEventListener('click', () => {
      sfx.playClick();
      crazy.showRewardedAd(() => {
        gameData.unlockedLevel = Math.max(gameData.unlockedLevel, currentLevel + 1);
        if (!gameData.stars[currentLevel]) {
          gameData.stars[currentLevel] = 1;
        }
        saveGameData();
        if (currentLevel < 15) {
          loadLevel(currentLevel + 1, false);
        } else {
          showFinaleModal();
        }
      });
    });

    document.getElementById('btn-egg-magnet-ad').addEventListener('click', () => {
      sfx.playClick();
      crazy.showRewardedAd(() => {
        eggMagnetActive = true;
        loadLevel(currentLevel, false);
      });
    });

    document.getElementById('btn-play').addEventListener('click', () => {
      sfx.playClick();
      document.getElementById('menu-screen').classList.add('hidden');
      document.getElementById('game-hud').classList.remove('hidden');
      document.getElementById('touch-controls').classList.remove('hidden');
      loadLevel(gameData.unlockedLevel || 1, false);
    });

    document.getElementById('btn-levels').addEventListener('click', () => {
      sfx.playClick();
      renderLevelsGrid();
      document.getElementById('levels-modal').classList.remove('hidden');
    });

    document.getElementById('btn-close-levels').addEventListener('click', () => {
      sfx.playClick();
      document.getElementById('levels-modal').classList.add('hidden');
    });

    document.getElementById('btn-skins').addEventListener('click', () => {
      sfx.playClick();
      renderSkinsGrid();
      document.getElementById('skins-modal').classList.remove('hidden');
    });

    document.getElementById('btn-close-skins').addEventListener('click', () => {
      sfx.playClick();
      document.getElementById('skins-modal').classList.add('hidden');
    });

    document.getElementById('btn-win-replay').addEventListener('click', () => {
      sfx.playClick();
      document.getElementById('win-modal').classList.add('hidden');
      loadLevel(currentLevel, false);
    });

    document.getElementById('btn-win-next').addEventListener('click', () => {
      sfx.playClick();
      document.getElementById('win-modal').classList.add('hidden');
      if (currentLevel < 15) {
        loadLevel(currentLevel + 1, false);
      }
    });

    document.getElementById('btn-finale-skins').addEventListener('click', () => {
      sfx.playClick();
      gameData.selectedSkin = 'crown';
      saveGameData();
      document.getElementById('finale-modal').classList.add('hidden');
      renderSkinsGrid();
      document.getElementById('skins-modal').classList.remove('hidden');
    });

    document.getElementById('btn-finale-levels').addEventListener('click', () => {
      sfx.playClick();
      document.getElementById('finale-modal').classList.add('hidden');
      renderLevelsGrid();
      document.getElementById('levels-modal').classList.remove('hidden');
    });
  }

  // --- MODAL RENDERING (Zero Emojis - Handcrafted SVGs) ---
  function renderLevelsGrid() {
    const container = document.getElementById('levels-grid-container');
    container.innerHTML = '';

    for (let i = 1; i <= 15; i++) {
      const card = document.createElement('div');
      card.className = 'level-card';
      const isUnlocked = i <= gameData.unlockedLevel;

      if (!isUnlocked) {
        card.classList.add('locked');
      }

      const numEl = document.createElement('div');
      numEl.className = 'lvl-num';
      numEl.textContent = i;

      const starsRow = document.createElement('div');
      starsRow.className = 'lvl-stars-row';
      const earned = gameData.stars[i] || 0;

      if (isUnlocked) {
        for (let s = 0; s < 3; s++) {
          starsRow.innerHTML += (s < earned ? SVG_STAR_FILLED : SVG_STAR_EMPTY);
        }
      } else {
        starsRow.innerHTML = SVG_LOCK;
      }

      card.appendChild(numEl);
      card.appendChild(starsRow);

      if (isUnlocked) {
        card.addEventListener('click', () => {
          sfx.playClick();
          document.getElementById('levels-modal').classList.add('hidden');
          document.getElementById('menu-screen').classList.add('hidden');
          document.getElementById('game-hud').classList.remove('hidden');
          document.getElementById('touch-controls').classList.remove('hidden');
          loadLevel(i, false);
        });
      }

      container.appendChild(card);
    }
  }

  function renderSkinsGrid() {
    const container = document.getElementById('skins-grid-container');
    container.innerHTML = '';
    updateSkinUnlocks();

    SKINS.forEach(skin => {
      const isUnlocked = gameData.unlockedSkins.includes(skin.id);
      const isSelected = gameData.selectedSkin === skin.id;

      const card = document.createElement('div');
      card.className = `skin-card ${isSelected ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`;

      const previewCanvas = document.createElement('canvas');
      previewCanvas.width = 70;
      previewCanvas.height = 80;
      previewCanvas.className = 'skin-preview-canvas';
      drawSkinPreview(previewCanvas, skin);

      const nameEl = document.createElement('div');
      nameEl.className = 'skin-name';
      nameEl.textContent = skin.name;

      const tagEl = document.createElement('div');
      tagEl.className = 'skin-tag';
      tagEl.textContent = isSelected ? 'EQUIPPED' : (isUnlocked ? 'SELECT' : skin.desc);

      card.appendChild(previewCanvas);
      card.appendChild(nameEl);
      card.appendChild(tagEl);

      if (isUnlocked) {
        card.addEventListener('click', () => {
          sfx.playClick();
          gameData.selectedSkin = skin.id;
          saveGameData();
          renderSkinsGrid();
        });
      }

      container.appendChild(card);
    });
  }

  function drawSkinPreview(cEl, skin) {
    const c = cEl.getContext('2d');
    c.clearRect(0, 0, 70, 80);
    c.save();
    c.translate(35, 45);

    c.fillStyle = skin.color;
    c.strokeStyle = '#2B2118';
    c.lineWidth = 2.5;
    c.beginPath();
    c.roundRect(-16, -24, 32, 48, 6);
    c.fill();
    c.stroke();

    if (skin.isPattern) {
      c.fillStyle = '#2B2118';
      c.beginPath();
      c.ellipse(-6, -6, 5, 8, 0.4, 0, Math.PI * 2);
      c.fill();
    }

    c.beginPath();
    c.moveTo(-16, -6);
    c.lineTo(16, -6);
    c.stroke();

    c.fillStyle = '#FFF';
    c.beginPath();
    c.arc(-5, -15, 4, 0, Math.PI * 2);
    c.arc(5, -15, 4, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#2B2118';
    c.beginPath();
    c.arc(-5, -15, 1.5, 0, Math.PI * 2);
    c.arc(5, -15, 1.5, 0, Math.PI * 2);
    c.fill();

    if (skin.isCrown) {
      c.fillStyle = '#FFD700';
      c.beginPath();
      c.moveTo(-10, -24);
      c.lineTo(-10, -32);
      c.lineTo(-5, -28);
      c.lineTo(0, -34);
      c.lineTo(5, -28);
      c.lineTo(10, -32);
      c.lineTo(10, -24);
      c.closePath();
      c.fill();
      c.stroke();
    }
    c.restore();
  }

  function updateMenuStars() {
    const el = document.getElementById('menu-total-stars');
    if (el) {
      el.textContent = `${getTotalStars()} / 45`;
    }
  }

  // --- INIT (Synchronous UI & Input startup, non-blocking SDK) ---
  function init() {
    loadGameData();
    setupInputs();
    updateMenuStars();
    requestAnimationFrame(gameLoop);

    // Initialize CrazyGames SDK asynchronously without blocking input or rendering
    if (window.location.protocol !== 'file:') {
      try {
        crazy.loadingStart();
        crazy.init().finally(() => {
          crazy.loadingStop();
        });
      } catch (e) {
        console.warn('[CrazyGames SDK] Init error:', e);
      }
    } else {
      console.log('[Azlay Fridge Run] Started in local file:// mode.');
    }
  }

  // Ensure init runs immediately even if DOMContentLoaded already fired
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
