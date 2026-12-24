document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ------------------------------------------------------------------
   Generative score
   A warm, intimate instrumental in the mood of 抱緊眼前人:
   slow C-major ballad phrases, soft piano-like notes, warm pads,
   gentle echo and harbour air. No commercial recording is embedded.
------------------------------------------------------------------- */

function createAudioEngine() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const BAR = 10;
  const MASTER_LEVEL = 0.84;

  const master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const wet = ctx.createGain();
  wet.gain.value = 0.36;
  wet.connect(master);

  const convolver = ctx.createConvolver();
  convolver.buffer = makeImpulse(ctx, 4.4, 2.6);
  convolver.connect(wet);

  const bus = ctx.createGain();
  bus.gain.value = 1;
  bus.connect(master);
  bus.connect(convolver);

  // Soft echo for the piano-like melody; suggests memory drifting.
  const delay = ctx.createDelay(1.2);
  delay.delayTime.value = 0.38;
  const delayFeedback = ctx.createGain();
  delayFeedback.gain.value = 0.22;
  const delaySend = ctx.createGain();
  delaySend.gain.value = 0.26;
  const delayWet = ctx.createGain();
  delayWet.gain.value = 0.17;
  delaySend.connect(delay);
  delay.connect(delayFeedback);
  delayFeedback.connect(delay);
  delay.connect(delayWet);
  delayWet.connect(master);

  // Harbour air: filtered brown noise with a slow swell.
  const air = ctx.createBufferSource();
  air.buffer = makeNoise(ctx, 5);
  air.loop = true;
  const airFilter = ctx.createBiquadFilter();
  airFilter.type = "lowpass";
  airFilter.frequency.value = 400;
  airFilter.Q.value = 0.4;
  const airGain = ctx.createGain();
  airGain.gain.value = 0.024;
  air.connect(airFilter);
  airFilter.connect(airGain);
  airGain.connect(master);
  air.start();

  const swell = ctx.createOscillator();
  swell.frequency.value = 0.065;
  const swellDepth = ctx.createGain();
  swellDepth.gain.value = 0.01;
  swell.connect(swellDepth);
  swellDepth.connect(airGain.gain);
  swell.start();

  const midi = (note) => 440 * Math.pow(2, (note - 69) / 12);

  const chords = [
    [48, 52, 55, 59], // Cmaj7
    [45, 52, 57, 60], // Am7
    [41, 48, 57, 60], // Fmaj7
    [43, 50, 55, 59], // G6
  ];

  // Slow, warm phrases over 10-second bars. Notes are held and left to ring.
  const phrases = [
    [
      [0, 67, 0.82],
      [1.7, 72, 0.74],
      [3.5, 76, 0.72],
      [5.5, 74, 0.64],
      [7.3, 72, 0.7],
    ],
    [
      [0, 69, 0.76],
      [1.8, 72, 0.76],
      [3.6, 76, 0.7],
      [5.5, 74, 0.64],
      [7.3, 69, 0.68],
    ],
    [
      [0, 69, 0.74],
      [1.7, 72, 0.7],
      [3.4, 74, 0.74],
      [5.3, 72, 0.64],
      [7.1, 67, 0.62],
    ],
    [
      [0, 67, 0.7],
      [1.7, 71, 0.72],
      [3.5, 74, 0.74],
      [5.4, 72, 0.62],
      [7.2, 67, 0.6],
    ],
  ];

  let started = false;
  let muted = false;
  let barIndex = 0;
  let nextBarTime = 0;
  let timer = null;

  function schedulePad(time, chord) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 920;
    filter.Q.value = 0.35;
    filter.connect(bus);

    const layers = [
      [0.5, "sine", 0.014],
      [1, "triangle", 0.028],
      [2, "sine", 0.006],
    ];

    chord.forEach((note, index) => {
      const frequency = midi(note);

      layers.forEach(([octave, type, peak]) => {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.value = frequency * octave * (1 + (index - 1.5) * 0.0007);

        const gain = ctx.createGain();
        const attack = octave === 0.5 ? 3.4 : 3.0;

        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(peak, time + attack);
        gain.gain.setValueAtTime(peak, time + BAR - 3.2);
        gain.gain.linearRampToValueAtTime(0.0001, time + BAR + 0.35);

        osc.connect(gain);
        gain.connect(filter);
        osc.start(time);
        osc.stop(time + BAR + 0.6);
      });
    });
  }

  function playNote(time, note, velocity) {
    const frequency = midi(note);
    const partials = [
      [1, 1, 4.6],
      [2, 0.15, 3.1],
      [3, 0.05, 2.1],
      [4, 0.02, 1.4],
    ];

    partials.forEach(([multiple, amp, duration], index) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = frequency * multiple;

      const gain = ctx.createGain();
      const start = time + index * 0.004;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.09 * amp * velocity, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(bus);
      gain.connect(delaySend);
      osc.start(start);
      osc.stop(start + duration + 0.1);
    });
  }

  function scheduleBell(time) {
    const frequency = midi(62);
    const partials = [
      [1, 0.016, 5.0],
      [2.4, 0.006, 3.2],
      [3.7, 0.003, 2.1],
      [5.2, 0.0015, 1.3],
    ];

    partials.forEach(([multiple, amp, duration]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = frequency * multiple;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(amp, time + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(bus);
      osc.start(time);
      osc.stop(time + duration + 0.1);
    });
  }

  function scheduleBar(time, index) {
    schedulePad(time, chords[index % chords.length]);

    const phrase = phrases[index % phrases.length];
    phrase.forEach(([beat, note, velocity]) => {
      const human = (Math.random() - 0.5) * 0.05;
      playNote(time + beat + human, note, velocity);
    });

    if (index % 4 === 2) {
      scheduleBell(time + 0.24);
    }
  }

  function tick() {
    if (!started) return;
    if (nextBarTime < ctx.currentTime + 0.75) {
      scheduleBar(nextBarTime, barIndex);
      barIndex += 1;
      nextBarTime += BAR;
    }
  }

  function start() {
    if (started) return;
    started = true;
    muted = false;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(MASTER_LEVEL, now + 3.5);

    nextBarTime = now + 0.5;
    scheduleBar(nextBarTime, barIndex);
    barIndex += 1;
    nextBarTime += BAR;

    timer = window.setInterval(tick, 250);
  }

  function setMuted(nextMuted) {
    muted = nextMuted;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(muted ? 0.0001 : MASTER_LEVEL, now, 0.12);

    if (!muted && ctx.state === "suspended" && !document.hidden) {
      ctx.resume().catch(() => {});
    }
  }

  function toggleMute() {
    setMuted(!muted);
  }

  function resume() {
    if (!started) {
      start();
      return;
    }
    if (!muted && ctx.state === "suspended" && !document.hidden) {
      ctx.resume().catch(() => {});
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (!started) return;
    if (document.hidden) {
      ctx.suspend().catch(() => {});
    } else if (!muted) {
      ctx.resume().catch(() => {});
    }
  });

  window.addEventListener("pagehide", () => {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  });

  return {
    get started() {
      return started;
    },
    get muted() {
      return muted;
    },
    start,
    resume,
    setMuted,
    toggleMute,
  };
}

