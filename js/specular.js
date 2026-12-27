/* SpecularButton effect for the home hero CTAs and before-footer enquiry buttons.
   Vanilla port of the React Bits WebGL shader — keeps the anchors and their hrefs. */
(function () {
  const PAD = 24;
  const TAU = Math.PI * 2;

  const VERTEX = `#version 300 es
in vec2 aPosition;
void main(){gl_Position=vec4(aPosition,0.0,1.0);}`;

  const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uCenter;uniform vec2 uHalf;uniform float uRadius;uniform float uPx;
uniform float uSpot;uniform vec2 uEntry;uniform vec3 uLineColor;uniform vec3 uBaseColor;
uniform float uIntensity;uniform vec2 uWindow;uniform float uThickness;uniform float uGlow;
out vec4 outColor;
float roundedBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;}
float loopPosition(vec2 p,vec2 b,float r){
  vec2 inner=b-r;float arc=1.5707963*r;float quarter=inner.x+inner.y+arc;
  vec2 a=abs(p);vec2 q=a-inner;
  float s=(q.x>0.0&&q.y>0.0)?inner.y+atan(q.y,q.x)*r:(q.x>q.y?min(a.y,inner.y):inner.y+arc+inner.x-min(a.x,inner.x));
  if(p.x<0.0)s=p.y>=0.0?2.0*quarter-s:2.0*quarter+s;else if(p.y<0.0)s=4.0*quarter-s;
  return s/max(4.0*quarter,0.0001);
}
float lobe(float position,float center){float gap=abs(fract(position-center+0.5)-0.5);return 1.0-smoothstep(uWindow.x,uWindow.x+uWindow.y,gap);}
void main(){
  vec2 p=gl_FragCoord.xy-uCenter;
  float d=roundedBox(p,uHalf,uRadius);
  float position=loopPosition(p,uHalf,uRadius);
  float key=lobe(position,uSpot);float back=lobe(position,uSpot+0.5);
  float streak=key+back*0.45;
  float width=max(uThickness*uPx*mix(1.0,max(key,back),0.6),0.35);
  float band=smoothstep(-width-0.6,-width+0.6,d)*(1.0-smoothstep(-0.6,0.6,d));
  float hair=smoothstep(-uPx-0.6,-uPx+0.6,d)*(1.0-smoothstep(-0.6,0.6,d));
  float inside=1.0-smoothstep(-0.6,0.6,d);
  vec2 pool=(p-uEntry)/(uHalf.y*vec2(1.6,1.1));
  float glow=streak*0.2*exp(-abs(d+width*0.5)/(5.0*uPx))+inside*0.08*exp(-dot(pool,pool));
  float light=clamp((band*streak+glow*uGlow)*uIntensity,0.0,1.0);
  vec4 base=vec4(uBaseColor,1.0)*hair*0.6;
  outColor=vec4(uLineColor,1.0)*light+base*(1.0-light);
}`;

  const UNIFORMS = ['uCenter','uHalf','uRadius','uPx','uSpot','uEntry','uLineColor','uBaseColor','uIntensity','uWindow','uThickness','uGlow'];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wrap = v => v - Math.floor(v);
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 820px)');

  const S = {
    radius: 14, lineColor: '#ffffff', baseColor: '#525252', intensity: 1,
    idleIntensity: 0.35, shineSize: 10, shineFade: 34, thickness: 1.2,
    glow: 1, speed: 0.35, followMouse: true, proximity: 250, autoAnimate: false
  };

  function loopPosition(x, y, halfX, halfY, r) {
    const innerX = halfX - r, innerY = halfY - r, arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc, ax = Math.abs(x), ay = Math.abs(y);
    const qx = ax - innerX, qy = ay - innerY;
    let s;
    if (qx > 0 && qy > 0) s = innerY + Math.atan2(qy, qx) * r;
    else if (qx > qy) s = Math.min(ay, innerY);
    else s = innerY + arc + innerX - Math.min(ax, innerX);
    if (x < 0) s = y >= 0 ? 2 * quarter - s : 2 * quarter + s;
    else if (y < 0) s = 4 * quarter - s;
    return wrap(s / Math.max(4 * quarter, 0.0001));
  }

  function rimPoint(position, halfX, halfY, r) {
    const innerX = halfX - r, innerY = halfY - r, arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc;
    let s = wrap(position) * 4 * quarter, signX = 1, signY = 1;
    if (s > 3 * quarter) { s = 4 * quarter - s; signY = -1; }
    else if (s > 2 * quarter) { s -= 2 * quarter; signX = -1; signY = -1; }
    else if (s > quarter) { s = 2 * quarter - s; signX = -1; }
    let x = innerX - (s - innerY - arc), y = halfY;
    if (s <= innerY) { x = halfX; y = s; }
    else if (s <= innerY + arc) {
      const a = (s - innerY) / Math.max(r, 0.0001);
      x = innerX + Math.cos(a) * r; y = innerY + Math.sin(a) * r;
    }
    return [x * signX, y * signY];
  }

  function compile(gl, type, source) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, source); gl.compileShader(sh);
    if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
    gl.deleteShader(sh); return null;
  }

  function link(gl) {
    const v = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const f = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const p = gl.createProgram();
    if (!v || !f || !p) return null;
    gl.attachShader(p, v); gl.attachShader(p, f);
    gl.bindAttribLocation(p, 0, 'aPosition'); gl.linkProgram(p);
    gl.deleteShader(v); gl.deleteShader(f);
    if (gl.getProgramParameter(p, gl.LINK_STATUS)) return p;
    gl.deleteProgram(p); return null;
  }

  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const colors = new Map();
  function toRgb(value) {
    if (colors.has(value)) return colors.get(value);
    let rgb = [1, 1, 1];
    if (probe) {
      probe.clearRect(0, 0, 1, 1); probe.fillStyle = '#000000'; probe.fillStyle = value;
      probe.fillRect(0, 0, 1, 1);
      const d = probe.getImageData(0, 0, 1, 1).data;
      rgb = [d[0] / 255, d[1] / 255, d[2] / 255];
    }
    colors.set(value, rgb); return rgb;
  }

  const pointer = { x: 0, y: 0, known: false };
  const items = [];

  document.querySelectorAll('.hero-ctas .btn, .cta-band .ctas a.btn[href="enquiry"]').forEach(el => {
    const elRadius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || S.radius;
    el.classList.add('specular');
    el.innerHTML = '<span class="specular-label">' + el.innerHTML + '</span><canvas class="specular-light" aria-hidden="true"></canvas>';
    const canvas = el.querySelector('canvas');
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return;
    const program = link(gl);
    if (!program) return;
    const u = {};
    UNIFORMS.forEach(n => { u[n] = gl.getUniformLocation(program, n); });
    const buffer = gl.createBuffer(), vao = gl.createVertexArray();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const view = { width: 1, height: 1, ratio: 1 };
    const state = { spot: 0, level: 0, press: 0, ready: false };
    const auto = el.closest('.hero-ctas') && el.getAttribute('href') === 'products';
    const tint = el.classList.contains('btn-hero');
    const item = { el, canvas, gl, program, u, vao, buffer, view, state, raf: 0, last: 0, visible: true,
      lineColor: tint ? '#3D5AFE' : S.lineColor, baseColor: tint ? '#3D5AFE' : S.baseColor };

    const cornerRadius = () => Math.min(elRadius, view.width / 2, view.height / 2);
    const restSpot = () => {
      const r = cornerRadius(), inset = r * (1 - Math.SQRT1_2);
      return loopPosition(inset - view.width / 2, view.height / 2 - inset, view.width / 2, view.height / 2, r);
    };
    const aim = () => {
      if (!S.followMouse || !pointer.known) return null;
      const rect = el.getBoundingClientRect();
      const scale = rect.width / view.width || 1, halfX = view.width / 2, halfY = view.height / 2;
      const x = (pointer.x - rect.left - rect.width / 2) / scale;
      const y = (rect.top + rect.height / 2 - pointer.y) / scale;
      const distance = Math.hypot(Math.max(Math.abs(x) - halfX, 0), Math.max(Math.abs(y) - halfY, 0));
      const t = clamp(1 - distance / S.proximity, 0, 1), near = t * t * (3 - 2 * t);
      const nearest = loopPosition(x, y, halfX, halfY, cornerRadius());
      if (distance > 0) return { spot: nearest, near };
      const depth = clamp(Math.min(halfX - Math.abs(x), halfY - Math.abs(y)) / (halfY * 0.8), 0, 1);
      const sway = restSpot() - (x / halfX) * 0.06 - (y / halfY) * 0.02;
      const offset = sway - nearest - Math.round(sway - nearest);
      return { spot: wrap(nearest + offset * depth * depth * (3 - 2 * depth)), near };
    };
    const draw = () => {
      const { width, height } = view;
      const sx = canvas.width / (width + PAD * 2), sy = canvas.height / (height + PAD * 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(program);
      gl.uniform2f(u.uCenter, (PAD + width / 2) * sx, (PAD + height / 2) * sy);
      gl.uniform2f(u.uHalf, (width / 2) * sx, (height / 2) * sy);
      gl.uniform1f(u.uRadius, cornerRadius() * sx);
      gl.uniform1f(u.uPx, view.ratio);
      const r = cornerRadius();
      const [rx, ry] = rimPoint(state.spot, width / 2, height / 2, r);
      const pull = 1 - Math.min(0.35 * (height / 2), Math.hypot(rx, ry)) / Math.max(Math.hypot(rx, ry), 0.0001);
      gl.uniform1f(u.uSpot, state.spot);
      gl.uniform2f(u.uEntry, rx * pull * sx, ry * pull * sy);
      gl.uniform3fv(u.uLineColor, toRgb(item.lineColor));
      gl.uniform3fv(u.uBaseColor, toRgb(item.baseColor));
      gl.uniform1f(u.uIntensity, S.intensity * (state.level + state.press * 0.8));
      gl.uniform2f(u.uWindow, S.shineSize / 360 + state.press * 0.06, S.shineFade / 360 + 0.0001);
      gl.uniform1f(u.uThickness, S.thickness); gl.uniform1f(u.uGlow, S.glow);
      gl.bindVertexArray(vao); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
    };
    const frame = now => {
      item.raf = 0;
      if (!item.visible) return;
      const dt = item.last ? Math.min(0.05, (now - item.last) / 1000) : 1 / 60;
      item.last = now;
      const target = aim();
      if (!state.ready) { state.spot = restSpot(); state.level = auto && mobile.matches ? 1 : S.idleIntensity; state.ready = true; }
      const steering = !!(target && target.near > 0);
      const spinning = !!(auto && mobile.matches && !reduce && !steering);
      let diff = 0;
      if (spinning) state.spot = wrap(state.spot + (S.speed / TAU) * dt);
      else {
        diff = (steering ? target.spot : restSpot()) - state.spot;
        diff -= Math.round(diff);
        state.spot = wrap(state.spot + diff * (1 - Math.exp(-dt * 8)));
      }
      const level = auto && mobile.matches && !reduce ? 1 : S.idleIntensity + (1 - S.idleIntensity) * (target ? target.near : 0);
      state.level += (level - state.level) * (1 - Math.exp(-dt * 7));
      state.press *= Math.exp(-dt * 5);
      draw();
      if (spinning || Math.abs(diff) > 0.0002 || Math.abs(level - state.level) > 0.001 || state.press > 0.002) wake();
      else item.last = 0;
    };
    function wake() { if (!item.raf && item.visible) item.raf = requestAnimationFrame(frame); }
    item.wake = wake;
    const measure = entry => {
      const box = entry && entry.borderBoxSize && entry.borderBoxSize[0];
      view.width = Math.max(1, box ? box.inlineSize : el.offsetWidth);
      view.height = Math.max(1, box ? box.blockSize : el.offsetHeight);
      view.ratio = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.max(1, Math.round((view.width + PAD * 2) * view.ratio));
      canvas.height = Math.max(1, Math.round((view.height + PAD * 2) * view.ratio));
      if (state.ready) draw();
      item.wake();
    };
    new ResizeObserver(entries => measure(entries[entries.length - 1])).observe(el);
    new IntersectionObserver(entries => {
      item.visible = entries.some(e => e.isIntersecting);
      if (item.visible) { item.last = 0; item.wake(); }
    }).observe(el);
    el.addEventListener('pointerdown', () => { state.press = 1; item.wake(); });
    measure();
    items.push(item);
  });

  window.addEventListener('pointermove', e => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.known = true;
    items.forEach(i => i.wake());
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { pointer.known = false; items.forEach(i => i.wake()); });
  if (mobile.addEventListener) mobile.addEventListener('change', () => items.forEach(i => i.wake()));
})();
