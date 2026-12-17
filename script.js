'use strict';

/* ==========================================================================
   STRANGER MATHS – ESCAPE THE UPSIDE DOWN
   Core Interactive Engine: Atmosphere Canvas, Web Audio Synth & Navigation
   ========================================================================== */

(() => {
  const STORAGE_KEY = 'stranger_maths_save_v1';

  const LEVEL_DATA = {
    1: {
      number: 'LEVEL 01',
      topic: 'VECTORS & VECTOR SPACES',
      description:
        'Traverse the haunted woods of Hawkins by mapping basis vectors, linear combinations, and subspace spans to locate and stabilize the first dimensional tear.',
      concepts: [
        {
          title: 'Vector Addition & Scaling',
          subtitle: 'Combine rift coordinates',
          formula: 'w = αu + βv   where u, v ∈ ℝⁿ',
          note: 'Linear combinations steer Hawkins tracking beacons across multidimensional coordinates.'
        },
        {
          title: 'Dot Product & Orthogonality',
          subtitle: 'Measure signal alignment',
          formula: 'u · v = ||u|| ||v|| cos(θ) = 0  ⇔  u ⊥ v',
          note: 'Zero dot product indicates perpendicular rift walls that prevent dimensional bleed.'
        },
        {
          title: 'Linear Independence',
          subtitle: 'Eliminate redundant signals',
          formula: 'c₁v₁ + c₂v₂ + … + cₖvₖ = 0  ⇒  all cᵢ = 0',
          note: 'Only linearly independent vectors form a clean non-collapsing path out of Mirkwood.'
        },
        {
          title: 'Basis & Span',
          subtitle: 'Map the full subspace',
          formula: 'Span(B) = { Σ cᵢbᵢ }   with dim(V) = |B|',
          note: 'A minimal spanning basis locks every point of the sector inside Hawkins Lab telemetry.'
        }
      ]
    },
    2: {
      number: 'LEVEL 02',
      topic: 'MATRICES & DETERMINANTS',
      description:
        'Infiltrate Hawkins Lab’s containment vault by inverting transformation matrices and computing determinants before the reinforced blast doors seal.',
      concepts: [
        {
          title: 'Matrix Multiplication',
          subtitle: 'Chain space transformations',
          formula: '(AB)ᵢⱼ = Σₖ Aᵢₖ Bₖⱼ',
          note: 'Sequential security gates apply composed linear maps—order of operations matters.'
        },
        {
          title: 'Determinant Volume Factor',
          subtitle: 'Test rift singularity',
          formula: 'det(A) = ad − bc   (for 2×2)',
          note: 'A zero determinant collapses space into a flat plane, locking the vault permanently.'
        },
        {
          title: 'Matrix Inversion',
          subtitle: 'Reverse the warp field',
          formula: 'A⁻¹ = (1 / det(A)) · adj(A)   when det(A) ≠ 0',
          note: 'Inverting the lab cipher restores distorted Upside Down coordinates back to Hawkins.'
        },
        {
          title: 'Rank & Null Space',
          subtitle: 'Find hidden breach vectors',
          formula: 'rank(A) + nullity(A) = n',
          note: 'Vectors in ker(A) vanish across the portal without leaving a sensor trace.'
        }
      ]
    },
    3: {
      number: 'LEVEL 03',
      topic: 'EIGENVALUES & EIGENVECTORS',
      description:
        'Stabilize the Shadow Spire’s psychic resonance in the Upside Down by isolating invariant directions and dominant eigenvalues.',
      concepts: [
        {
          title: 'Eigenvalue Equation',
          subtitle: 'Invariant rift axes',
          formula: 'Av = λv   (v ≠ 0)',
          note: 'Eigenvectors keep their true direction even under intense Upside Down warping.'
        },
        {
          title: 'Characteristic Polynomial',
          subtitle: 'Extract resonance frequencies',
          formula: 'det(A − λI) = 0',
          note: 'Roots λ reveal the exact energy amplification levels of the Mind Flayer’s spire.'
        },
        {
          title: 'Diagonalization',
          subtitle: 'Decouple chaotic forces',
          formula: 'A = P D P⁻¹',
          note: 'Changing into the eigenbasis separates entangled forces into independent scalar axes.'
        },
        {
          title: 'Spectral Stability',
          subtitle: 'Bound runaway surges',
          formula: '|λₘₐₓ| < 1  ⇒  Aᵏ → 0',
          note: 'Keeping dominant eigenvalues bounded prevents exponential psychic feedback.'
        }
      ]
    },
    4: {
      number: 'LEVEL 04',
      topic: 'SINGULAR VALUE DECOMPOSITION (SVD)',
      description:
        'Decompose the Mothergate’s multidimensional core into orthogonal factors and singular values to seal the Upside Down forever.',
      concepts: [
        {
          title: 'Full SVD Factorization',
          subtitle: 'Rotate, scale, rotate',
          formula: 'A = U Σ Vᵀ',
          note: 'Every matrix—even non-square portals—splits into orthogonal rotations and singular scaling.'
        },
        {
          title: 'Singular Values',
          subtitle: 'Core energy magnitudes',
          formula: 'σᵢ = √λᵢ(AᵀA) ≥ 0',
          note: 'Ordered singular values rank the primary channels feeding the Mothergate.'
        },
        {
          title: 'Low-Rank Approximation',
          subtitle: 'Compress the breach',
          formula: 'Aₖ = Σᵢ₌₁ᵏ σᵢ uᵢ vᵢᵀ',
          note: 'Truncating weak singular modes strips away Upside Down noise to isolate the core.'
        },
        {
          title: 'Pseudoinverse',
          subtitle: 'Close overdetermined rifts',
          formula: 'A⁺ = V Σ⁺ Uᵀ',
          note: 'The Moore–Penrose pseudoinverse computes the optimal least-squares seal for any gate.'
        }
      ]
    }
  };

  /* ========================================================================
     1. GAME CONSTANTS, SPECIAL MISSION METADATA & ACHIEVEMENTS
     (All questions, answers & explanations are stored securely in the SQL database.)
     ======================================================================== */
  const XP_PER_CORRECT = 100;
  const SPECIAL_MISSION_BONUS = 300;
  const LEVEL_COMPLETION_BONUS = 200;
  const LIFE_BONUS_PER_HEART = 50;
  const QUESTION_SECONDS = 30;
  const MAX_LIVES = 3;

  const SPECIAL_MISSION_META = {
    1: { title: 'MIRKWOOD RIFT ANOMALY' },
    2: { title: 'HAWKINS LAB LOCKDOWN OVERRIDE' },
    3: { title: 'SHADOW SPIRE RESONANCE SURGE' },
    4: { title: 'MOTHERGATE FINAL SINGULARITY' }
  };

  const ACHIEVEMENTS = [
    {
      id: 'hawkins-explorer',
      icon: '🔦',
      title: 'Hawkins Explorer',
      description: 'Complete Level 01 (Vectors & Vector Spaces) to breach the first rift.'
    },
    {
      id: 'math-master',
      icon: '⚡',
      title: 'Math Master',
      description: 'Achieve 90%+ accuracy on any level or accumulate 2,000+ Total XP.'
    },
    {
      id: 'portal-solver',
      icon: '🌀',
      title: 'Portal Solver',
      description: 'Conquer any 5-question Special Mission inside the Upside Down.'
    },
    {
      id: 'upside-down-survivor',
      icon: '🛡️',
      title: 'Upside Down Survivor',
      description: 'Complete all four mathematical levels and seal the Mothergate.'
    }
  ];

  /* ========================================================================
     2. SESSION STATE & BACKEND API CLIENT
     ======================================================================== */
  const state = {
    playerId: '',
    playerName: '',
    unlockedLevel: 1,
    totalXp: 0,
    completedLevels: [],
    completedSpecials: [],
    achievements: [],
    newlyUnlockedLevel: null,
    currentView: 'home-view',
    selectedLevel: 1,
    run: {
      mode: 'level',
      level: 1,
      questions: [],
      currentIndex: 0,
      answers: [],
      outcomes: [],
      revealedCorrect: [],
      explanations: [],
      xpEarned: 0,
      correctCount: 0,
      lives: MAX_LIVES,
      timeLeft: QUESTION_SECONDS,
      timerId: null,
      gameOverTimeoutId: null,
      isSubmitting: false
    }
  };

  function getTotalXp() {
    return state.totalXp;
  }

  function loadSessionIdentity() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.playerId === 'string') {
        state.playerId = parsed.playerId.trim();
      }
      if (typeof parsed.playerName === 'string') {
        state.playerName = parsed.playerName.trim().slice(0, 20);
      }
    } catch {
      // Ignore malformed storage entries
    }
  }

  function saveSessionIdentity() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          playerId: state.playerId,
          playerName: state.playerName
        })
      );
    } catch {
      // Storage unavailable
    }
  }

  function clearSessionIdentity() {
    state.playerId = '';
    state.playerName = '';
    state.unlockedLevel = 1;
    state.totalXp = 0;
    state.completedLevels = [];
    state.completedSpecials = [];
    state.achievements = [];
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  function applyServerProgress(player, progress) {
    if (player) {
      state.playerId = player.playerId || state.playerId;
      state.playerName = player.playerName || state.playerName;
      if (typeof player.totalXp === 'number') {
        state.totalXp = Math.max(0, player.totalXp);
      }
      if (typeof player.currentLevel === 'number') {
        state.unlockedLevel = Math.min(4, Math.max(1, player.currentLevel));
      }
    }

    if (progress) {
      if (typeof progress.currentLevel === 'number') {
        state.unlockedLevel = Math.min(4, Math.max(state.unlockedLevel, progress.currentLevel));
      }
      if (Array.isArray(progress.completedLevels)) {
        state.completedLevels = progress.completedLevels.slice();
      }
      if (Array.isArray(progress.completedSpecials)) {
        state.completedSpecials = progress.completedSpecials.slice();
      }
      if (Array.isArray(progress.achievements)) {
        state.achievements = progress.achievements.slice();
      }
    }

    saveSessionIdentity();
  }

  async function apiRequest(endpoint, options = {}) {
    if (window.location.protocol === 'file:') {
      throw new Error('Run "node server.js" and open http://localhost:3000 to connect to the SQL database.');
    }

    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    if (!response.ok) {
      throw new Error((payload && payload.error) || `Server error (${response.status})`);
    }
    return payload;
  }

  /* ========================================================================
     2. WEB AUDIO API DARK SYNTH ENGINE (NO EXTERNAL AUDIO FILES REQUIRED)
     ======================================================================== */
  class SynthAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.isMusicPlaying = false;
      this.isMuted = false;
      this.arpTimer = null;
      this.droneNodes = [];
      this.stepIndex = 0;
      // Dark Stranger-style C minor / harmonic minor arpeggio (Hz)
      this.arpNotes = [130.81, 155.56, 196.0, 246.94, 261.63, 246.94, 196.0, 155.56];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isMuted ? 0 : 0.72;
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.0001;
        this.musicGain.connect(this.masterGain);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return this.ctx;
    }

    setMuted(muted) {
      this.isMuted = Boolean(muted);
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.72, now);
      }
      return this.isMuted;
    }

    toggleMusic() {
      const ctx = this.ensureContext();
      if (!ctx) return false;

      if (this.isMusicPlaying) {
        this.stopMusic();
        return false;
      }
      this.startMusic();
      return true;
    }

    startMusic() {
      const ctx = this.ensureContext();
      if (!ctx || this.isMusicPlaying) return;

      this.isMusicPlaying = true;
      const now = ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(Math.max(this.musicGain.gain.value, 0.0001), now);
      this.musicGain.gain.linearRampToValueAtTime(0.32, now + 1.2);

      // Sub-bass atmospheric Upside Down pad
      const subOsc = ctx.createOscillator();
      const padOsc = ctx.createOscillator();
      const padFilter = ctx.createBiquadFilter();
      const padGain = ctx.createGain();

      subOsc.type = 'triangle';
      subOsc.frequency.value = 65.41; // C2

      padOsc.type = 'sawtooth';
      padOsc.frequency.value = 130.81; // C3
      padOsc.detune.value = -7;

      padFilter.type = 'lowpass';
      padFilter.frequency.value = 280;
      padFilter.Q.value = 3.2;

      padGain.gain.value = 0.24;

      subOsc.connect(padGain);
      padOsc.connect(padFilter);
      padFilter.connect(padGain);
      padGain.connect(this.musicGain);

      subOsc.start();
      padOsc.start();
      this.droneNodes = [subOsc, padOsc, padFilter, padGain];

      // Iconic pulsing analog arpeggiator
      const stepMs = 165;
      this.stepIndex = 0;
      this.triggerArpNote();
      this.arpTimer = window.setInterval(() => this.triggerArpNote(), stepMs);
    }

    triggerArpNote() {
      if (!this.isMusicPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      const freq = this.arpNotes[this.stepIndex % this.arpNotes.length];
      this.stepIndex += 1;

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, now);
      filter.frequency.exponentialRampToValueAtTime(240, now + 0.14);
      filter.Q.value = 4;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.22, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.155);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.musicGain);

      osc.start(now);
      osc.stop(now + 0.17);
    }

    stopMusic() {
      this.isMusicPlaying = false;
      if (this.arpTimer) {
        clearInterval(this.arpTimer);
        this.arpTimer = null;
      }

      if (this.ctx && this.musicGain) {
        const now = this.ctx.currentTime;
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
        this.musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      }

      const nodesToStop = this.droneNodes;
      this.droneNodes = [];
      window.setTimeout(() => {
        nodesToStop.forEach((node) => {
          if (typeof node.stop === 'function') {
            try {
              node.stop();
            } catch {
              // Already stopped
            }
          }
          if (typeof node.disconnect === 'function') {
            node.disconnect();
          }
        });
      }, 380);
    }

    playUiClick() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.06);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.07);
    }

    playPortalSweep() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(98, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.32);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, now);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.32);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.4);
    }

    playLockedBuzz() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.setValueAtTime(86, now + 0.07);

      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    playCorrectChime() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.065;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.25);
      });
    }

    playWrongSurge() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.28);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.31);
    }

    playLevelCompleteFanfare() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [261.63, 329.63, 392.0, 523.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.09;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    }

    playAchievementChime() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [392.0, 493.88, 587.33, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.07;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.1, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.38);
      });
    }

    playGameOverTone() {
      if (this.isMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [196.0, 155.56, 130.81, 98.0].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.14;
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.09, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.36);
      });
    }
  }

  /* ========================================================================
     3. ATMOSPHERIC PARTICLES & PROCEDURAL RED LIGHTNING CANVAS
     ======================================================================== */
  class AtmosphereEngine {
    constructor(canvas, flashEl) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.flashEl = flashEl;
      this.particles = [];
      this.bolts = [];
      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.nextLightningAt = performance.now() + 3200;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      const targetCount = Math.min(140, Math.max(48, Math.floor((this.width * this.height) / 14000)));
      this.particles = Array.from({ length: targetCount }, () => this.createParticle(true));
    }

    createParticle(randomY = false) {
      const isEmber = Math.random() < 0.34;
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 12,
        radius: Math.random() * 2.1 + 0.7,
        speedY: -(Math.random() * 0.42 + 0.14),
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.014 + 0.005,
        alpha: Math.random() * 0.55 + 0.2,
        isEmber
      };
    }

    spawnLightning() {
      const startX = this.width * (0.15 + Math.random() * 0.7);
      const segments = [];
      let curX = startX;
      let curY = 0;
      const steps = 11 + Math.floor(Math.random() * 6);
      const stepY = (this.height * (0.42 + Math.random() * 0.28)) / steps;

      for (let i = 0; i < steps; i += 1) {
        const nextX = curX + (Math.random() - 0.5) * 90;
        const nextY = curY + stepY;
        segments.push({ x1: curX, y1: curY, x2: nextX, y2: nextY, width: 2.2 });

        // Occasional fork branch
        if (Math.random() < 0.38) {
          const forkX = nextX + (Math.random() - 0.5) * 110;
          const forkY = nextY + stepY * (1.2 + Math.random());
          segments.push({ x1: nextX, y1: nextY, x2: forkX, y2: forkY, width: 1.1 });
        }

        curX = nextX;
        curY = nextY;
      }

      this.bolts.push({ segments, alpha: 1 });
      if (this.flashEl) {
        this.flashEl.classList.add('active');
        window.setTimeout(() => this.flashEl.classList.remove('active'), 110);
      }
    }

    loop(now) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Update & draw floating Upside Down spores / ash
      for (let i = 0; i < this.particles.length; i += 1) {
        const p = this.particles[i];
        if (!this.reducedMotion) {
          p.y += p.speedY;
          p.driftPhase += p.driftSpeed;
          p.x += Math.sin(p.driftPhase) * 0.32;

          if (p.y < -10) {
            this.particles[i] = this.createParticle(false);
          }
          if (p.x < -10) p.x = this.width + 10;
          if (p.x > this.width + 10) p.x = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.isEmber) {
          ctx.fillStyle = `rgba(255, 48, 72, ${p.alpha})`;
          ctx.shadowColor = 'rgba(255, 31, 61, 0.85)';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(218, 195, 200, ${p.alpha * 0.55})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Trigger periodic crimson lightning
      if (!this.reducedMotion && now >= this.nextLightningAt) {
        this.spawnLightning();
        this.nextLightningAt = now + 5200 + Math.random() * 6800;
      }

      // Draw & fade active lightning bolts
      for (let i = this.bolts.length - 1; i >= 0; i -= 1) {
        const bolt = this.bolts[i];
        ctx.save();
        ctx.strokeStyle = `rgba(255, 84, 104, ${bolt.alpha})`;
        ctx.shadowColor = 'rgba(255, 24, 52, 0.95)';
        ctx.shadowBlur = 18;

        for (const seg of bolt.segments) {
          ctx.lineWidth = seg.width;
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }
        ctx.restore();

        bolt.alpha -= 0.055;
        if (bolt.alpha <= 0) {
          this.bolts.splice(i, 1);
        }
      }

      requestAnimationFrame(this.loop);
    }
  }

  /* ========================================================================
     4. DOM REFERENCES & APPLICATION CONTROLLER
     ======================================================================== */
  const audio = new SynthAudioEngine();

  const dom = {
    canvas: document.getElementById('atmosphere-canvas'),
    lightningFlash: document.getElementById('lightning-flash'),
    portalOverlay: document.getElementById('portal-transition-overlay'),
    hudBrandBtn: document.getElementById('hud-brand-btn'),
    hudAgentPill: document.getElementById('hud-agent-pill'),
    hudAgentName: document.getElementById('hud-agent-name'),
    hudXpPill: document.getElementById('hud-xp-pill'),
    hudXpValue: document.getElementById('hud-xp-value'),
    achievementsBtn: document.getElementById('achievements-btn'),
    hudAchievementsCount: document.getElementById('hud-achievements-count'),
    leaderboardBtn: document.getElementById('leaderboard-btn'),
    musicToggleBtn: document.getElementById('music-toggle-btn'),
    musicToggleLabel: document.getElementById('music-toggle-label'),
    muteToggleBtn: document.getElementById('mute-toggle-btn'),
    muteIconOn: document.getElementById('mute-icon-on'),
    muteIconOff: document.getElementById('mute-icon-off'),
    muteToggleLabel: document.getElementById('mute-toggle-label'),

    homeView: document.getElementById('home-view'),
    levelSelectView: document.getElementById('level-select-view'),
    briefingView: document.getElementById('briefing-view'),
    gameplayView: document.getElementById('gameplay-view'),
    completionView: document.getElementById('completion-view'),
    gameoverView: document.getElementById('gameover-view'),

    entryForm: document.getElementById('player-entry-form'),
    nameInputWrapper: document.getElementById('name-input-wrapper'),
    playerNameInput: document.getElementById('player-name-input'),
    clearanceTag: document.getElementById('clearance-tag'),
    nameErrorMsg: document.getElementById('name-error-msg'),

    scrollHowToPlayBtn: document.getElementById('scroll-how-to-play'),
    scrollGameRulesBtn: document.getElementById('scroll-game-rules'),
    howToPlaySection: document.getElementById('how-to-play-section'),
    gameRulesSection: document.getElementById('game-rules-section'),

    backToHomeBtn: document.getElementById('back-to-home-btn'),
    switchAgentBtn: document.getElementById('switch-agent-btn'),
    welcomePlayerName: document.getElementById('welcome-player-name'),
    unlockedCounter: document.getElementById('unlocked-counter'),
    levelCards: Array.from(document.querySelectorAll('.level-card')),
    specialCardBtns: Array.from(document.querySelectorAll('.special-mission-card-btn')),

    briefingBackBtn: document.getElementById('briefing-back-btn'),
    briefingLevelTag: document.getElementById('briefing-level-tag'),
    briefingAgentTag: document.getElementById('briefing-agent-tag'),
    briefingTopicHeading: document.getElementById('briefing-topic-heading'),
    briefingDescription: document.getElementById('briefing-description'),
    briefingConceptGrid: document.getElementById('briefing-concept-grid'),
    drawerConceptTitle: document.getElementById('drawer-concept-title'),
    drawerConceptFormula: document.getElementById('drawer-concept-formula'),
    drawerConceptNote: document.getElementById('drawer-concept-note'),
    launchMissionBtn: document.getElementById('launch-mission-btn'),

    gameExitBtn: document.getElementById('game-exit-btn'),
    gameplayLevelBadge: document.getElementById('gameplay-level-badge'),
    gameplayLevelTitle: document.getElementById('gameplay-level-title'),
    livesDisplay: document.getElementById('lives-display'),
    timerWidget: document.getElementById('timer-widget'),
    timerRingProgress: document.getElementById('timer-ring-progress'),
    timerSeconds: document.getElementById('timer-seconds'),
    runScoreValue: document.getElementById('run-score-value'),
    runXpValue: document.getElementById('run-xp-value'),
    progressStatusText: document.getElementById('progress-status-text'),
    progressPercentText: document.getElementById('progress-percent-text'),
    gameProgressTrack: document.getElementById('game-progress-track'),
    gameProgressFill: document.getElementById('game-progress-fill'),
    questionNavStrip: document.getElementById('question-nav-strip'),
    questionCard: document.getElementById('question-card'),
    questionCounter: document.getElementById('question-counter'),
    questionTopicTag: document.getElementById('question-topic-tag'),
    questionPrompt: document.getElementById('question-prompt'),
    optionsGrid: document.getElementById('options-grid'),
    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackBadge: document.getElementById('feedback-badge'),
    feedbackXpTag: document.getElementById('feedback-xp-tag'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    prevQuestionBtn: document.getElementById('prev-question-btn'),
    nextQuestionBtn: document.getElementById('next-question-btn'),
    nextQuestionLabel: document.getElementById('next-question-label'),

    completionCard: document.getElementById('completion-card'),
    completionRankBadge: document.getElementById('completion-rank-badge'),
    completionSectorTag: document.getElementById('completion-sector-tag'),
    completionHeading: document.getElementById('completion-heading'),
    completionSubtitle: document.getElementById('completion-subtitle'),
    compCorrectValue: document.getElementById('comp-correct-value'),
    compAccuracyValue: document.getElementById('comp-accuracy-value'),
    compXpValue: document.getElementById('comp-xp-value'),
    compTotalXpValue: document.getElementById('comp-total-xp-value'),
    compBonusNote: document.getElementById('comp-bonus-note'),
    completionUnlockBanner: document.getElementById('completion-unlock-banner'),
    compSpecialBtn: document.getElementById('comp-special-btn'),
    compNextLevelBtn: document.getElementById('comp-next-level-btn'),
    compReplayBtn: document.getElementById('comp-replay-btn'),
    compLevelsBtn: document.getElementById('comp-levels-btn'),
    compHomeBtn: document.getElementById('comp-home-btn'),

    gameoverSubtitle: document.getElementById('gameover-subtitle'),
    gameoverSectorValue: document.getElementById('gameover-sector-value'),
    gameoverSolvedValue: document.getElementById('gameover-solved-value'),
    gameoverXpValue: document.getElementById('gameover-xp-value'),
    gameoverRestartBtn: document.getElementById('gameover-restart-btn'),
    gameoverLevelsBtn: document.getElementById('gameover-levels-btn'),
    gameoverHomeBtn: document.getElementById('gameover-home-btn'),

    achievementsModal: document.getElementById('achievements-modal'),
    closeAchievementsBtn: document.getElementById('close-achievements-btn'),
    achievementsGrid: document.getElementById('achievements-grid'),

    leaderboardModal: document.getElementById('leaderboard-modal'),
    closeLeaderboardBtn: document.getElementById('close-leaderboard-btn'),
    leaderboardStatus: document.getElementById('leaderboard-status'),
    leaderboardTbody: document.getElementById('leaderboard-tbody'),

    toastContainer: document.getElementById('toast-container')
  };

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add('toast-exit');
      window.setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  let displayedHudXp = 0;

  function animateNumber(el, fromVal, toVal, prefix = '', suffix = '', duration = 520) {
    if (!el) return;
    if (fromVal === toVal) {
      el.textContent = `${prefix}${toVal}${suffix}`;
      return;
    }
    const startTime = performance.now();
    const diff = toVal - fromVal;

    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(fromVal + diff * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  function triggerPortalTransition() {
    if (!dom.portalOverlay) return;
    dom.portalOverlay.classList.remove('is-active');
    void dom.portalOverlay.offsetWidth;
    dom.portalOverlay.classList.add('is-active');
    window.setTimeout(() => dom.portalOverlay.classList.remove('is-active'), 540);
  }

  function stopActiveTimers() {
    if (state.run.timerId !== null) {
      clearInterval(state.run.timerId);
      state.run.timerId = null;
    }
    if (state.run.gameOverTimeoutId !== null) {
      clearTimeout(state.run.gameOverTimeoutId);
      state.run.gameOverTimeoutId = null;
    }
  }

  function switchView(targetId, usePortal = false) {
    if (targetId !== 'gameplay-view') {
      stopActiveTimers();
    }
    if (usePortal) {
      triggerPortalTransition();
    }

    const views = [
      dom.homeView,
      dom.levelSelectView,
      dom.briefingView,
      dom.gameplayView,
      dom.completionView,
      dom.gameoverView
    ];
    views.forEach((view) => {
      if (view.id === targetId) {
        view.hidden = false;
        view.classList.add('view-active');
      } else {
        view.hidden = true;
        view.classList.remove('view-active');
      }
    });
    state.currentView = targetId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncPlayerUI(pulseXp = false) {
    const targetXp = getTotalXp();
    animateNumber(dom.hudXpValue, displayedHudXp, targetXp);
    displayedHudXp = targetXp;
    dom.hudAchievementsCount.textContent = `${state.achievements.length}/${ACHIEVEMENTS.length}`;

    if (state.playerName) {
      dom.playerNameInput.value = state.playerName;
      dom.hudAgentName.textContent = state.playerName;
      dom.welcomePlayerName.textContent = state.playerName;
      dom.briefingAgentTag.textContent = `AGENT: ${state.playerName}`;
      dom.hudAgentPill.classList.remove('hidden');
      dom.hudXpPill.classList.remove('hidden');
      dom.clearanceTag.textContent = 'CLEARANCE VERIFIED';
      dom.clearanceTag.classList.add('verified');
    } else {
      dom.hudAgentPill.classList.add('hidden');
      dom.hudXpPill.classList.add('hidden');
      dom.clearanceTag.textContent = 'CLEARANCE REQUIRED';
      dom.clearanceTag.classList.remove('verified');
    }

    if (pulseXp) {
      dom.hudXpPill.classList.remove('xp-pulse');
      void dom.hudXpPill.offsetWidth;
      dom.hudXpPill.classList.add('xp-pulse');
      window.setTimeout(() => dom.hudXpPill.classList.remove('xp-pulse'), 450);
    }
  }

  function syncLevelCards() {
    dom.unlockedCounter.textContent = `${state.unlockedLevel} / 4`;

    dom.levelCards.forEach((card) => {
      const levelNum = Number(card.dataset.level);
      const unlocked = levelNum <= state.unlockedLevel;
      const statusBadge = card.querySelector('.level-status');
      const playBtn = card.querySelector('.play-level-btn');
      const specialBtn = card.querySelector('.special-mission-card-btn');

      card.classList.toggle('is-locked', !unlocked);
      card.classList.remove('just-unlocked');
      if (state.newlyUnlockedLevel === levelNum && unlocked) {
        void card.offsetWidth;
        card.classList.add('just-unlocked');
      }

      if (unlocked) {
        statusBadge.textContent = 'UNLOCKED';
        statusBadge.className = 'level-status status-unlocked';
        playBtn.setAttribute('aria-disabled', 'false');
        playBtn.innerHTML = `
          <span>PLAY</span>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5.14v14l11-7-11-7z"/>
          </svg>
        `;
      } else {
        statusBadge.textContent = 'LOCKED';
        statusBadge.className = 'level-status status-locked';
        playBtn.setAttribute('aria-disabled', 'true');
        playBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2"/>
            <path d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11" stroke="currentColor" stroke-width="2"/>
          </svg>
          <span>LOCKED</span>
        `;
      }

      if (specialBtn) {
        const levelCompleted = state.completedLevels.includes(levelNum);
        const specialDone = state.completedSpecials.includes(levelNum);
        specialBtn.classList.toggle('hidden', !levelCompleted);
        if (levelCompleted) {
          specialBtn.textContent = specialDone
            ? `★ REPLAY SPECIAL MISSION 0${levelNum}`
            : `★ SPECIAL MISSION 0${levelNum} (+${SPECIAL_MISSION_BONUS} XP)`;
        }
      }
    });

    state.newlyUnlockedLevel = null;
  }

  function notifyNewAchievements(ids) {
    if (!Array.isArray(ids)) return;
    ids.forEach((id) => {
      const ach = ACHIEVEMENTS.find((item) => item.id === id);
      if (ach) {
        audio.playAchievementChime();
        showToast(`🏆 ACHIEVEMENT UNLOCKED: ${ach.title.toUpperCase()}`);
      }
    });
  }

  async function openLeaderboardModal() {
    dom.leaderboardModal.classList.remove('hidden');
    dom.leaderboardStatus.textContent = 'FETCHING HAWKINS LAB RANKINGS...';
    dom.leaderboardTbody.innerHTML = '';

    try {
      const data = await apiRequest('/api/leaderboard');
      const rows = data.leaderboard || [];
      if (rows.length === 0) {
        dom.leaderboardStatus.textContent = 'NO AGENTS LOGGED YET. BE THE FIRST TO ENTER THE RIFT.';
        return;
      }

      dom.leaderboardStatus.textContent = `SHOWING TOP ${rows.length} AGENTS (LIVE SQL DATABASE)`;
      rows.forEach((entry) => {
        const tr = document.createElement('tr');
        if (entry.playerName === state.playerName) {
          tr.classList.add('is-current-agent');
        }
        const rankClass = entry.rank <= 3 ? 'lb-rank-top' : '';
        tr.innerHTML = `
          <td class="${rankClass}">#${entry.rank}</td>
          <td>${entry.playerName}</td>
          <td>${(entry.completedLevels || []).length} / 4</td>
          <td class="lb-xp-cell">${entry.totalXp} XP</td>
        `;
        dom.leaderboardTbody.appendChild(tr);
      });
    } catch (err) {
      dom.leaderboardStatus.textContent = `UNABLE TO LOAD LEADERBOARD: ${err.message}`;
    }
  }

  function renderAchievementsModal() {
    dom.achievementsGrid.innerHTML = '';
    ACHIEVEMENTS.forEach((ach) => {
      const unlocked = state.achievements.includes(ach.id);
      const card = document.createElement('div');
      card.className = `achievement-card${unlocked ? ' is-unlocked' : ''}`;
      card.innerHTML = `
        <div class="ach-icon" aria-hidden="true">${ach.icon}</div>
        <div class="ach-info">
          <h3>${ach.title}</h3>
          <p>${ach.description}</p>
          <span class="ach-status">${unlocked ? '✓ UNLOCKED' : 'LOCKED'}</span>
        </div>
      `;
      dom.achievementsGrid.appendChild(card);
    });
  }

  function openLevelBriefing(levelNum) {
    const info = LEVEL_DATA[levelNum];
    if (!info) return;

    state.selectedLevel = levelNum;
    dom.briefingLevelTag.textContent = info.number;
    dom.briefingTopicHeading.textContent = info.topic;
    dom.briefingDescription.textContent = info.description;
    dom.briefingAgentTag.textContent = `AGENT: ${state.playerName || 'UNKNOWN'}`;

    dom.briefingConceptGrid.innerHTML = '';

    info.concepts.forEach((concept, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `concept-btn${idx === 0 ? ' active' : ''}`;
      btn.innerHTML = `
        <span class="concept-btn-title">${concept.title}</span>
        <span class="concept-btn-sub">${concept.subtitle}</span>
      `;
      btn.addEventListener('click', () => {
        audio.playUiClick();
        dom.briefingConceptGrid
          .querySelectorAll('.concept-btn')
          .forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        updateFormulaDrawer(concept);
      });
      dom.briefingConceptGrid.appendChild(btn);
    });

    updateFormulaDrawer(info.concepts[0]);
    switchView('briefing-view');
  }

  function updateFormulaDrawer(concept) {
    dom.drawerConceptTitle.textContent = concept.title.toUpperCase();
    dom.drawerConceptFormula.textContent = concept.formula;
    dom.drawerConceptNote.textContent = concept.note;
  }

  function scrollToDossier(sectionEl) {
    audio.playUiClick();
    sectionEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    sectionEl.classList.add('highlight-pulse');
    window.setTimeout(() => sectionEl.classList.remove('highlight-pulse'), 1600);
  }

  /* ========================================================================
     5. MATHEMATICAL GAMEPLAY ENGINE, TIMER, LIVES & COMPLETION
     ======================================================================== */
  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
  const TIMER_CIRCUMFERENCE = 113.1;

  function getActiveQuestions() {
    return state.run.questions || [];
  }

  function renderLives() {
    dom.livesDisplay.innerHTML = '';
    for (let i = 0; i < MAX_LIVES; i += 1) {
      const alive = i < state.run.lives;
      const heart = document.createElement('span');
      heart.className = `life-heart${alive ? '' : ' is-lost'}`;
      heart.setAttribute('aria-hidden', 'true');
      heart.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      `;
      dom.livesDisplay.appendChild(heart);
    }
  }

  function updateTimerUI(seconds, isResolved = false) {
    const ratio = Math.max(0, Math.min(1, seconds / QUESTION_SECONDS));
    dom.timerRingProgress.style.strokeDashoffset = String(TIMER_CIRCUMFERENCE * (1 - ratio));
    dom.timerSeconds.textContent = isResolved ? 'DONE' : `${seconds}s`;
    dom.timerWidget.classList.toggle('timer-urgent', !isResolved && seconds <= 10 && seconds > 0);
  }

  function startQuestionTimer() {
    stopActiveTimers();
    const idx = state.run.currentIndex;
    if (state.run.outcomes[idx] !== null) {
      updateTimerUI(0, true);
      return;
    }

    state.run.timeLeft = QUESTION_SECONDS;
    updateTimerUI(state.run.timeLeft, false);

    state.run.timerId = window.setInterval(() => {
      state.run.timeLeft -= 1;
      updateTimerUI(Math.max(0, state.run.timeLeft), false);

      if (state.run.timeLeft <= 0) {
        stopActiveTimers();
        handleTimeOut();
      }
    }, 1000);
  }

  async function startMission(levelNum, mode = 'level') {
    const info = LEVEL_DATA[levelNum];
    const specialInfo = SPECIAL_MISSION_META[levelNum];
    if (!info) return;

    if (!state.playerId) {
      showToast('REGISTER YOUR AGENT CODENAME FIRST.');
      switchView('home-view');
      return;
    }

    stopActiveTimers();

    try {
      const data = await apiRequest(`/api/questions/${levelNum}?mode=${mode}`);
      const questions = data.questions || [];
      if (questions.length === 0) {
        showToast('NO QUESTIONS FOUND IN DATABASE FOR THIS SECTOR.');
        return;
      }

      state.selectedLevel = levelNum;
      state.run = {
        mode,
        level: levelNum,
        questions,
        currentIndex: 0,
        answers: Array(questions.length).fill(null),
        outcomes: Array(questions.length).fill(null),
        revealedCorrect: Array(questions.length).fill(null),
        explanations: Array(questions.length).fill(''),
        xpEarned: 0,
        correctCount: 0,
        lives: MAX_LIVES,
        timeLeft: QUESTION_SECONDS,
        timerId: null,
        gameOverTimeoutId: null,
        isSubmitting: false
      };

      if (mode === 'special') {
        dom.gameplayLevelBadge.textContent = `SPECIAL 0${levelNum}`;
        dom.gameplayLevelTitle.textContent = specialInfo.title;
      } else {
        dom.gameplayLevelBadge.textContent = info.number;
        dom.gameplayLevelTitle.textContent = info.topic;
      }

      renderGameplayState();
      switchView('gameplay-view', true);
    } catch (err) {
      audio.playLockedBuzz();
      showToast(`FAILED TO LOAD QUESTIONS: ${err.message}`);
    }
  }

  function renderQuestionNavStrip(questions) {
    dom.questionNavStrip.innerHTML = '';
    dom.questionNavStrip.style.gridTemplateColumns = `repeat(${questions.length}, minmax(0, 1fr))`;

    questions.forEach((_, idx) => {
      const outcome = state.run.outcomes[idx];
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'q-nav-pill';
      pill.textContent = `Q${idx + 1}`;
      pill.setAttribute('aria-label', `Go to question ${idx + 1}`);

      if (idx === state.run.currentIndex) {
        pill.classList.add('is-current');
      }
      if (outcome === 'correct') {
        pill.classList.add('is-correct');
      } else if (outcome === 'wrong' || outcome === 'timeout') {
        pill.classList.add('is-wrong');
      }

      pill.addEventListener('click', () => {
        if (state.run.isSubmitting) return;
        audio.playUiClick();
        state.run.currentIndex = idx;
        renderGameplayState();
      });

      dom.questionNavStrip.appendChild(pill);
    });
  }

  function renderGameplayState() {
    const questions = getActiveQuestions();
    const idx = state.run.currentIndex;
    const question = questions[idx];
    if (!question) return;

    const outcome = state.run.outcomes[idx];
    const chosen = state.run.answers[idx];
    const revealedCorrect = state.run.revealedCorrect[idx];
    const isResolved = outcome !== null;
    const answeredCount = state.run.outcomes.filter((o) => o !== null).length;
    const percent = Math.round((answeredCount / questions.length) * 100);

    // Header, lives & progress indicators
    renderLives();
    dom.runScoreValue.textContent = `${state.run.correctCount} / ${questions.length}`;
    dom.runXpValue.textContent = `${state.run.xpEarned} XP`;
    dom.progressStatusText.textContent = `PROGRESS: ${answeredCount} / ${questions.length} SOLVED`;
    dom.progressPercentText.textContent = `${percent}%`;
    dom.gameProgressTrack.setAttribute('aria-valuemax', String(questions.length));
    dom.gameProgressTrack.setAttribute('aria-valuenow', String(answeredCount));
    dom.gameProgressFill.style.width = `${percent}%`;

    renderQuestionNavStrip(questions);

    // Question content
    const paddedNum = String(idx + 1).padStart(2, '0');
    const paddedTotal = String(questions.length).padStart(2, '0');
    dom.questionCounter.textContent = `CHALLENGE ${paddedNum} OF ${paddedTotal}`;
    dom.questionTopicTag.textContent = question.topic;
    dom.questionPrompt.innerHTML = question.question;

    // 4 Multiple-Choice Options
    dom.optionsGrid.innerHTML = '';
    question.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.disabled = isResolved || state.run.isSubmitting;

      if (isResolved) {
        if (optIdx === revealedCorrect) {
          btn.classList.add('is-correct');
        } else if (optIdx === chosen) {
          btn.classList.add('is-incorrect');
        } else {
          btn.classList.add('is-dimmed');
        }
      }

      btn.innerHTML = `
        <span class="option-letter">${OPTION_LETTERS[optIdx]}</span>
        <span class="option-label">${optText}</span>
      `;

      btn.addEventListener('click', () => handleOptionSelect(optIdx));
      dom.optionsGrid.appendChild(btn);
    });

    // Instant feedback & explanation panel
    if (isResolved) {
      const isCorrect = outcome === 'correct';
      dom.feedbackPanel.classList.remove('hidden', 'feedback-correct', 'feedback-wrong');
      dom.feedbackPanel.classList.add(isCorrect ? 'feedback-correct' : 'feedback-wrong');
      if (outcome === 'correct') {
        dom.feedbackBadge.textContent = '✓ SIGNAL STABILIZED — CORRECT';
      } else if (outcome === 'timeout') {
        dom.feedbackBadge.textContent = '⏱ TIME EXPIRED — RIFT SURGE (−1 LIFE)';
      } else {
        dom.feedbackBadge.textContent = '✕ RIFT SURGE — INCORRECT (−1 LIFE)';
      }
      dom.feedbackXpTag.textContent = isCorrect ? `+${XP_PER_CORRECT} XP` : '+0 XP';
      dom.feedbackExplanation.textContent = state.run.explanations[idx] || '';
    } else {
      dom.feedbackPanel.classList.add('hidden');
      dom.feedbackPanel.classList.remove('feedback-correct', 'feedback-wrong');
    }

    // Bottom Previous / Next controls
    dom.prevQuestionBtn.disabled = idx === 0;
    const allAnswered = answeredCount === questions.length;
    dom.nextQuestionLabel.textContent = allAnswered
      ? state.run.mode === 'special'
        ? 'COMPLETE MISSION'
        : 'FINISH SECTOR'
      : 'NEXT CHALLENGE';

    if (isResolved) {
      stopActiveTimers();
      updateTimerUI(0, true);
    } else {
      startQuestionTimer();
    }
  }

  function triggerGlitchSurge() {
    dom.questionCard.classList.remove('glitch-surge');
    void dom.questionCard.offsetWidth;
    dom.questionCard.classList.add('glitch-surge');
  }

  function triggerGameOver(reasonText) {
    stopActiveTimers();
    audio.playGameOverTone();

    const questions = getActiveQuestions();
    const solvedCount = state.run.outcomes.filter((o) => o === 'correct').length;
    const label =
      state.run.mode === 'special'
        ? `SPECIAL 0${state.run.level}`
        : LEVEL_DATA[state.run.level].number;

    dom.gameoverSubtitle.textContent = reasonText;
    dom.gameoverSectorValue.textContent = label;
    dom.gameoverSolvedValue.textContent = `${solvedCount} / ${questions.length}`;
    dom.gameoverXpValue.textContent = `${getTotalXp()} XP`;
    switchView('gameover-view', true);
  }

  async function submitServerAnswer(optionIdx, timedOut = false) {
    const questions = getActiveQuestions();
    const idx = state.run.currentIndex;
    const question = questions[idx];
    if (!question || state.run.outcomes[idx] !== null || state.run.isSubmitting) return;

    stopActiveTimers();
    state.run.isSubmitting = true;
    dom.optionsGrid.querySelectorAll('.option-btn').forEach((btn) => {
      btn.disabled = true;
    });

    try {
      const result = await apiRequest('/api/progress', {
        method: 'POST',
        body: JSON.stringify({
          action: 'answer',
          playerId: state.playerId,
          questionId: question.questionId,
          selectedOption: timedOut ? null : optionIdx,
          timedOut
        })
      });

      state.run.answers[idx] = timedOut ? null : optionIdx;
      state.run.revealedCorrect[idx] = result.correctAnswer;
      state.run.explanations[idx] = result.explanation;
      state.totalXp = result.totalXp;
      applyServerProgress(null, result.progress);

      if (result.isCorrect) {
        state.run.outcomes[idx] = 'correct';
        state.run.correctCount += 1;
        state.run.xpEarned += result.xpAwarded;
        syncPlayerUI(true);
        audio.playCorrectChime();
        showToast(`+${result.xpAwarded} XP AWARDED — RIFT STABILIZED!`);
      } else {
        state.run.outcomes[idx] = timedOut ? 'timeout' : 'wrong';
        state.run.lives = Math.max(0, state.run.lives - 1);
        syncPlayerUI(false);
        audio.playWrongSurge();
        triggerGlitchSurge();
        showToast(
          timedOut
            ? `TIME'S UP! −1 LIFE (${state.run.lives} REMAINING)`
            : `INCORRECT! −1 LIFE (${state.run.lives} REMAINING)`
        );
      }

      state.run.isSubmitting = false;
      renderGameplayState();

      if (!result.isCorrect && state.run.lives <= 0) {
        state.run.gameOverTimeoutId = window.setTimeout(() => {
          triggerGameOver(
            timedOut
              ? 'Your countdown expired on the final psychic shield. The Upside Down closed the portal.'
              : 'All three psychic shields shattered under Upside Down interference.'
          );
        }, 950);
      }
    } catch (err) {
      state.run.isSubmitting = false;
      audio.playLockedBuzz();
      showToast(`SUBMISSION FAILED: ${err.message}`);
      renderGameplayState();
    }
  }

  function handleTimeOut() {
    submitServerAnswer(null, true);
  }

  function handleOptionSelect(optionIdx) {
    submitServerAnswer(optionIdx, false);
  }

  async function completeMission() {
    const levelNum = state.run.level;
    const mode = state.run.mode;
    const questions = getActiveQuestions();
    const unansweredIdx = state.run.outcomes.findIndex((o) => o === null);

    if (unansweredIdx !== -1) {
      audio.playLockedBuzz();
      state.run.currentIndex = unansweredIdx;
      renderGameplayState();
      showToast(`COMPLETE CHALLENGE ${unansweredIdx + 1} BEFORE SEALING THE SECTOR.`);
      return;
    }

    stopActiveTimers();

    const total = questions.length;
    const correct = state.run.correctCount;
    const accuracy = Math.round((correct / total) * 100);
    const questionXp = state.run.xpEarned;
    const lifeBonus = state.run.lives * LIFE_BONUS_PER_HEART;
    const prevTotalXp = state.totalXp;

    try {
      const result = await apiRequest('/api/progress', {
        method: 'POST',
        body: JSON.stringify({
          action: 'complete',
          playerId: state.playerId,
          level: levelNum,
          mode,
          livesRemaining: state.run.lives,
          accuracy
        })
      });

      const completionBonus = result.bonusXp;
      const totalMissionXp = questionXp + completionBonus;
      state.totalXp = result.totalXp;

      if (result.unlockedNewLevel && levelNum < 4) {
        state.newlyUnlockedLevel = levelNum + 1;
      }

      applyServerProgress(null, result.progress);
      syncPlayerUI(true);
      syncLevelCards();
      notifyNewAchievements(result.newlyUnlockedAchievements);
      audio.playLevelCompleteFanfare();

      let rankText = 'C-RANK // BREACH CONTAINED';
      if (accuracy >= 90) {
        rankText = 'S-RANK // MASTER OF HAWKINS';
      } else if (accuracy >= 70) {
        rankText = 'A-RANK // RIFT SEALED';
      } else if (accuracy >= 50) {
        rankText = 'B-RANK // PORTAL STABILIZED';
      }

      const levelInfo = LEVEL_DATA[levelNum];
      const specialInfo = SPECIAL_MISSION_META[levelNum];
      dom.completionRankBadge.textContent = rankText;

      if (mode === 'special') {
        dom.completionSectorTag.textContent = `SPECIAL MISSION 0${levelNum} COMPLETE`;
        dom.completionHeading.textContent = specialInfo.title;
        dom.completionSubtitle.textContent = `Agent ${state.playerName || 'UNKNOWN'}, you conquered the 5-challenge Upside Down anomaly!`;
        dom.compBonusNote.textContent = `BREAKDOWN: ${questionXp} QUESTION XP + ${completionBonus} SPECIAL MISSION BONUS XP`;
        dom.compSpecialBtn.classList.add('hidden');
      } else {
        dom.completionSectorTag.textContent = `${levelInfo.number} COMPLETE`;
        dom.completionHeading.textContent =
          levelNum === 4 ? 'UPSIDE DOWN CONQUERED' : `${levelInfo.topic}`;
        dom.completionSubtitle.textContent = `Agent ${state.playerName || 'UNKNOWN'}, your linear algebra telemetry for ${levelInfo.number} is saved to the SQL database.`;
        dom.compBonusNote.textContent = `BREAKDOWN: ${questionXp} QUESTION XP + ${LEVEL_COMPLETION_BONUS} LEVEL BONUS + ${lifeBonus} LIFE BONUS (${state.run.lives} LIVES LEFT)`;
        dom.compSpecialBtn.textContent = `★ SPECIAL MISSION 0${levelNum} (+${SPECIAL_MISSION_BONUS} XP)`;
        dom.compSpecialBtn.classList.remove('hidden');
      }

      dom.compCorrectValue.textContent = `${correct} / ${total}`;
      dom.compAccuracyValue.textContent = `${accuracy}%`;
      animateNumber(dom.compXpValue, 0, totalMissionXp, '+', ' XP', 650);
      animateNumber(dom.compTotalXpValue, prevTotalXp, state.totalXp, '', ' XP', 750);

      if (mode === 'special') {
        dom.completionUnlockBanner.textContent =
          levelNum < 4
            ? `SPECIAL ANOMALY CLEARED — PROCEED TO ${LEVEL_DATA[levelNum + 1].number}!`
            : 'ALL SPECIAL ANOMALIES & SECTORS CONQUERED!';
      } else if (levelNum === 4) {
        dom.completionUnlockBanner.textContent =
          'MOTHERGATE SEALED — ALL FOUR SECTORS CLEARED. TRY SPECIAL MISSION 04!';
      } else {
        const nextInfo = LEVEL_DATA[levelNum + 1];
        dom.completionUnlockBanner.textContent = result.unlockedNewLevel
          ? `NEW SECTOR UNLOCKED: ${nextInfo.number} – ${nextInfo.topic}`
          : `${nextInfo.number} (${nextInfo.topic}) + SPECIAL MISSION 0${levelNum} READY.`;
      }

      dom.compNextLevelBtn.classList.toggle('hidden', levelNum >= 4);

      dom.completionCard.classList.remove('victory-animate');
      void dom.completionCard.offsetWidth;
      dom.completionCard.classList.add('victory-animate');
      switchView('completion-view', true);
    } catch (err) {
      audio.playLockedBuzz();
      showToast(`FAILED TO SAVE COMPLETION: ${err.message}`);
    }
  }

  /* ========================================================================
     5. EVENT LISTENERS
     ======================================================================== */
  function bindEvents() {
    // Music toggle
    dom.musicToggleBtn.addEventListener('click', () => {
      const active = audio.toggleMusic();
      dom.musicToggleBtn.setAttribute('aria-pressed', String(active));
      dom.musicToggleLabel.textContent = active ? 'MUSIC: ON' : 'MUSIC: OFF';
      showToast(active ? 'RIFT SYNTH MUSIC ACTIVATED' : 'RIFT SYNTH MUSIC PAUSED');
    });

    // Global Mute / Unmute toggle
    dom.muteToggleBtn.addEventListener('click', () => {
      const muted = audio.setMuted(!audio.isMuted);
      dom.muteToggleBtn.setAttribute('aria-pressed', String(muted));
      dom.muteToggleLabel.textContent = muted ? 'MUTED' : 'SFX: ON';
      dom.muteIconOn.classList.toggle('hidden', muted);
      dom.muteIconOff.classList.toggle('hidden', !muted);
      if (!muted) audio.playUiClick();
      showToast(muted ? 'ALL AUDIO MUTED' : 'AUDIO UNMUTED');
    });

    // Achievements modal open / close
    dom.achievementsBtn.addEventListener('click', () => {
      audio.playUiClick();
      renderAchievementsModal();
      dom.achievementsModal.classList.remove('hidden');
    });

    dom.closeAchievementsBtn.addEventListener('click', () => {
      audio.playUiClick();
      dom.achievementsModal.classList.add('hidden');
    });

    dom.achievementsModal.addEventListener('click', (event) => {
      if (event.target === dom.achievementsModal) {
        dom.achievementsModal.classList.add('hidden');
      }
    });

    // Leaderboard modal open / close
    dom.leaderboardBtn.addEventListener('click', () => {
      audio.playUiClick();
      openLeaderboardModal();
    });

    dom.closeLeaderboardBtn.addEventListener('click', () => {
      audio.playUiClick();
      dom.leaderboardModal.classList.add('hidden');
    });

    dom.leaderboardModal.addEventListener('click', (event) => {
      if (event.target === dom.leaderboardModal) {
        dom.leaderboardModal.classList.add('hidden');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (!dom.achievementsModal.classList.contains('hidden')) {
          dom.achievementsModal.classList.add('hidden');
        }
        if (!dom.leaderboardModal.classList.contains('hidden')) {
          dom.leaderboardModal.classList.add('hidden');
        }
      }
    });

    // Brand button returns Home
    dom.hudBrandBtn.addEventListener('click', () => {
      audio.playUiClick();
      if (state.currentView !== 'home-view') {
        switchView('home-view');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // Clear validation feedback as user types
    dom.playerNameInput.addEventListener('input', () => {
      dom.nameInputWrapper.classList.remove('has-error');
      dom.nameErrorMsg.textContent = '';
    });

    // Player entry + Start Game (registers or continues saved game in SQL)
    dom.entryForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const rawName = dom.playerNameInput.value.trim().toUpperCase();

      if (!/^[A-Z0-9 _-]{2,20}$/.test(rawName)) {
        audio.playLockedBuzz();
        dom.nameInputWrapper.classList.remove('has-error');
        void dom.nameInputWrapper.offsetWidth;
        dom.nameInputWrapper.classList.add('has-error');
        dom.nameErrorMsg.textContent =
          'CODENAME MUST BE 2-20 CHARACTERS (LETTERS, NUMBERS, SPACES, - OR _).';
        dom.playerNameInput.focus();
        return;
      }

      try {
        const data = await apiRequest('/api/players', {
          method: 'POST',
          body: JSON.stringify({ playerName: rawName })
        });

        applyServerProgress(data.player, data.progress);
        syncPlayerUI();
        syncLevelCards();
        audio.playPortalSweep();
        showToast(
          data.isReturningPlayer
            ? `WELCOME BACK, AGENT ${state.playerName}. SAVED PROGRESS LOADED.`
            : `WELCOME, AGENT ${state.playerName}. CLEARANCE GRANTED.`
        );
        switchView('level-select-view', true);
      } catch (err) {
        audio.playLockedBuzz();
        dom.nameErrorMsg.textContent = err.message;
        showToast(`REGISTRATION FAILED: ${err.message}`);
      }
    });

    // Quick scroll buttons to How to Play & Game Rules
    dom.scrollHowToPlayBtn.addEventListener('click', () => scrollToDossier(dom.howToPlaySection));
    dom.scrollGameRulesBtn.addEventListener('click', () => scrollToDossier(dom.gameRulesSection));

    // Back to Home from Level Selection
    dom.backToHomeBtn.addEventListener('click', () => {
      audio.playUiClick();
      switchView('home-view');
    });

    // Switch Agent / Reset active session
    dom.switchAgentBtn.addEventListener('click', () => {
      audio.playUiClick();
      clearSessionIdentity();
      dom.playerNameInput.value = '';
      syncPlayerUI();
      syncLevelCards();
      showToast('AGENT SESSION CLEARED. ENTER A CODENAME TO START OR RESUME.');
      switchView('home-view');
    });

    // Level card play buttons
    dom.levelCards.forEach((card) => {
      const levelNum = Number(card.dataset.level);
      const playBtn = card.querySelector('.play-level-btn');

      playBtn.addEventListener('click', () => {
        if (levelNum > state.unlockedLevel) {
          audio.playLockedBuzz();
          card.classList.remove('shake-locked');
          void card.offsetWidth;
          card.classList.add('shake-locked');
          showToast(`SECTOR 0${levelNum} LOCKED — COMPLETE LEVEL 0${levelNum - 1} FIRST.`);
          return;
        }

        audio.playPortalSweep();
        openLevelBriefing(levelNum);
      });
    });

    // Special Mission buttons on Level Selection Cards
    dom.specialCardBtns.forEach((btn) => {
      const levelNum = Number(btn.dataset.specialLevel);
      btn.addEventListener('click', () => {
        audio.playPortalSweep();
        startMission(levelNum, 'special');
      });
    });

    // Back from Briefing to Level Selection
    dom.briefingBackBtn.addEventListener('click', () => {
      audio.playUiClick();
      switchView('level-select-view');
    });

    // Launch 10-question gameplay from Briefing
    dom.launchMissionBtn.addEventListener('click', () => {
      audio.playPortalSweep();
      startMission(state.selectedLevel, 'level');
    });

    // Gameplay navigation & controls
    dom.gameExitBtn.addEventListener('click', () => {
      audio.playUiClick();
      syncLevelCards();
      switchView('level-select-view');
    });

    dom.prevQuestionBtn.addEventListener('click', () => {
      if (state.run.currentIndex > 0) {
        audio.playUiClick();
        state.run.currentIndex -= 1;
        renderGameplayState();
      }
    });

    dom.nextQuestionBtn.addEventListener('click', () => {
      const questions = getActiveQuestions();
      const allAnswered = state.run.outcomes.every((o) => o !== null);

      if (allAnswered || state.run.currentIndex === questions.length - 1) {
        completeMission();
        return;
      }

      audio.playUiClick();
      state.run.currentIndex += 1;
      renderGameplayState();
    });

    // Level Completion Screen actions
    dom.compSpecialBtn.addEventListener('click', () => {
      audio.playPortalSweep();
      startMission(state.selectedLevel, 'special');
    });

    dom.compNextLevelBtn.addEventListener('click', () => {
      const nextLevel = Math.min(4, state.selectedLevel + 1);
      audio.playPortalSweep();
      startMission(nextLevel, 'level');
    });

    dom.compReplayBtn.addEventListener('click', () => {
      audio.playPortalSweep();
      startMission(state.run.level, state.run.mode);
    });

    dom.compLevelsBtn.addEventListener('click', () => {
      audio.playUiClick();
      syncLevelCards();
      switchView('level-select-view');
    });

    dom.compHomeBtn.addEventListener('click', () => {
      audio.playUiClick();
      switchView('home-view');
    });

    // Game Over Screen actions
    dom.gameoverRestartBtn.addEventListener('click', () => {
      audio.playPortalSweep();
      startMission(state.run.level, state.run.mode);
    });

    dom.gameoverLevelsBtn.addEventListener('click', () => {
      audio.playUiClick();
      syncLevelCards();
      switchView('level-select-view');
    });

    dom.gameoverHomeBtn.addEventListener('click', () => {
      audio.playUiClick();
      switchView('home-view');
    });
  }

  /* ========================================================================
     6. INITIALIZATION (RESTORE SAVED PROGRESS FROM SQL DATABASE)
     ======================================================================== */
  async function init() {
    loadSessionIdentity();
    new AtmosphereEngine(dom.canvas, dom.lightningFlash);
    syncPlayerUI();
    syncLevelCards();
    bindEvents();

    if (state.playerId) {
      try {
        const data = await apiRequest(`/api/progress/${encodeURIComponent(state.playerId)}`);
        applyServerProgress(data.player, data.progress);
        syncPlayerUI();
        syncLevelCards();
      } catch {
        // Session not found or backend offline; keep codename prefilled
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