function makeImpulse(ctx, seconds, decay) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);

  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const progress = i / length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - progress, decay);
    }
  }

  return impulse;
}

function makeNoise(ctx, seconds) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(1, length, rate);
  const data = buffer.getChannelData(0);
  let last = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.4;
  }

  return buffer;
}

/* ------------------------------------------------------------------
   Book controls
------------------------------------------------------------------- */

const pages = Array.from(document.querySelectorAll(".page"));
const cover = document.getElementById("cover");
const boardButton = document.getElementById("board-btn");
const soundButton = document.getElementById("sound-toggle");
const soundLabel = document.getElementById("sound-label");
const progressFerry = document.getElementById("progress-ferry");
const progressLabel = document.getElementById("progress-label");
const creditsDialog = document.getElementById("credits");
const creditsOpen = document.getElementById("credits-open");
const creditsClose = document.getElementById("credits-close");
const photoPages = pages.filter((page) => /^\d+$/.test(page.dataset.page || ""));
const pageTotal = String(photoPages.length).padStart(2, "0");

let engine = null;
let activeSection = cover;
let scrollTicking = false;
let soundOn = true;

function getEngine() {
  if (!engine) {
    engine = createAudioEngine();
  }
  return engine;
}

function updateSoundButton() {
  const started = Boolean(engine && engine.started);

  soundLabel.textContent = soundOn ? "sound on" : "sound off";
  soundButton.classList.toggle("is-playing", soundOn);
  soundButton.setAttribute("aria-pressed", String(soundOn));
  soundButton.setAttribute("aria-label", soundOn ? "turn sound off" : "turn sound on");
  document.body.classList.toggle("sound-started", started);
}

