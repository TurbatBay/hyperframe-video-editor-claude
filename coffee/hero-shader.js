// Custom GLSL fullscreen shader: liquid coffee surface + rising steam.
// Pure WebGL (no three.js) — raymarched-ish fake using layered noise + caustics.

(function(){
  const canvas = document.getElementById('hero-shader');
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { antialias: true, premultipliedAlpha: false });
  if (!gl) { console.warn('WebGL not available'); return; }

  const vs = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main(){
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  // Fragment: layered fbm noise → swirling liquid + warm caustics + rising steam plumes.
  const fs = `
    precision highp float;
    varying vec2 v_uv;
    uniform float u_time;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    uniform float u_scroll;

    // hash + noise
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
    float noise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      float a = hash(i);
      float b = hash(i+vec2(1.0,0.0));
      float c = hash(i+vec2(0.0,1.0));
      float d = hash(i+vec2(1.0,1.0));
      vec2 u = f*f*(3.0-2.0*f);
      return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
    }
    float fbm(vec2 p){
      float v = 0.0, a = 0.5;
      mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
      for(int i=0;i<6;i++){
        v += a * noise(p);
        p = rot * p * 2.0 + vec2(1.3, 2.1);
        a *= 0.5;
      }
      return v;
    }

    // domain warp → liquid swirl
    float liquid(vec2 p, float t){
      vec2 q = vec2(fbm(p + vec2(0.0, t*0.15)), fbm(p + vec2(5.2, 1.3 - t*0.1)));
      vec2 r = vec2(fbm(p + 4.0*q + vec2(1.7,9.2) + t*0.1),
                    fbm(p + 4.0*q + vec2(8.3,2.8) - t*0.12));
      return fbm(p + 4.0*r);
    }

    void main(){
      vec2 uv = v_uv;
      vec2 p = (gl_FragCoord.xy - 0.5*u_res) / min(u_res.x, u_res.y);
      float t = u_time * 0.35;

      // Liquid surface value
      float L = liquid(p*1.6 + vec2(0.0, -t*0.4), t);
      // Caustics: sharpen with a threshold ridge
      float caustic = smoothstep(0.55, 0.72, L);
      caustic += smoothstep(0.78, 0.88, L) * 0.7;

      // Base coffee palette (deep espresso → crema)
      vec3 espresso = vec3(0.08, 0.045, 0.03);
      vec3 mid      = vec3(0.22, 0.11, 0.06);
      vec3 crema    = vec3(0.78, 0.52, 0.28);
      vec3 hot      = vec3(0.98, 0.78, 0.45);

      vec3 col = mix(espresso, mid, smoothstep(0.3, 0.6, L));
      col = mix(col, crema, smoothstep(0.55, 0.8, L));
      col += hot * caustic * 0.55;

      // Rising steam — vertical domain warp, additive, fades upward
      vec2 sp = vec2(p.x*1.4 + sin(u_time*0.3 + p.y*3.0)*0.2, p.y*1.1 + u_time*0.25);
      float steam = fbm(sp*2.0);
      steam = smoothstep(0.45, 0.9, steam);
      float steamMask = smoothstep(-0.2, 0.9, p.y) * smoothstep(1.0, 0.2, p.y);
      col += vec3(0.95, 0.88, 0.78) * steam * steamMask * 0.18;

      // Mouse heat spot — brightens near cursor
      vec2 m = (u_mouse - 0.5*u_res) / min(u_res.x, u_res.y);
      float mDist = length(p - m);
      float heat = exp(-mDist*3.0) * 0.35;
      col += vec3(1.0, 0.6, 0.25) * heat;

      // Vignette
      float vig = smoothstep(1.2, 0.3, length(p));
      col *= mix(0.55, 1.0, vig);

      // Grain
      float g = hash(gl_FragCoord.xy + u_time) - 0.5;
      col += g * 0.018;

      // Subtle scroll tint (cools as you scroll)
      col = mix(col, col * vec3(0.9, 0.92, 1.0), clamp(u_scroll*0.4, 0.0, 0.35));

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src){
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(prog));
    return;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uRes  = gl.getUniformLocation(prog, 'u_res');
  const uMouse= gl.getUniformLocation(prog, 'u_mouse');
  const uScroll = gl.getUniformLocation(prog, 'u_scroll');

  let mouse = [0, 0];
  let scrollAmt = 0;
  window.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    mouse = [ (e.clientX - r.left) * devicePixelRatio, (r.height - (e.clientY - r.top)) * devicePixelRatio ];
  });
  window.addEventListener('scroll', () => {
    scrollAmt = Math.min(1, window.scrollY / window.innerHeight);
  });

  function resize(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = canvas.clientWidth * dpr;
    const h = canvas.clientHeight * dpr;
    if (canvas.width !== w || canvas.height !== h){
      canvas.width = w; canvas.height = h;
      gl.viewport(0,0,w,h);
    }
  }

  const t0 = performance.now();
  function frame(){
    resize();
    const t = (performance.now() - t0) / 1000;
    gl.uniform1f(uTime, t);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, mouse[0], mouse[1]);
    gl.uniform1f(uScroll, scrollAmt);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(frame);
  }
  frame();
})();
