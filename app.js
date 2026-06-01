/* ==========================================================================
   NERV TACTICAL SYSTEMS JS ENGINE (app.js)
   Features: Web Audio Synthesizer, Canvas Pilot Sync, Combat Simulator,
             MAGI Consensus Engine, Command Line Shell, and Dossiers
   ========================================================================== */

// --- DOSSIER DATA ---
const DOSSIER_DATABASE = {
  pilots: {
    shinji: {
      name: "Shinji Ikari",
      designation: "Third Child",
      assignment: "Pilot Evangelion Unit-01",
      sync: "Harmonic Optimal (58.2% - 82.5%)",
      desc: "Anak Ketiga. Memiliki keterikatan neurologis yang sangat kuat dengan Evangelion Unit-01. Menunjukkan ketahanan mental fluktuatif namun berpotensi memicu kondisi Berserk dalam keadaan krisis ekstrem.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ff5500; fill: none; stroke-width: 0.5;">
        <circle cx="50" cy="30" r="15" />
        <path d="M 50,45 L 50,75 M 50,55 L 30,50 M 50,55 L 70,50 M 50,75 L 35,95 M 50,75 L 65,95" />
        <line x1="20" y1="30" x2="80" y2="30" stroke-dasharray="2,2" />
        <line x1="50" y1="10" x2="50" y2="90" stroke-dasharray="2,2" />
        <text x="5" y="15" fill="#ff5500" font-size="6" font-family="monospace">P-LINK: ACTIVE</text>
      </svg>`
    },
    rei: {
      name: "Rei Ayanami",
      designation: "First Child",
      assignment: "Pilot Evangelion Unit-00",
      sync: "Calibrated Stable (42.0%)",
      desc: "Anak Pertama. Kepribadian tertutup dan sangat loyal kepada Komandan Gendo Ikari. Sinkronisasi dengan Unit-00 stabil namun mengalami gangguan resonansi jika terjadi fluktuasi mental berat.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ffcc00; fill: none; stroke-width: 0.5;">
        <circle cx="50" cy="30" r="12" />
        <path d="M 50,42 L 50,70 M 50,50 L 35,45 M 50,50 L 65,45 M 50,70 L 38,90 M 50,70 L 62,90" />
        <circle cx="50" cy="30" r="18" stroke-dasharray="1,2" />
        <line x1="50" y1="5" x2="50" y2="95" stroke-dasharray="1,1" />
        <text x="5" y="15" fill="#ffcc00" font-size="6" font-family="monospace">RE-TYPE: 00</text>
      </svg>`
    },
    asuka: {
      name: "Asuka Langley Soryu",
      designation: "Second Child",
      assignment: "Pilot Evangelion Unit-02",
      sync: "Aggressive Peak (64.8% - 78.1%)",
      desc: "Anak Kedua. Memiliki kemampuan taktis tempur tertinggi dengan temperamen agresif. Memerlukan penyesuaian berkala pada Harmonic Threshold untuk mencegah penolakan saraf dari Unit-02.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ff0033; fill: none; stroke-width: 0.5;">
        <circle cx="50" cy="28" r="14" />
        <path d="M 50,42 L 50,72 M 50,52 L 28,52 M 50,52 L 72,52 M 50,72 L 32,95 M 50,72 L 68,95" />
        <polygon points="50,10 40,25 60,25" stroke-dasharray="2,2" />
        <text x="5" y="15" fill="#ff0033" font-size="6" font-family="monospace">A10-CON: MAX</text>
      </svg>`
    }
  },
  evas: {
    eva01: {
      name: "Evangelion Unit-01",
      designation: "Test Type",
      assignment: "Pilot: Shinji Ikari",
      sync: "A10 Core Connection: Optimal",
      desc: "Model uji coba NERV. Dikembangkan menggunakan cetak biru fisik dari Lilith. Unit satu-satunya yang terbukti mampu beroperasi secara independen dalam mode 'Berserk' tanpa suplai daya eksternal.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ff5500; fill: none; stroke-width: 0.5;">
        <polygon points="50,15 25,45 35,85 65,85 75,45" />
        <polygon points="50,15 40,40 50,45 60,40" />
        <line x1="50" y1="15" x2="50" y2="85" />
        <circle cx="50" cy="45" r="5" fill="#ff5500" />
        <text x="5" y="15" fill="#ff5500" font-size="6" font-family="monospace">TEST-TYPE: 01</text>
      </svg>`
    },
    eva00: {
      name: "Evangelion Unit-00",
      designation: "Prototype",
      assignment: "Pilot: Rei Ayanami",
      sync: "Synapse Link: Stable",
      desc: "Prototipe pertama Evangelion yang sukses secara operasional. Berwarna kuning/biru setelah perbaikan. Memiliki struktur armor pelindung termal tebal dan sensor optik tunggal di wajah.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ffcc00; fill: none; stroke-width: 0.5;">
        <polygon points="50,20 30,50 40,80 60,80 70,50" />
        <circle cx="50" cy="40" r="8" />
        <line x1="30" y1="50" x2="70" y2="50" />
        <text x="5" y="15" fill="#ffcc00" font-size="6" font-family="monospace">PROTO-TYPE: 00</text>
      </svg>`
    },
    eva02: {
      name: "Evangelion Unit-02",
      designation: "Production Model",
      assignment: "Pilot: Asuka Langley Soryu",
      sync: "Synapse Link: Aggressive",
      desc: "Evangelion Model Produksi massal pertama. Dibuat di NERV Cabang Jerman. Dioptimalkan sepenuhnya untuk pertempuran aktif dengan persenjataan berat dan sistem saraf taktis bersensitivitas tinggi.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ff0033; fill: none; stroke-width: 0.5;">
        <polygon points="50,15 20,40 30,85 70,85 80,40" />
        <circle cx="42" cy="35" r="3" fill="#ff0033" />
        <circle cx="58" cy="35" r="3" fill="#ff0033" />
        <circle cx="42" cy="48" r="3" fill="#ff0033" />
        <circle cx="58" cy="48" r="3" fill="#ff0033" />
        <text x="5" y="15" fill="#ff0033" font-size="6" font-family="monospace">PROD-MODEL: 02</text>
      </svg>`
    }
  },
  angels: {
    ramiel: {
      name: "Ramiel (5th Angel)",
      designation: "Pattern Blue - Airborne",
      assignment: "Target Classified: High Danger",
      sync: "AT-Field Output: Class-A (Massive)",
      desc: "Malaikat Kelima. Berbentuk oktahedron biru raksasa. Memiliki kemampuan menembakkan laser partikel berenergi tinggi yang mematikan dan dilindungi oleh AT-Field terkuat yang pernah terdeteksi.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ff5500; fill: none; stroke-width: 0.5;">
        <polygon points="50,10 85,50 50,90 15,50" />
        <line x1="15" y1="50" x2="85" y2="50" />
        <line x1="50" y1="10" x2="50" y2="90" />
        <polygon points="50,50 85,50 50,90" fill="rgba(255, 85, 0, 0.1)" />
        <text x="5" y="15" fill="#ff5500" font-size="6" font-family="monospace">ANGEL: 05</text>
      </svg>`
    },
    sachiel: {
      name: "Sachiel (3rd Angel)",
      designation: "Pattern Blue - Amphibious",
      assignment: "Target Neutralized",
      sync: "AT-Field Output: Medium",
      desc: "Malaikat Ketiga. Memiliki struktur humanoid berotot dengan wajah bertopeng tulang khas. Menggunakan tombak energi menusuk dan berkemampuan adaptasi regenerasi fisik yang sangat cepat.",
      wireframe: `<svg viewBox="0 0 100 100" width="100%" height="100%" style="stroke: #ff0033; fill: none; stroke-width: 0.5;">
        <polygon points="50,20 35,10 20,40 50,90 80,40 65,10" />
        <circle cx="50" cy="30" r="6" />
        <circle cx="50" cy="50" r="14" stroke-dasharray="2,2" />
        <text x="5" y="15" fill="#ff0033" font-size="6" font-family="monospace">ANGEL: 03</text>
      </svg>`
    }
  }
};

// --- PROCEDURAL WEB AUDIO SYNTHESIZER ---
class AudioSynth {
  constructor() {
    this.ctx = null;
    this.masterVol = null;
    this.ambientHum = null;
    this.sirenOsc1 = null;
    this.sirenOsc2 = null;
    this.sirenInterval = null;
    this.isEnabled = false;
  }

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterVol = this.ctx.createGain();
      this.masterVol.gain.value = 0.25; // Keep overall volume comfortable
      this.masterVol.connect(this.ctx.destination);
      this.isEnabled = true;
      
      // Start reactor hum ambient
      this.startAmbientHum();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser.", e);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend();
    }
  }

  // Pure mechanical keyboard click sound
  playClick() {
    if (!this.isEnabled || !this.ctx) return;
    this.resume();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1000, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.05);

    filter.type = 'highpass';
    filter.frequency.setValueAtTime(400, now);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterVol);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Reactor core background hum generator
  startAmbientHum() {
    if (!this.isEnabled || !this.ctx) return;
    this.resume();

    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const humVol = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.value = 55; // Low A frequency

    osc2.type = 'sawtooth';
    osc2.frequency.value = 110; // Octave harmonic

    filter.type = 'lowpass';
    filter.frequency.value = 80; // Cut off harsh high frequencies

    humVol.gain.value = 0.08; // Keep it very subtle in the background

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(humVol);
    humVol.connect(this.masterVol);

    osc1.start(now);
    osc2.start(now);

    this.ambientHum = { osc1, osc2, humVol };
  }

  stopAmbientHum() {
    if (this.ambientHum) {
      try {
        this.ambientHum.osc1.stop();
        this.ambientHum.osc2.stop();
      } catch(e){}
      this.ambientHum = null;
    }
  }

  // Classic mechanical rotating siren (sliding pitch)
  startEmergencySiren() {
    if (!this.isEnabled || !this.ctx || this.sirenOsc1) return;
    this.resume();

    const now = this.ctx.currentTime;
    
    // Create twin oscillators for a fuller, terrifying klaxon sound
    this.sirenOsc1 = this.ctx.createOscillator();
    this.sirenOsc2 = this.ctx.createOscillator();
    const sirenVol = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    this.sirenOsc1.type = 'sawtooth';
    this.sirenOsc2.type = 'sine';

    filter.type = 'lowpass';
    filter.frequency.value = 1000;

    sirenVol.gain.setValueAtTime(0.12, now);

    this.sirenOsc1.connect(filter);
    this.sirenOsc2.connect(filter);
    filter.connect(sirenVol);
    sirenVol.connect(this.masterVol);

    this.sirenOsc1.start(now);
    this.sirenOsc2.start(now);

    // Dynamic siren pitch automation loop
    const sweep = () => {
      if (!this.sirenOsc1 || !this.ctx) return;
      const t = this.ctx.currentTime;
      // Sliding frequency 450Hz <-> 850Hz every 1.2 seconds
      this.sirenOsc1.frequency.setValueAtTime(450, t);
      this.sirenOsc1.frequency.exponentialRampToValueAtTime(850, t + 0.6);
      this.sirenOsc1.frequency.exponentialRampToValueAtTime(450, t + 1.2);

      this.sirenOsc2.frequency.setValueAtTime(454, t);
      this.sirenOsc2.frequency.exponentialRampToValueAtTime(854, t + 0.6);
      this.sirenOsc2.frequency.exponentialRampToValueAtTime(454, t + 1.2);
    };

    sweep();
    this.sirenInterval = setInterval(sweep, 1200);
    this.sirenVolumeNode = sirenVol;
  }

  stopEmergencySiren() {
    if (this.sirenInterval) {
      clearInterval(this.sirenInterval);
      this.sirenInterval = null;
    }
    if (this.sirenOsc1 && this.sirenOsc2) {
      try {
        this.sirenOsc1.stop();
        this.sirenOsc2.stop();
      } catch(e){}
      this.sirenOsc1 = null;
      this.sirenOsc2 = null;
    }
  }

  // Supercomputer computing sonar sound
  playMagiThink() {
    if (!this.isEnabled || !this.ctx) return;
    this.resume();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Random high pitch pulse
    const pitches = [1800, 2200, 2600, 3000];
    const pitch = pitches[Math.floor(Math.random() * pitches.length)];
    osc.frequency.setValueAtTime(pitch, now);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.masterVol);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  // Consensus achieved sound (harmonic chord)
  playMagiResult() {
    if (!this.isEnabled || !this.ctx) return;
    this.resume();

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 Major chord
    
    notes.forEach(freq => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

      osc.connect(gain);
      gain.connect(this.masterVol);

      osc.start(now);
      osc.stop(now + 0.9);
    });
  }

  // Positron rifle charging sound (pitch ramp up)
  playChargeUp(durationSec) {
    if (!this.isEnabled || !this.ctx) return null;
    this.resume();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(1500, now + durationSec);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(2000, now + durationSec);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.15, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterVol);

    osc.start(now);
    
    return { osc, gain };
  }

  // Positron blast (massive explosive decay)
  playDischarge() {
    if (!this.isEnabled || !this.ctx) return;
    this.resume();

    const now = this.ctx.currentTime;
    
    // 1. Low frequency shockwave
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.linearRampToValueAtTime(20, now + 0.5);
    oscGain.gain.setValueAtTime(0.4, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc.connect(oscGain);
    oscGain.connect(this.masterVol);
    osc.start(now);
    osc.stop(now + 1.0);

    // 2. White noise static blast
    const bufferSize = this.ctx.sampleRate * 1.5; // 1.5 seconds
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(300, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(50, now + 1.2);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.5, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterVol);

    noise.start(now);
    noise.stop(now + 1.6);
  }
}

// Instantiate procedural synthesizer globally
const synth = new AudioSynth();


// --- SYSTEM ENGINE CLASS ---
class NervEngine {
  constructor() {
    // State Variables
    this.pilot = "shinji";
    this.syncRate = 58.2;
    this.harmonic = 60;
    this.noise = 25;
    this.lclTemp = 36.5;
    this.umbilicalCable = true;
    this.powerReserve = 300.00; // 5:00.00 in seconds
    this.powerInterval = null;
    this.angelHealth = 100.00;
    this.weaponCharge = 0.00;
    this.weaponState = "idle"; // idle, charging, charged, cooling
    this.chargeAudioSource = null;
    this.alertActive = false;
    this.overrideMagi = false;
    
    // Self-destruct sequences
    this.destructActive = false;
    this.destructTime = 10.00;
    this.destructInterval = null;

    // Cache elements
    this.el = {
      systemTime: document.getElementById("system-time"),
      secBadge: document.getElementById("security-badge"),
      secText: document.getElementById("security-text"),
      audioToggle: document.getElementById("btn-audio-toggle"),
      audioLabel: document.getElementById("audio-status-label"),
      emergencyBtn: document.getElementById("btn-emergency"),
      selfDestructBtn: document.getElementById("btn-self-destruct"),
      
      // Sync
      canvas: document.getElementById("sync-wave-canvas"),
      syncPercent: document.getElementById("sync-rate-percent"),
      syncStatusText: document.getElementById("sync-status-text"),
      slideHarmonic: document.getElementById("slider-harmonic"),
      slideNoise: document.getElementById("slider-noise"),
      slideLcl: document.getElementById("slider-lcl"),
      valHarmonic: document.getElementById("val-harmonic"),
      valNoise: document.getElementById("val-noise"),
      valLcl: document.getElementById("val-lcl"),
      pilotTabs: document.querySelectorAll(".pilot-tab"),

      // MAGI
      magiMelchior: document.getElementById("magi-melchior"),
      magiBalthasar: document.getElementById("magi-balthasar"),
      magiCasper: document.getElementById("magi-casper"),
      magiQueryInput: document.getElementById("input-magi-query"),
      magiConsultBtn: document.getElementById("btn-magi-consult"),
      magiVerdict: document.getElementById("consensus-verdict"),

      // Tactical/Combat
      radarSweep: document.getElementById("radar-sweep"),
      hudAlertBanner: document.getElementById("hud-alert-banner"),
      angelHealthLabel: document.getElementById("angel-health-label"),
      barAngelHealth: document.getElementById("bar-angel-health"),
      powerReserveTimer: document.getElementById("power-reserve-timer"),
      barPowerReserve: document.getElementById("bar-power-reserve"),
      btnSeverCable: document.getElementById("btn-sever-cable"),
      btnChargePsr: document.getElementById("btn-charge-psr"),
      btnFirePsr: document.getElementById("btn-fire-psr"),
      barPsrCharge: document.getElementById("bar-psr-charge"),
      lblPsrCharge: document.getElementById("lbl-psr-charge"),
      weaponStatusBulb: document.getElementById("weapon-status-bulb"),
      umbilicalCableLine: document.getElementById("umbilical-visual-cable"),
      angelGroup: document.getElementById("angel-group"),
      angelRing: document.getElementById("angel-ring"),
      radarDistance: document.getElementById("radar-distance"),

      // Diagnostics Log
      diagnosticLogs: document.getElementById("system-diagnostic-logs"),

      // Dossier
      dossierTabs: document.querySelectorAll(".dossier-tab"),
      dossierVisual: document.getElementById("dossier-visual"),
      dossierTitle: document.getElementById("dossier-title"),
      dossierDesignation: document.getElementById("meta-designation"),
      dossierAssignment: document.getElementById("meta-assignment"),
      dossierSync: document.getElementById("meta-sync"),
      dossierDescription: document.getElementById("dossier-description"),
      dossierItemNav: document.getElementById("dossier-item-nav"),

      // Terminal
      shellInput: document.getElementById("terminal-shell-input"),
      shellSendBtn: document.getElementById("btn-shell-send"),

      // Self Destruct
      lockdownModal: document.getElementById("lockdown-modal"),
      destructCountdown: document.getElementById("destruct-countdown"),
      inputLockdownCode: document.getElementById("input-lockdown-code"),
      btnAbortLockdown: document.getElementById("btn-lockdown-abort")
    };
    
    this.canvasCtx = this.el.canvas.getContext("2d");
    this.radarRotation = 0;
  }

  init() {
    this.setupEventListeners();
    this.startSystemClock();
    this.startCanvasAnimation();
    this.startRadarSweep();
    this.loadDossierCategory("pilots", "shinji");
    this.logDiagnostic("SYSTEM ONLINE. MAGI LINK RESILIENT.");
  }

  // LOG OUTPUT GENERATOR
  logDiagnostic(text) {
    const timeStr = new Date().toISOString().slice(11, 23).replace('Z', '');
    const logItem = document.createElement("div");
    logItem.textContent = `[${timeStr}]: ${text}`;
    this.el.diagnosticLogs.appendChild(logItem);
    this.el.diagnosticLogs.scrollTop = this.el.diagnosticLogs.scrollHeight;
  }

  // REALTIME SECURITY & SYSTEM CLOCK
  startSystemClock() {
    setInterval(() => {
      const now = new Date();
      const pad = (num, size = 2) => String(num).padStart(size, '0');
      const hours = pad(now.getHours());
      const minutes = pad(now.getMinutes());
      const seconds = pad(now.getSeconds());
      const ms = pad(Math.floor(now.getMilliseconds() / 10));
      
      this.el.systemTime.textContent = `${hours}:${minutes}:${seconds}:${ms}`;
    }, 45);
  }

  // RADAR ROTATION SWEEP
  startRadarSweep() {
    const rotate = () => {
      if (this.angelHealth > 0) {
        this.radarRotation = (this.radarRotation + 1.2) % 360;
        this.el.radarSweep.setAttribute("transform", `rotate(${this.radarRotation} 250 150)`);
      }
      requestAnimationFrame(rotate);
    };
    rotate();
  }

  // EVENT DISPATCHERS & UI CLICK BINDINGS
  setupEventListeners() {
    // Master Audio Button click
    this.el.audioToggle.addEventListener("click", () => {
      if (!synth.isEnabled) {
        synth.init();
        this.el.audioLabel.textContent = "ON";
        this.el.audioLabel.className = "status-on";
        this.el.audioToggle.style.boxShadow = "0 0 10px var(--color-green-glow)";
        this.logDiagnostic("SYSTEM SOUND ACTIVATED. BACKGROUND CORE RESONATOR ENERGIZED.");
      } else {
        synth.suspend();
        synth.isEnabled = false;
        this.el.audioLabel.textContent = "OFF";
        this.el.audioLabel.className = "status-off";
        this.el.audioToggle.style.boxShadow = "none";
        this.logDiagnostic("SYSTEM SOUND SUSPENDED.");
      }
    });

    // Alert buttons clicks
    this.el.emergencyBtn.addEventListener("click", () => {
      synth.playClick();
      this.triggerEmergency();
    });

    this.el.selfDestructBtn.addEventListener("click", () => {
      synth.playClick();
      this.triggerSelfDestruct();
    });

    // Pilot selection tabs
    this.el.pilotTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        synth.playClick();
        this.el.pilotTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        
        const pilotKey = tab.getAttribute("data-pilot");
        this.switchPilot(pilotKey);
      });
    });

    // Neural synchronization sliders changes
    this.el.slideHarmonic.addEventListener("input", (e) => {
      this.harmonic = parseInt(e.target.value);
      this.el.valHarmonic.textContent = `${this.harmonic}Hz`;
      this.recalculateSyncRate();
    });

    this.el.slideNoise.addEventListener("input", (e) => {
      this.noise = parseInt(e.target.value);
      this.el.valNoise.textContent = `${this.noise}dB`;
      this.recalculateSyncRate();
    });

    this.el.slideLcl.addEventListener("input", (e) => {
      this.lclTemp = parseFloat(e.target.value);
      this.el.valLcl.textContent = `${this.lclTemp.toFixed(1)}°C`;
      this.recalculateSyncRate();
    });

    // MAGI consultation trigger
    this.el.magiConsultBtn.addEventListener("click", () => {
      synth.playClick();
      this.consultMagi();
    });

    this.el.magiQueryInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        synth.playClick();
        this.consultMagi();
      }
    });

    // Battle tactics triggers
    this.el.btnSeverCable.addEventListener("click", () => {
      synth.playClick();
      this.severUmbilicalCable();
    });

    this.el.btnChargePsr.addEventListener("click", () => {
      synth.playClick();
      this.chargePositronSniperRifle();
    });

    this.el.btnFirePsr.addEventListener("click", () => {
      synth.playClick();
      this.firePositronSniperRifle();
    });

    // Dossiers Category Navigation
    this.el.dossierTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        synth.playClick();
        this.el.dossierTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        
        const category = tab.getAttribute("data-cat");
        const defaultItem = Object.keys(DOSSIER_DATABASE[category])[0];
        this.loadDossierCategory(category, defaultItem);
      });
    });

    // Terminal triggers
    this.el.shellSendBtn.addEventListener("click", () => {
      synth.playClick();
      this.executeTerminalCommand();
    });

    this.el.shellInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        synth.playClick();
        this.executeTerminalCommand();
      }
    });

    // Self-destruct Cancel
    this.el.btnAbortLockdown.addEventListener("click", () => {
      synth.playClick();
      this.abortLockdown();
    });

    this.el.inputLockdownCode.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        synth.playClick();
        this.abortLockdown();
      }
    });

    // Click anywhere sound for deep immersion
    document.addEventListener("click", (e) => {
      if (synth.isEnabled && e.target.tagName !== "BUTTON" && e.target.tagName !== "INPUT") {
        synth.playClick();
      }
    });
  }

  // NEURAL RESCALING & PERCENTAGE CALCULATION
  switchPilot(pilotKey) {
    this.pilot = pilotKey;
    const baseRates = { shinji: 58.2, rei: 42.0, asuka: 64.8 };
    this.syncRate = baseRates[pilotKey];
    
    // Reset sliders baseline
    const sliders = {
      shinji: { harmonic: 60, noise: 25, lcl: 36.5 },
      rei: { harmonic: 40, noise: 12, lcl: 35.0 },
      asuka: { harmonic: 78, noise: 40, lcl: 38.2 }
    };

    const cfg = sliders[pilotKey];
    this.harmonic = cfg.harmonic;
    this.noise = cfg.noise;
    this.lclTemp = cfg.lcl;

    this.el.slideHarmonic.value = cfg.harmonic;
    this.el.valHarmonic.textContent = `${cfg.harmonic}Hz`;
    this.el.slideNoise.value = cfg.noise;
    this.el.valNoise.textContent = `${cfg.noise}dB`;
    this.el.slideLcl.value = cfg.lcl;
    this.el.valLcl.textContent = `${cfg.lcl.toFixed(1)}°C`;

    this.recalculateSyncRate();
    this.logDiagnostic(`EVA OPERATIONAL COMMAND DELEGATED TO PILOT [${pilotKey.toUpperCase()}]. SYNC SYNERGY ESTABLISHED.`);
  }

  recalculateSyncRate() {
    // Formula to derive sync rate from nerve sliders
    // Ideal: Temperature = 36.5C, Noise = 0dB, Harmonic frequency matching pilot resonance
    const idealHarmonics = { shinji: 60, rei: 40, asuka: 78 };
    const baseRates = { shinji: 60, rei: 45, asuka: 70 };
    
    const deltaH = Math.abs(this.harmonic - idealHarmonics[this.pilot]);
    const idealTemp = 36.5;
    const deltaT = Math.abs(this.lclTemp - idealTemp);

    let calculated = baseRates[this.pilot] - (deltaH * 0.5) - (this.noise * 0.3) - (deltaT * 4);
    calculated = Math.max(0, Math.min(100, calculated)); // Lock 0% to 100%

    // Chance to induce berserk if sync rate rises extreme
    if (this.pilot === "shinji" && calculated > 85) {
      this.el.syncStatusText.textContent = "SYNCHRONIZATION RATIO: WARNING - CRITICAL BOUNDARY";
      this.el.syncStatusText.className = "sync-status text-red font-neon";
      this.el.syncPercent.className = "sync-percentage font-neon text-red";
    } else {
      this.el.syncStatusText.textContent = calculated > 50 ? "HARMONIC RATIO: OPTIMAL" : "HARMONIC RATIO: SIGNAL ATTENUATED";
      this.el.syncStatusText.className = calculated > 50 ? "sync-status text-green" : "sync-status text-yellow";
      this.el.syncPercent.className = "sync-percentage font-neon text-green";
    }

    this.syncRate = calculated;
    this.el.syncPercent.textContent = `${calculated.toFixed(1)}%`;
  }

  // PILOT SYNCHRONIZATION CANVAS (Double Sinewaves with high-performance JS Canvas drawing)
  startCanvasAnimation() {
    const canvas = this.el.canvas;
    const ctx = this.canvasCtx;
    let phase = 0;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      const midY = height / 2;
      
      // Calculate dynamic wave components based on sync parameters
      const amplitude = Math.max(5, (this.syncRate / 100) * (height / 2.8));
      const freqMultiplier = (this.harmonic / 60) * 0.02;
      const noiseAmp = (this.noise / 100) * 12;

      // Draw vector backgrounds lines
      ctx.strokeStyle = "rgba(255, 85, 0, 0.05)";
      ctx.lineWidth = 1;
      for (let y = 10; y < height; y += 15) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // WAVE A (Neural Wavefront - Green or Red if critical)
      ctx.beginPath();
      ctx.lineWidth = 2;
      if (this.pilot === "shinji" && this.syncRate > 85) {
        ctx.strokeStyle = "#ff0033"; // Alert Red
        ctx.shadowColor = "rgba(255, 0, 51, 0.6)";
      } else {
        ctx.strokeStyle = "#00ff66"; // Neon Green
        ctx.shadowColor = "rgba(0, 255, 102, 0.6)";
      }
      ctx.shadowBlur = 8;

      for (let x = 0; x < width; x++) {
        // Core sine wave + neural harmonic + random impulse noise noise
        const angle = x * freqMultiplier + phase;
        let noiseOffset = (Math.random() - 0.5) * noiseAmp;
        
        // Distort slightly if LCL Temp is abnormal
        if (Math.abs(this.lclTemp - 36.5) > 2) {
          noiseOffset += Math.sin(x * 0.1) * 3;
        }

        const y = midY + Math.sin(angle) * amplitude + noiseOffset;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // WAVE B (Pilot Baseline Ego Wavefront - Orange)
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#ff5500"; // Orange
      ctx.shadowColor = "rgba(255, 85, 0, 0.4)";
      ctx.shadowBlur = 3;

      for (let x = 0; x < width; x++) {
        const angle = x * (freqMultiplier * 0.85) - phase * 0.7;
        const noiseOffset = (Math.random() - 0.5) * (noiseAmp * 0.4);
        const y = midY + Math.cos(angle) * (amplitude * 0.9) + noiseOffset;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.shadowBlur = 0; // Clear blur for performance

      phase += 0.05 + (this.syncRate / 100) * 0.05; // Speed matches sync percentage
      requestAnimationFrame(render);
    };

    render();
  }

  // MAGI COGNITIVE MULTI-DECISION ENGINE
  consultMagi() {
    const query = this.el.magiQueryInput.value.trim();
    if (!query) return;

    this.el.magiConsultBtn.disabled = true;
    this.el.magiQueryInput.disabled = true;
    this.el.magiVerdict.className = "text-yellow font-neon";
    this.el.magiVerdict.textContent = "COMPUTING MULTI-POLAR CONSENSUS...";

    this.logDiagnostic(`[MAGI-SEC]: CONSULTATION DIRECTIVE FILED: "${query}"`);

    // Reset MAGI blocks visual states
    const nodes = [
      { id: "melchior", el: this.el.magiMelchior, name: "MELCHIOR-1", status: "melchior-status" },
      { id: "balthasar", el: this.el.magiBalthasar, name: "BALTHASAR-2", status: "balthasar-status" },
      { id: "casper", el: this.el.magiCasper, name: "CASPER-3", status: "casper-status" }
    ];

    nodes.forEach(node => {
      node.el.className = "magi-computer-node";
      document.getElementById(node.status).textContent = "RESOLVING...";
      document.getElementById(node.status).className = "node-status text-yellow";
    });

    // Procedural sound pulses as MAGI processes
    let ticks = 0;
    const thinkInterval = setInterval(() => {
      synth.playMagiThink();
      ticks++;
      if (ticks >= 6) {
        clearInterval(thinkInterval);
        this.resolveMagiVoting(query, nodes);
      }
    }, 400);
  }

  resolveMagiVoting(query, nodes) {
    // Generate simulated voting outcomes based on prompt keyword matching
    const queryLower = query.toLowerCase();
    
    let votes = {}; // { melchior: true/false }

    if (this.overrideMagi) {
      // Hacker override: all nodes forced to AGREE
      votes = { melchior: true, balthasar: true, casper: true };
    } else if (queryLower.includes("self-destruct") || queryLower.includes("hancur") || queryLower.includes("ledak")) {
      // Self-destruct triggers high consensus
      votes = { melchior: true, balthasar: true, casper: true };
    } else if (queryLower.includes("rei") || queryLower.includes("selamatkan")) {
      // Rei / Saving pilots results in interesting splits
      votes = { 
        melchior: true,  // Logical (save assets)
        balthasar: true, // Motherly (protect life)
        casper: false    // Female identity (jealous/distrust or strategic doubt)
      };
    } else if (queryLower.includes("shinji") || queryLower.includes("luncurkan")) {
      votes = {
        melchior: true,
        balthasar: false, // Motherly (hesitates to deploy her son Shinji)
        casper: true
      };
    } else {
      // Fallback: pseudo-random but logical distribution
      votes = {
        melchior: Math.random() > 0.3,
        balthasar: Math.random() > 0.4,
        casper: Math.random() > 0.5
      };
    }

    // Populate visual responses one by one
    let index = 0;
    const showVote = () => {
      if (index < nodes.length) {
        const node = nodes[index];
        const agreed = votes[node.id];
        
        node.el.className = `magi-computer-node active-${agreed ? 'agree' : 'disagree'}`;
        const statusTextEl = document.getElementById(node.status);
        statusTextEl.textContent = agreed ? "AGREE" : "REJECT";
        statusTextEl.className = `node-status text-${agreed ? 'green' : 'red'}`;

        this.logDiagnostic(`[${node.name}]: PROPOSAL ${agreed ? 'APPROVED' : 'REJECTED'}.`);
        
        index++;
        setTimeout(showVote, 500);
      } else {
        // Complete voting evaluation
        const yesCount = Object.values(votes).filter(v => v === true).length;
        
        let verdictText = "";
        let colorClass = "";

        if (yesCount === 3) {
          verdictText = "UNANIMOUS CONSENSUS: APPROVED";
          colorClass = "text-green font-neon";
          synth.playMagiResult();
        } else if (yesCount === 2) {
          verdictText = "MAJORITY AGREEMENT: PASSED (2-1)";
          colorClass = "text-green font-neon";
          synth.playMagiResult();
        } else if (yesCount === 1) {
          verdictText = "MAJORITY OPPOSITION: REJECTED (1-2)";
          colorClass = "text-red font-neon";
        } else {
          verdictText = "UNANIMOUS REJECTION: ABORTED";
          colorClass = "text-red font-neon";
        }

        this.el.magiVerdict.textContent = verdictText;
        this.el.magiVerdict.className = `font-neon ${colorClass}`;
        
        this.el.magiConsultBtn.disabled = false;
        this.el.magiQueryInput.disabled = false;

        this.logDiagnostic(`[MAGI-SEC]: FINAL SYSTEM VERDICT: [${verdictText}]`);
      }
    };

    showVote();
  }

  // TACTICAL COMBAT SIMULATOR (Angel Ramiel Attack Loop)
  severUmbilicalCable() {
    if (!this.umbilicalCable) return;

    this.umbilicalCable = false;
    this.el.btnSeverCable.disabled = true;
    this.el.btnSeverCable.classList.add("disabled");
    this.el.btnSeverCable.textContent = "🔌 CABLE SEVERED";
    this.el.umbilicalCableLine.style.display = "none";
    this.el.btnChargePsr.disabled = false;

    this.logDiagnostic("CRITICAL ALERT: UMBILICAL CABLE SEVERED! SYSTEM SWAP TO BATTERY CELL.");

    // Trigger warning state
    this.triggerEmergency();

    // Start accelerated battery reserve countdown
    this.powerReserve = 300.00;
    this.powerInterval = setInterval(() => {
      // In NERV simulation, gameplay time ticks 5x faster than real seconds for high stakes tension!
      this.powerReserve -= 0.5; 
      if (this.powerReserve <= 0) {
        this.powerReserve = 0;
        clearInterval(this.powerInterval);
        this.triggerPowerFailure();
      }

      const minutes = Math.floor(this.powerReserve / 60);
      const seconds = Math.floor(this.powerReserve % 60);
      const ms = Math.floor((this.powerReserve % 1) * 100);

      const pad = (n) => String(n).padStart(2, '0');
      this.el.powerReserveTimer.textContent = `${minutes}:${pad(seconds)}.${pad(ms)}`;
      
      const pct = (this.powerReserve / 300) * 100;
      this.el.barPowerReserve.style.width = `${pct}%`;
      
      // Update power indicators colors
      if (pct < 20) {
        this.el.barPowerReserve.className = "progress-bar bg-red";
        this.el.powerReserveTimer.className = "stat-val text-red font-neon";
      } else if (pct < 50) {
        this.el.barPowerReserve.className = "progress-bar bg-red";
      }
    }, 100);
  }

  triggerPowerFailure() {
    this.logDiagnostic("FATAL: INTERNAL BATT LIFE EXHAUSTED. EVA-01 SILENT.");
    this.el.powerReserveTimer.textContent = "0:00.00 (POWER SILENT)";
    this.el.weaponStatusBulb.style.backgroundColor = "transparent";
    this.el.weaponStatusBulb.style.boxShadow = "none";
    
    // Disable all actions
    this.el.btnChargePsr.disabled = true;
    this.el.btnFirePsr.disabled = true;

    // Distort Pilot Sync Rate to 0%
    this.syncRate = 0;
    this.el.syncPercent.textContent = "0.0%";
    this.el.syncPercent.className = "sync-percentage font-neon text-red";
    this.el.syncStatusText.textContent = "SYNCHRONIZATION RATIO: ERROR - PILOT LOSS CONNECTION";
    this.el.syncStatusText.className = "sync-status text-red font-neon";

    // Overlay full screen alert noise filter
    document.getElementById("glitch-overlay").style.display = "block";
    setTimeout(() => {
      document.getElementById("glitch-overlay").style.display = "none";
    }, 1500);
  }

  chargePositronSniperRifle() {
    if (this.weaponState !== "idle" || this.powerReserve <= 0) return;

    this.weaponState = "charging";
    this.el.btnChargePsr.disabled = true;
    this.el.weaponStatusBulb.className = "status-indicator active-pulse red-pulse";
    this.logDiagnostic("PSR-RIFLE: INITIATING KLYSTRON HEATING & HIGH VOLTAGE ACCUMULATORS...");

    // Procedural charging synth sound
    const chargeDuration = 3.5; // 3.5 seconds
    this.chargeAudioSource = synth.playChargeUp(chargeDuration);

    let progress = 0;
    const chargeTick = setInterval(() => {
      if (this.powerReserve <= 0) {
        clearInterval(chargeTick);
        if (this.chargeAudioSource) {
          try { this.chargeAudioSource.osc.stop(); } catch(e){}
        }
        return;
      }

      progress += (100 / (chargeDuration * 20));
      if (progress >= 100) {
        progress = 100;
        clearInterval(chargeTick);
        this.weaponState = "charged";
        this.el.btnFirePsr.disabled = false;
        this.el.btnFirePsr.classList.remove("disabled");
        this.el.weaponStatusBulb.className = "status-indicator active-pulse";
        this.el.weaponStatusBulb.style.backgroundColor = "#ffcc00"; // Glowing yellow ready
        this.el.weaponStatusBulb.style.boxShadow = "0 0 10px var(--color-yellow-glow)";
        this.logDiagnostic("PSR-RIFLE: CHARGE OPTIMAL. HIGH VOLTAGE RESONATORS LOCKED.");
      }

      this.weaponCharge = progress;
      this.el.barPsrCharge.style.width = `${progress}%`;
      this.el.lblPsrCharge.textContent = `${Math.floor(progress)}%`;
    }, 50);
  }

  firePositronSniperRifle() {
    if (this.weaponState !== "charged" || this.powerReserve <= 0) return;

    this.weaponState = "cooling";
    this.el.btnFirePsr.disabled = true;
    this.el.btnFirePsr.classList.add("disabled");
    this.el.weaponStatusBulb.className = "status-indicator";
    this.el.weaponStatusBulb.style.backgroundColor = "transparent";
    this.el.weaponStatusBulb.style.boxShadow = "none";

    // Play massive mechanical burst audio
    synth.playDischarge();

    // Trigger visual screen shake and energy discharges
    const container = document.getElementById("system-container");
    container.classList.add("screen-shake-anim");
    document.getElementById("glitch-overlay").style.display = "block";

    setTimeout(() => {
      container.classList.remove("screen-shake-anim");
      document.getElementById("glitch-overlay").style.display = "none";
    }, 600);

    // Inflict damage to Angel Ramiel
    this.angelHealth -= 25.00;
    if (this.angelHealth < 0) this.angelHealth = 0;

    this.logDiagnostic(`PSR-RIFLE: KINETIC POSITRON BULLET DISCHARGED! RESONANCE YIELD DETECTED.`);

    // Animate Angel AT-Field collapse
    const angelRing = this.el.angelRing;
    angelRing.style.strokeWidth = "5px";
    angelRing.style.stroke = "#ffcc00";
    
    setTimeout(() => {
      angelRing.style.strokeWidth = "1.5px";
      angelRing.style.stroke = "#ff0033";
    }, 1000);

    // Update Angel stats
    this.el.barAngelHealth.style.width = `${this.angelHealth}%`;
    this.el.angelHealthLabel.textContent = this.angelHealth > 0 ? `ACTIVE (${Math.floor(this.angelHealth)}% AT-FIELD)` : "NEUTRALIZED";
    
    if (this.angelHealth <= 0) {
      this.resolveVictory();
    } else {
      // Return to idle state for next charge loop
      setTimeout(() => {
        this.weaponState = "idle";
        this.weaponCharge = 0;
        this.el.barPsrCharge.style.width = "0%";
        this.el.lblPsrCharge.textContent = "0%";
        this.el.btnChargePsr.disabled = false;
        this.logDiagnostic("PSR-RIFLE: THERMAL COOLDOWN COMPLETE. READY TO RECHARGE.");
      }, 2000);
    }
  }

  resolveVictory() {
    this.logDiagnostic("TACTICAL VICTORY: CORE OF 5TH ANGEL DESTROYED. ENEMY CODE: NEUTRALIZED.");
    
    // Stop alarms
    synth.stopEmergencySiren();
    this.alertActive = false;
    this.el.secBadge.className = "security-level flashing-green";
    this.el.secText.textContent = "CODE CLEAR";
    this.el.hudAlertBanner.textContent = "✨ ENGAGEMENT CONCLUDED: TACTICAL VICTORY ✨";
    this.el.hudAlertBanner.className = "hud-top-left text-green";

    // Fade out target graphic
    this.el.angelGroup.style.opacity = "0.25";
    this.el.radarDistance.textContent = "RANGE: N/A";
    
    clearInterval(this.powerInterval); // Halt battery drainage
    this.el.powerReserveTimer.textContent = "300.00 (STANDBY COMPLETE)";
    this.el.powerReserveTimer.className = "stat-val text-green";

    // Reconnect simulated power umbilical
    this.umbilicalCable = true;
    this.el.umbilicalCableLine.style.display = "block";
    this.el.btnSeverCable.textContent = "🔌 CABLE RESTORED";
    this.el.btnSeverCable.disabled = false;
    this.el.btnSeverCable.classList.remove("disabled");

    this.weaponState = "idle";
    this.weaponCharge = 0;
    this.el.barPsrCharge.style.width = "0%";
    this.el.lblPsrCharge.textContent = "0%";
  }

  // ALERTS & EMERGENCY WARPING MODES
  triggerEmergency() {
    if (this.alertActive) {
      // Toggle off emergency mode
      synth.stopEmergencySiren();
      this.alertActive = false;
      this.el.secBadge.className = "security-level flashing-green";
      this.el.secText.textContent = "CODE CLEAR";
      this.el.hudAlertBanner.textContent = "⚡ RADAR STATUS: SCANNING ⚡";
      this.el.hudAlertBanner.className = "hud-top-left text-orange";
      this.logDiagnostic("SECURITY OVERRIDE CODE CLEAR. EMERGENCY SIRENS SILENCED.");
    } else {
      // Trigger emergency siren wails
      this.alertActive = true;
      synth.startEmergencySiren();
      this.el.secBadge.className = "security-level flashing-red-border";
      this.el.secText.textContent = "EMERGENCY";
      this.el.hudAlertBanner.textContent = "🚨 CRITICAL WARPING: BATTLE READY REQUIRED 🚨";
      this.el.hudAlertBanner.className = "hud-top-left text-red bold";
      this.logDiagnostic("SECURITY EMERGENCY TRIGGERED! DISPATCHING BATTLE PROTOCOLS TO MAGI.");
    }
  }

  // CONFIDENTIAL DATABASE DOSSIER VIEWER
  loadDossierCategory(category, activeItemKey) {
    const data = DOSSIER_DATABASE[category];
    
    // Clear and build dossier navigations sub-buttons
    this.el.dossierItemNav.innerHTML = "";
    
    Object.keys(data).forEach(key => {
      const btn = document.createElement("button");
      btn.className = `dossier-sub-btn ${key === activeItemKey ? 'active' : ''}`;
      btn.textContent = data[key].name.split(" ")[0].toUpperCase();
      btn.addEventListener("click", () => {
        synth.playClick();
        document.querySelectorAll(".dossier-sub-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.renderDossierItem(category, key);
      });
      this.el.dossierItemNav.appendChild(btn);
    });

    this.renderDossierItem(category, activeItemKey);
  }

  renderDossierItem(category, itemKey) {
    const item = DOSSIER_DATABASE[category][itemKey];
    if (!item) return;

    this.el.dossierVisual.innerHTML = item.wireframe;
    this.el.dossierTitle.textContent = item.name;
    this.el.dossierDesignation.textContent = item.designation;
    this.el.dossierAssignment.textContent = item.assignment;
    
    // Adjust colors depending on category style
    const syncLabelText = category === "angels" ? "AT-FIELD:" : "SYNC RATING:";
    this.el.dossierSync.previousElementSibling.textContent = syncLabelText;
    this.el.dossierSync.textContent = item.sync;
    
    if (category === "angels") {
      this.el.dossierSync.className = "value text-red";
      this.el.dossierTitle.className = "text-red";
    } else if (category === "evas") {
      this.el.dossierSync.className = "value text-yellow";
      this.el.dossierTitle.className = "text-yellow";
    } else {
      this.el.dossierSync.className = "value text-green";
      this.el.dossierTitle.className = "text-orange";
    }

    this.el.dossierDescription.textContent = item.desc;
    this.logDiagnostic(`[DATABASE]: ACCESSING PROFILE INTEL: [${item.name.toUpperCase()}]`);
  }

  // CENTRAL COMMAND SHELL & TERMINAL SYSTEM
  executeTerminalCommand() {
    const rawInput = this.el.shellInput.value.trim();
    this.el.shellInput.value = "";
    if (!rawInput) return;

    const parts = rawInput.split(" ");
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();

    this.logDiagnostic(`NERV_SHELL_CMD> ${rawInput}`);

    switch (cmd) {
      case "help":
        this.logDiagnostic("--- NERV CORE TERMINAL HELP DIRECTIVES ---");
        this.logDiagnostic("deploy <eva-unit>   : Dispatch active Eva (eva-01, eva-00, eva-02)");
        this.logDiagnostic("magi override       : Force MAGI system to agree blindly to all consultation");
        this.logDiagnostic("self-destruct       : Trigger NERV self-destruction override protocol");
        this.logDiagnostic("lcl-purge           : Initiate simulated clean flush of neural conduits");
        this.logDiagnostic("angel-scan          : Display specifications of Designated Angel Targets");
        this.logDiagnostic("play-siren          : Force toggling tactical emergency wails");
        this.logDiagnostic("clear               : Wipe console diagnostic log viewport clean");
        break;

      case "deploy":
        if (arg === "eva-01" || arg === "unit-01" || arg === "eva-1") {
          this.switchPilot("shinji");
          this.el.pilotTabs.forEach(t => t.classList.remove("active"));
          document.querySelector('[data-pilot="shinji"]').classList.add("active");
        } else if (arg === "eva-00" || arg === "unit-00" || arg === "eva-0") {
          this.switchPilot("rei");
          this.el.pilotTabs.forEach(t => t.classList.remove("active"));
          document.querySelector('[data-pilot="rei"]').classList.add("active");
        } else if (arg === "eva-02" || arg === "unit-02" || arg === "eva-2") {
          this.switchPilot("asuka");
          this.el.pilotTabs.forEach(t => t.classList.remove("active"));
          document.querySelector('[data-pilot="asuka"]').classList.add("active");
        } else {
          this.logDiagnostic("ERROR: DEPLOY DIRECTIVE REQUIRES VALID PILOT: [eva-01, eva-00, eva-02]");
        }
        break;

      case "magi":
        if (arg === "override") {
          this.overrideMagi = true;
          this.logDiagnostic("SECURITY WARNING: MAGI SYNAPTIC COGNITIVE SYSTEM OVERRIDDEN. SYSTEM CONSENSUS PRE-LOCKED.");
        } else {
          this.logDiagnostic("SYNTAX ERROR: USE COMMAND 'magi override'");
        }
        break;

      case "self-destruct":
        this.triggerSelfDestruct();
        break;

      case "lcl-purge":
        this.logDiagnostic("WARNING: PREPARING NEURAL LCL DILUTION PURGE IN CONDUITS...");
        setTimeout(() => this.logDiagnostic("[STAGE-1]: RETRACTING CONNECTOR PLUGS. DE-ENERGIZING A10 NERVES."), 500);
        setTimeout(() => this.logDiagnostic("[STAGE-2]: PURGING DILUTED LIQUIDS. RESUMING COMPRESSORS."), 1000);
        setTimeout(() => {
          this.logDiagnostic("[STAGE-3]: LCL DISCHARGE NOMINAL. FRESH OXYGEN PRESSURE INJECTED.");
          synth.playMagiResult();
        }, 1500);
        break;

      case "angel-scan":
        this.logDiagnostic("--- SCANNING TARGET: ENEMY CLASSIFIED RAMIEL ---");
        this.logDiagnostic("MASSIVE BLUE POLYHEDRAL OBSERVED OVER DEEP SEGMENT TOKYO-3");
        this.logDiagnostic(`CURRENT LIFE CORE: ${this.angelHealth}% AT-FIELD FREQUENCY IN HARMONY: 7.24 THz`);
        break;

      case "play-siren":
        this.triggerEmergency();
        break;

      case "clear":
        this.el.diagnosticLogs.innerHTML = "";
        this.logDiagnostic("CONSOLE DIAGNOSTICS LOG RESET.");
        break;

      default:
        this.logDiagnostic(`SHELL ERROR: COMMAND "${cmd}" NOT RECOGNIZED. TYPE 'help' FOR ACCESS CODE DIRECTIVES.`);
    }
  }

  // SELF-DESTRUCT ENGINE SEQUENCE (Highly authentic countdown screens and bypass codes)
  triggerSelfDestruct() {
    this.destructActive = true;
    this.el.lockdownModal.classList.remove("hidden");
    
    // Silence ambient hum, force siren alarm
    synth.stopAmbientHum();
    synth.stopEmergencySiren();
    synth.startEmergencySiren();

    this.destructTime = 10.00;
    this.el.destructCountdown.textContent = "10.00";
    this.el.destructCountdown.className = "self-destruct-timer text-red";

    this.logDiagnostic("CRITICAL PROTOCOL TRIGGER: COMPLETE NERV TERMINATION TRIGGER FILED.");

    this.destructInterval = setInterval(() => {
      this.destructTime -= 0.04;
      if (this.destructTime <= 0) {
        this.destructTime = 0;
        clearInterval(this.destructInterval);
        this.executeTotalDetonation();
      }

      this.el.destructCountdown.textContent = this.destructTime.toFixed(2);

      // Make siren pitch wobble and timer flash fast when under 3 seconds
      if (this.destructTime < 4) {
        this.el.destructCountdown.classList.add("flashing-red-border");
      }
    }, 40);
  }

  abortLockdown() {
    const code = this.el.inputLockdownCode.value.trim().toLowerCase();
    this.el.inputLockdownCode.value = "";

    if (code === "override-cancel" || code === "cancel" || code === "abort") {
      clearInterval(this.destructInterval);
      this.destructActive = false;
      this.el.lockdownModal.classList.add("hidden");
      this.el.destructCountdown.classList.remove("flashing-red-border");
      
      synth.stopEmergencySiren();
      synth.startAmbientHum();
      this.alertActive = false;

      this.el.secBadge.className = "security-level flashing-green";
      this.el.secText.textContent = "CODE CLEAR";
      this.logDiagnostic("SECURITY THREAT MITIGATED. DETONATION SEQUENCE OVERRIDDEN BY AUTHORITY.");
      synth.playMagiResult();
    } else {
      this.logDiagnostic("ERROR: ATTEMPTED SYSTEM ABORT REJECTED. ACCESS KEY CODE DENIED.");
      synth.playDischarge(); // Play buzz sound
    }
  }

  executeTotalDetonation() {
    this.el.destructCountdown.textContent = "0.00";
    this.el.destructCountdown.className = "self-destruct-timer text-white font-neon";
    
    synth.stopEmergencySiren();
    synth.playDischarge();

    this.logDiagnostic("DETONATION COMPLETED. CENTRAL DOGMA VAPORIZED.");

    // Fill screen with white flash to represent nuclear annihilation
    document.body.innerHTML = `
      <div style="background-color: #fff; width: 100vw; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Share Tech Mono', monospace; color: #ff0033; overflow: hidden; animation: red-fade 4s forwards;">
        <h1 style="font-size: 64px; text-shadow: 0 0 10px rgba(255, 0, 51, 0.4); margin-bottom: 20px;">[ SYSTEM TERMINATED ]</h1>
        <p style="font-size: 18px; color: #000; letter-spacing: 1.5px;">GOD'S IN HIS HEAVEN. ALL'S RIGHT WITH THE WORLD.</p>
        <button onclick="window.location.reload()" style="margin-top: 50px; background: transparent; border: 1.5px solid #ff0033; color: #ff0033; padding: 12px 24px; font-family: monospace; font-size: 14px; font-weight: bold; cursor: pointer;">RE-BOOTSTRAP NERV COGNITIVE CORE</button>
      </div>
      <style>
        @keyframes red-fade {
          0% { background-color: #ffffff; }
          10% { background-color: #ffffff; }
          100% { background-color: #070505; color: #ff0033; }
        }
      </style>
    `;
  }
}

// BOOTING ENGINE
window.addEventListener("DOMContentLoaded", () => {
  const engine = new NervEngine();
  engine.init();
});
