/* ==========================================================================
   Native WebGL1 GPU Rain + Mouse-Swirling Radial-Glow Mist Particles
   Zero external CDN dependency | DPR=1 | Auto-pauses when tab hidden
   ========================================================================== */
window.GreenWebGLRain = (function () {
  let canvas, gl, rafId = 0, running = false;
  let rainProg, partProg;
  let rainBuf, partBuf;
  let width = 1280, height = 720;
  let mouseX = 0, mouseY = 0, smoothX = 0, smoothY = 0;
  let isNight = false;

  const RAIN_COUNT = 340;
  const PART_COUNT = 110;

  // Rain vertex data: 2 vertices per streak -> (x, y, speed, len, alpha)
  const rainData = new Float32Array(RAIN_COUNT * 2 * 5);
  // Particle data: (x, y, vx, vy, phase, size, alpha)
  const parts = [];
  const partVerts = new Float32Array(PART_COUNT * 4); // x, y, size, alpha

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  function createProgram(vsSrc, fsSrc) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    return prog;
  }

  function initData() {
    for (let i = 0; i < RAIN_COUNT; i++) {
      const x = Math.random() * 2.2 - 1.1;
      const y = Math.random() * 2.4 - 1.2;
      const speed = 0.016 + Math.random() * 0.022;
      const len = 0.055 + Math.random() * 0.085;
      const alpha = 0.28 + Math.random() * 0.42;
      const idx = i * 10;
      rainData[idx]     = x;
      rainData[idx + 1] = y;
      rainData[idx + 2] = speed;
      rainData[idx + 3] = len;
      rainData[idx + 4] = alpha * 0.25; // tail softer
      rainData[idx + 5] = x - len * 0.18;
      rainData[idx + 6] = y - len;
      rainData[idx + 7] = speed;
      rainData[idx + 8] = len;
      rainData[idx + 9] = alpha;        // tip brighter
    }

    parts.length = 0;
    for (let i = 0; i < PART_COUNT; i++) {
      parts.push({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        vx: (Math.random() - 0.5) * 0.0014,
        vy: 0.0005 + Math.random() * 0.0015,
        phase: Math.random() * Math.PI * 2,
        size: 10 + Math.random() * 20,
        alpha: 0.25 + Math.random() * 0.45
      });
    }
  }

  function initGL() {
    gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance', depth: false });
    if (!gl) return false;

    const rainVS = `
      attribute vec2 aPos;
      attribute float aAlpha;
      varying float vAlpha;
      void main() {
        vAlpha = aAlpha;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;
    const rainFS = `
      precision mediump float;
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(uColor, vAlpha);
      }
    `;
    rainProg = createProgram(rainVS, rainFS);

    const partVS = `
      attribute vec2 aPos;
      attribute float aSize;
      attribute float aAlpha;
      varying float vAlpha;
      void main() {
        vAlpha = aAlpha;
        gl_PointSize = aSize;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;
    const partFS = `
      precision mediump float;
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float glow = pow(1.0 - d, 2.2);
        gl_FragColor = vec4(uColor, glow * vAlpha);
      }
    `;
    partProg = createProgram(partVS, partFS);

    rainBuf = gl.createBuffer();
    partBuf = gl.createBuffer();
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    // Cap DPR at 1 for locked 60fps & 4x lower GPU fill rate
    canvas.width = width;
    canvas.height = height;
    if (gl) gl.viewport(0, 0, width, height);
  }

  function step(t) {
    if (!running) return;
    rafId = requestAnimationFrame(step);
    const time = t * 0.001;

    // Smooth mouse target in NDC (-1..1)
    smoothX += (mouseX - smoothX) * 0.08;
    smoothY += (mouseY - smoothY) * 0.08;

    // Update rain streaks
    for (let i = 0; i < RAIN_COUNT; i++) {
      const idx = i * 10;
      const spd = rainData[idx + 2];
      const len = rainData[idx + 3];
      let x = rainData[idx] - spd * 0.20;
      let y = rainData[idx + 1] - spd * 1.15;
      if (y < -1.15) {
        y = 1.15 + Math.random() * 0.3;
        x = Math.random() * 2.4 - 1.1;
      }
      rainData[idx]     = x;
      rainData[idx + 1] = y;
      rainData[idx + 5] = x - len * 0.18;
      rainData[idx + 6] = y - len;
    }

    // Update mouse-reactive swirling particles
    for (let i = 0; i < PART_COUNT; i++) {
      const p = parts[i];
      const dx = smoothX - p.x;
      const dy = smoothY - p.y;
      const distSq = dx * dx + dy * dy + 0.04;
      if (distSq < 0.36) {
        // Gentle orbital swirl toward mouse
        const f = 0.00055 / distSq;
        p.vx += (dx * 0.35 - dy * 0.65) * f;
        p.vy += (dy * 0.35 + dx * 0.65) * f;
      }
      p.vx *= 0.96;
      p.vy = p.vy * 0.96 + 0.00008;
      p.x += p.vx + Math.sin(time + p.phase) * 0.0007;
      p.y += p.vy;

      if (p.y > 1.12) { p.y = -1.12; p.x = Math.random() * 2 - 1; }
      if (p.y < -1.15) { p.y = 1.1; }
      if (p.x > 1.15) p.x = -1.15;
      if (p.x < -1.15) p.x = 1.15;

      const k = i * 4;
      partVerts[k]     = p.x;
      partVerts[k + 1] = p.y;
      partVerts[k + 2] = p.size;
      partVerts[k + 3] = p.alpha * (0.65 + 0.35 * Math.sin(time * 2.0 + p.phase));
    }

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    // Draw Rain
    gl.useProgram(rainProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, rainBuf);
    gl.bufferData(gl.ARRAY_BUFFER, rainData, gl.DYNAMIC_DRAW);
    const rPos = gl.getAttribLocation(rainProg, 'aPos');
    const rAlp = gl.getAttribLocation(rainProg, 'aAlpha');
    gl.enableVertexAttribArray(rPos);
    gl.enableVertexAttribArray(rAlp);
    gl.vertexAttribPointer(rPos, 2, gl.FLOAT, false, 20, 0);
    gl.vertexAttribPointer(rAlp, 1, gl.FLOAT, false, 20, 16);
    const rCol = gl.getUniformLocation(rainProg, 'uColor');
    if (isNight) gl.uniform3f(rCol, 0.72, 0.90, 0.78);
    else         gl.uniform3f(rCol, 0.96, 1.00, 0.97);
    gl.drawArrays(gl.LINES, 0, RAIN_COUNT * 2);

    // Draw Soft Radial Glow Particles
    gl.useProgram(partProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, partBuf);
    gl.bufferData(gl.ARRAY_BUFFER, partVerts, gl.DYNAMIC_DRAW);
    const pPos = gl.getAttribLocation(partProg, 'aPos');
    const pSiz = gl.getAttribLocation(partProg, 'aSize');
    const pAlp = gl.getAttribLocation(partProg, 'aAlpha');
    gl.enableVertexAttribArray(pPos);
    gl.enableVertexAttribArray(pSiz);
    gl.enableVertexAttribArray(pAlp);
    gl.vertexAttribPointer(pPos, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(pSiz, 1, gl.FLOAT, false, 16, 8);
    gl.vertexAttribPointer(pAlp, 1, gl.FLOAT, false, 16, 12);
    const pCol = gl.getUniformLocation(partProg, 'uColor');
    if (isNight) gl.uniform3f(pCol, 0.78, 0.96, 0.76);
    else         gl.uniform3f(pCol, 0.96, 1.00, 0.88);
    gl.drawArrays(gl.POINTS, 0, PART_COUNT);
  }

  return {
    init(canvasEl) {
      canvas = canvasEl;
      resize();
      initData();
      if (!initGL()) return;
      window.addEventListener('resize', resize, { passive: true });
      window.addEventListener('pointermove', (e) => {
        mouseX = (e.clientX / width) * 2 - 1;
        mouseY = -(e.clientY / height) * 2 + 1;
      }, { passive: true });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          running = false;
          cancelAnimationFrame(rafId);
        } else {
          running = true;
          rafId = requestAnimationFrame(step);
        }
      });
      running = true;
      rafId = requestAnimationFrame(step);
    },
    setNight(night) { isNight = !!night; }
  };
})();
