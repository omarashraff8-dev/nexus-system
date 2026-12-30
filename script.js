/* =========================================================
   OMAR KASHK HACKER 🐜 — prank logic
   Everything below is a SIMULATION. No network calls,
   no device APIs, no data collection. Just theatre. 😂
   ========================================================= */

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* ---------------- SOUND (optional, generated in-browser) ---------------- */
const Sound = {
  ctx: null,
  enabled: true,

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },

  tone(freq, dur, type = "square", vol = 0.02, delay = 0) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    } catch (_) { /* audio is optional — never break the prank */ }
  },

  tick() {
    // Louder mechanical-keyboard style click: bright snap + low thock
    this.tone(900 + Math.random() * 500, 0.012, "square", 0.03);
    this.tone(210 + Math.random() * 80, 0.03, "triangle", 0.07);
  },
  connect() { this.tone(320, 0.07, "sawtooth", 0.016); this.tone(480, 0.07, "sawtooth", 0.014, 0.08); },
  scan() { this.tone(880, 0.03, "square", 0.012); this.tone(1220, 0.03, "square", 0.01, 0.07); },
  granted() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.13, "triangle", 0.028, i * 0.085)); },
  glitch() { this.tone(110, 0.18, "sawtooth", 0.018); }
};

// Browsers require a gesture before audio can play — resume on first interaction.
document.addEventListener("pointerdown", () => Sound.ensure(), { once: true });
document.addEventListener("keydown", () => Sound.ensure(), { once: true });

/* ---------------- MATRIX RAIN (decorative canvas) ---------------- */
(function matrixRain() {
  const canvas = $("matrix");
  const ctx = canvas.getContext("2d");
  const fontSize = 16;
  const glyphs = "01アイウエオカキクケコサシスセソタチツテトOMAR KASHK<>/\\[]#$%&*🐜";
  let cols = 0;
  let drops = [];
  let last = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / fontSize);
    drops = Array.from({ length: cols }, () => Math.random() * -60);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 55) return; // ~18 fps, gentle on the CPU
    last = now;

    ctx.fillStyle = "rgba(0, 4, 1, 0.09)";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < cols; i++) {
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      const y = drops[i] * fontSize;
      ctx.fillStyle = Math.random() > 0.985 ? "rgba(210,255,225,0.9)" : "rgba(0,255,102,0.5)";
      ctx.fillText(ch, i * fontSize, y);
      if (y > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(frame);
})();

/* ---------------- BOOT / LOADING SCREEN ---------------- */
const bootLines = [
  "[ OK ] Mounting /dev/imagination ...",
  "[ OK ] Loading neon-green drivers ...",
  "[ OK ] Injecting cinematic pixels ...",
  "[ OK ] Summoning Omar's ant 🐜 ...",
  "[ OK ] Bypassing common sense ...",
  "[ OK ] Establishing 100% fake uplink ..."
];

let bootDone = false;

async function runBoot() {
  const log = $("bootLog");
  const fill = $("bootFill");
  for (let i = 0; i < bootLines.length; i++) {
    if (bootDone) return;
    await sleep(240 + Math.random() * 170);
    const row = document.createElement("div");
    row.textContent = bootLines[i];
    log.appendChild(row);
    fill.style.width = Math.round(((i + 1) / bootLines.length) * 100) + "%";
    Sound.tick();
  }
  await sleep(420);
  finishBoot();
}

function finishBoot() {
  if (bootDone) return;
  bootDone = true;
  $("boot").classList.add("done");
  $("app").classList.remove("hidden");
  setTimeout(runSequence, 750);
}

setTimeout(finishBoot, 7000); // safety net: never trap anyone on the loader
runBoot();