function startSound() {
  if (!soundOn) return;

  const audio = getEngine();
  if (!audio) return;

  if (!audio.started) {
    audio.start();
  } else {
    if (audio.muted) audio.setMuted(false);
    audio.resume();
  }

  updateSoundButton();
}

function handleSoundToggle() {
  soundOn = !soundOn;

  if (soundOn) {
    startSound();
  } else if (engine && engine.started && !engine.muted) {
    engine.setMuted(true);
  }

  updateSoundButton();
}

function unlockSound() {
  window.removeEventListener("pointerdown", unlockSound);
  window.removeEventListener("touchstart", unlockSound);
  window.removeEventListener("keydown", unlockSound);
  window.removeEventListener("wheel", unlockSound);

  if (soundOn) {
    startSound();
  }
}

window.addEventListener("pointerdown", unlockSound, { passive: true });
window.addEventListener("touchstart", unlockSound, { passive: true });
window.addEventListener("keydown", unlockSound, { passive: true });
window.addEventListener("wheel", unlockSound, { passive: true });

function scrollToPage(target) {
  if (!target) return;
  const behavior = reduceMotion.matches ? "auto" : "smooth";
  target.scrollIntoView({ behavior, block: "start" });
}

function getActiveSection() {
  const midpoint = window.innerHeight * 0.45;
  let current = pages[0];

  for (const page of pages) {
    const rect = page.getBoundingClientRect();
    if (rect.top <= midpoint && rect.bottom > midpoint) {
      current = page;
      break;
    }
  }

  return current;
}

function updateScrollState() {
  const active = getActiveSection();
  activeSection = active;

  for (const page of pages) {
    page.classList.toggle("in-view", page === active);
  }

  const root = document.documentElement;
  const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  progressFerry.style.left = `${(progress * 100).toFixed(2)}%`;

  const pageNumber = active.dataset.page || "";
  if (/^\d+$/.test(pageNumber)) {
    progressLabel.textContent = `${pageNumber} / ${pageTotal}`;
  } else {
    progressLabel.textContent = "";
  }

  const entered = window.scrollY > cover.offsetHeight * 0.22;
  document.body.classList.toggle("entered", entered);
  document.body.classList.toggle("at-end", active.id === "closing");
}

function requestScrollUpdate() {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    scrollTicking = false;
    updateScrollState();
  });
}

function goToAdjacentPage(direction) {
  const index = pages.indexOf(activeSection);
  const next = pages[index + direction];
  if (next) scrollToPage(next);
}

boardButton.addEventListener("click", () => {
  startSound();
  document.body.classList.add("entered");
  scrollToPage(document.getElementById("prologue"));
});

soundButton.addEventListener("click", handleSoundToggle);

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate, { passive: true });

window.addEventListener("keydown", (event) => {
  if (creditsDialog.open) return;
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target instanceof HTMLElement && /input|textarea|select/i.test(event.target.tagName)) return;

  if (event.key === "ArrowRight") {
    event.preventDefault();
    goToAdjacentPage(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToAdjacentPage(-1);
  }
});

function openCredits(event) {
  if (event) event.preventDefault();
  if (typeof creditsDialog.showModal === "function") {
    creditsDialog.showModal();
  } else {
    creditsDialog.setAttribute("open", "");
  }
}

function closeCredits() {
  if (typeof creditsDialog.close === "function") {
    creditsDialog.close();
  } else {
    creditsDialog.removeAttribute("open");
  }
}

creditsOpen.addEventListener("click", openCredits);
creditsClose.addEventListener("click", closeCredits);

creditsDialog.addEventListener("click", (event) => {
  if (event.target === creditsDialog) closeCredits();
});

updateSoundButton();
updateScrollState();
