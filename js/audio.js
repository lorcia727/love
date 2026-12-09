/* ==========================================================================
   Web Audio Engine: Continuous Soft Rain + Legal Synthesized Music Box Radio
   ========================================================================== */
window.GreenAudio = (function () {
  let ctx = null;
  let rainNode = null, rainGain = null, rainOn = false;
  let musicTimer = null, musicOn = false, currentTrackIdx = 0;
  let musicVol = 0.42, rainVol = 0.48;

  const TRACKS = [
    { id: 't1', title: '雨落海景窗', artist: '深夜留声机 · 01', notes: [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 659.25], tempo: 640 },
    { id: 't2', title: '青苹果的午后', artist: '深夜留声机 · 02', notes: [440, 523.25, 659.25, 880, 783.99, 659.25, 523.25, 587.33], tempo: 560 },
    { id: 't3', title: '绿野回廊慢舞', artist: '深夜留声机 · 03', notes: [392, 493.88, 587.33, 739.99, 659.25, 587.33, 493.88, 440], tempo: 720 },
    { id: 't4', title: '珍珠镜与星光', artist: '深夜留声机 · 04', notes: [587.33, 698.46, 880, 1046.5, 880, 698.46, 659.25, 587.33], tempo: 600 }
  ];

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  function startRain() {
    ensureCtx();
    if (rainNode) return;
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 920;
    filter.Q.value = 0.65;

    rainGain = ctx.createGain();
    rainGain.gain.value = rainVol * 0.25;

    src.connect(filter).connect(rainGain).connect(ctx.destination);
    src.start();
    rainNode = src;
    rainOn = true;
  }

  function stopRain() {
    if (rainNode) {
      try { rainNode.stop(); } catch {}
      rainNode.disconnect();
      rainNode = null;
    }
    rainOn = false;
  }

  function playNote(freq) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(musicVol * 0.14, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  function startMusic(idx) {
    ensureCtx();
    stopMusic();
    if (typeof idx === 'number') currentTrackIdx = idx;
    const tr = TRACKS[currentTrackIdx];
    let step = 0;
    musicOn = true;
    playNote(tr.notes[0]);
    step = 1;
    musicTimer = setInterval(() => {
      playNote(tr.notes[step % tr.notes.length]);
      step++;
    }, tr.tempo);
  }

  function stopMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    musicOn = false;
  }

  return {
    TRACKS,
    toggleRain() { rainOn ? stopRain() : startRain(); return rainOn; },
    isRainOn() { return rainOn; },
    setRainVol(v) { rainVol = v; if (rainGain) rainGain.gain.value = rainVol * 0.25; },
    toggleMusic(idx) {
      if (musicOn && (idx === undefined || idx === currentTrackIdx)) { stopMusic(); return false; }
      startMusic(idx !== undefined ? idx : currentTrackIdx);
      return true;
    },
    isMusicOn() { return musicOn; },
    getTrackIdx() { return currentTrackIdx; },
    setMusicVol(v) { musicVol = v; }
  };
})();