/* ---------------- TERMINAL PRANK SEQUENCE ---------------- */
const sequence = [
  { text: "Connecting to target...", cls: "info", speed: 20, sound: "connect", pause: 260 },
  { text: "Handshake complete. Target: FRIEND-PC-01", cls: "info", speed: 12, pause: 220 },
  { text: "Scanning system...", cls: "info", speed: 20, sound: "scan", pause: 300 },
  { text: "Enumerating ports 22, 80, 443, 1337 ... all OPEN", cls: "info", speed: 11, pause: 220 },
  { text: "Bypassing firewall (entirely fictional) ...", cls: "info", speed: 14, pause: 240 },
  { text: "Access granted!", cls: "ok", speed: 34, sound: "granted", pause: 400 },
  { text: "Privileges escalated to: OMAR 🐜", cls: "ok", speed: 16, pause: 260 },
  { text: "Your device is now under Omar Kashk's supervision 😂", cls: "joke", speed: 17, pause: 420 },
  { text: "Just kidding — your device is 100% safe. 🤣", cls: "joke", speed: 14, pause: 200 }
];

let seqToken = 0;
const terminal = $("terminal");
const hacked = $("hacked");

async function typeLine(text, cls, speed, token) {
  const line = document.createElement("div");
  line.className = "line " + cls;

  const prompt = document.createElement("span");
  prompt.className = "prompt";
  prompt.textContent = ">";
  const body = document.createElement("span");
  const caret = document.createElement("span");
  caret.className = "caret";

  line.append(prompt, body, caret);
  terminal.appendChild(line);

  for (let i = 0; i < text.length; i++) {
    if (token !== seqToken) return false;
    body.textContent += text[i];
    if (i % 2 === 0) Sound.tick();
    terminal.scrollTop = terminal.scrollHeight;
    await sleep(speed + Math.random() * 14);
  }
  caret.remove();
  return true;
}

async function runSequence() {
  const token = ++seqToken;
  terminal.innerHTML = "";
  hacked.classList.add("hidden");
  await sleep(320);

  for (const item of sequence) {
    if (token !== seqToken) return;
    if (item.sound && typeof Sound[item.sound] === "function") Sound[item.sound]();
    const finished = await typeLine(item.text, item.cls, item.speed, token);
    if (!finished) return;
    await sleep(item.pause || 220);
  }

  if (token !== seqToken) return;
  await sleep(420);
  hacked.classList.remove("hidden");
  Sound.glitch();
}

$("replayBtn").addEventListener("click", runSequence);
$("replayHacked").addEventListener("click", runSequence);
$("closeHacked").addEventListener("click", () => hacked.classList.add("hidden"));

/* ---------------- SOUND TOGGLE ---------------- */
$("soundBtn").addEventListener("click", () => {
  Sound.enabled = !Sound.enabled;
  $("soundBtn").textContent = Sound.enabled ? "🔊 SOUND: ON" : "🔇 SOUND: OFF";
  if (Sound.enabled) Sound.tick();
});

/* ---------------- CUSTOM IMAGE (local only) ---------------- */
const STORAGE_KEY = "onh_custom_background";
const bgLayer = $("bgLayer");

function applyBackground(src) {
  if (src) {
    bgLayer.style.backgroundImage = 'url("' + src + '")';
    bgLayer.classList.add("custom");
  } else {
    bgLayer.style.backgroundImage = "";
    bgLayer.classList.remove("custom");
  }
}

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) applyBackground(saved);
} catch (_) { /* private mode? no problem */ }

// Backward compatibility with the older link format: ?img=<url>&code=<text>
const params = new URLSearchParams(location.search);
const imgParam = (params.get("img") || "").trim();
if (/^(https?:\/\/|data:image\/)/i.test(imgParam)) applyBackground(imgParam);

const codeParam = (params.get("code") || "").trim().slice(0, 30);
if (codeParam) {
  sequence.splice(1, 0, { text: "Access token: " + codeParam, cls: "info", speed: 13, pause: 200 });
}

$("uploadBtn").addEventListener("click", () => $("imageInput").click());

$("imageInput").addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("Please choose an image file (PNG, JPG, WEBP ...).");
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    alert("Image is too large — please pick one under 8 MB.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const src = String(reader.result);
    try { localStorage.setItem(STORAGE_KEY, src); } catch (_) {}
    applyBackground(src);
    Sound.granted();
  };
  reader.onerror = () => alert("Could not read that image. Try another one.");
  reader.readAsDataURL(file);
  event.target.value = "";
});

$("resetBgBtn").addEventListener("click", () => {
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  applyBackground(null);
});
