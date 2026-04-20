// 3D coffee cup built from lathe geometry with a custom liquid-surface shader on top.
// Drag to rotate; auto-spin idle.

(function(){
  const mount = document.getElementById('cup-3d');
  if (!mount || !window.THREE) return;

  const THREE = window.THREE;
  const w = () => mount.clientWidth;
  const h = () => mount.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, w()/h(), 0.1, 100);
  camera.position.set(0, 1.1, 5.2);
  camera.lookAt(0, 0.4, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.setSize(w(), h());
  renderer.setClearColor(0x000000, 0);
  mount.appendChild(renderer.domElement);

  // Lighting — studio rim
  scene.add(new THREE.AmbientLight(0xffeedd, 0.35));
  const key = new THREE.DirectionalLight(0xffd8a8, 1.4);
  key.position.set(3, 4, 3);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x7aa2ff, 0.9);
  rim.position.set(-3, 2, -2);
  scene.add(rim);
  const fill = new THREE.PointLight(0xff9a4a, 0.6, 10);
  fill.position.set(0, 2.5, 1.5);
  scene.add(fill);

  // Cup profile — lathe points (x = radius, y = height)
  const cupProfile = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++){
    const t = i/steps;
    // Outer curve: narrow base, belly, slight taper at rim
    const y = t * 1.6;
    let r;
    if (t < 0.05) r = 0.65 + t*2.0;            // base
    else if (t < 0.92) r = 0.75 + Math.sin(t*Math.PI)*0.18;
    else r = 0.92;                              // rim
    cupProfile.push(new THREE.Vector2(r, y));
  }
  // Inner wall (going back down) — tiny inset
  for (let i = steps; i >= 2; i--){
    const t = i/steps;
    const y = t * 1.6 - 0.015;
    let r;
    if (t > 0.92) r = 0.88;
    else r = (0.75 + Math.sin(t*Math.PI)*0.18) - 0.08;
    cupProfile.push(new THREE.Vector2(Math.max(0.02, r), Math.max(0.35, y)));
  }
  cupProfile.push(new THREE.Vector2(0.02, 0.35)); // close bottom of interior

  const cupGeom = new THREE.LatheGeometry(cupProfile, 96);
  const cupMat = new THREE.MeshPhysicalMaterial({
    color: 0xf2ece0,
    roughness: 0.35,
    metalness: 0.05,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
    sheen: 0.4,
    sheenColor: 0xffd8a8,
    side: THREE.DoubleSide,
  });
  const cup = new THREE.Mesh(cupGeom, cupMat);
  scene.add(cup);

  // Handle — torus, cut-ish
  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.09, 24, 80, Math.PI * 1.1),
    cupMat
  );
  handle.position.set(0.85, 0.9, 0);
  handle.rotation.z = Math.PI * 0.08;
  scene.add(handle);

  // Saucer
  const saucerProfile = [];
  for (let i = 0; i <= 24; i++){
    const t = i/24;
    const y = 0.02 + t*0.04;
    const r = 0.55 + t*0.9;
    saucerProfile.push(new THREE.Vector2(r, y));
  }
  for (let i = 24; i >= 0; i--){
    const t = i/24;
    const y = 0.0 + t*0.02;
    const r = 0.55 + t*0.9 - 0.02;
    saucerProfile.push(new THREE.Vector2(r, y));
  }
  const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerProfile, 80), cupMat);
  saucer.position.y = -0.02;
  scene.add(saucer);

  // Liquid surface — circle with custom shader (espresso + crema ripples)
  const liquidGeom = new THREE.CircleGeometry(0.8, 96);
  liquidGeom.rotateX(-Math.PI/2);
  const liquidMat = new THREE.ShaderMaterial({
    uniforms: {
      u_time: { value: 0 },
    },
    vertexShader: `
      varying vec2 v_uv;
      void main(){
        v_uv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 v_uv;
      uniform float u_time;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p);
        float a=hash(i), b=hash(i+vec2(1,0)), c=hash(i+vec2(0,1)), d=hash(i+vec2(1,1));
        vec2 u=f*f*(3.0-2.0*f);
        return mix(a,b,u.x)+(c-a)*u.y*(1.0-u.x)+(d-b)*u.x*u.y;
      }
      float fbm(vec2 p){
        float v=0.0,a=0.5;
        for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.0; a*=0.5; }
        return v;
      }
      void main(){
        vec2 uv = v_uv - 0.5;
        float r = length(uv)*2.0;
        if (r > 1.0) discard;

        float t = u_time*0.3;
        vec2 q = vec2(fbm(uv*4.0 + t), fbm(uv*4.0 - t));
        float n = fbm(uv*6.0 + q*2.0 + t*0.5);

        vec3 espresso = vec3(0.06, 0.035, 0.02);
        vec3 mid = vec3(0.18, 0.09, 0.05);
        vec3 crema = vec3(0.72, 0.48, 0.25);

        vec3 col = mix(espresso, mid, smoothstep(0.3,0.6,n));
        col = mix(col, crema, smoothstep(0.6,0.85,n) * 0.6);

        // Ring highlight at rim
        float rim = smoothstep(0.92, 1.0, r);
        col += vec3(0.95, 0.72, 0.4) * rim * 0.5;

        // Center specular
        float spec = exp(-r*4.0) * 0.2;
        col += vec3(1.0, 0.9, 0.7) * spec;

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const liquid = new THREE.Mesh(liquidGeom, liquidMat);
  liquid.position.y = 1.48;
  scene.add(liquid);

  // Steam — sprites of soft circles with additive blending + upward drift
  const steamGroup = new THREE.Group();
  const steamTex = (() => {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0, 'rgba(255,240,220,0.7)');
    g.addColorStop(0.6, 'rgba(255,240,220,0.12)');
    g.addColorStop(1, 'rgba(255,240,220,0)');
    ctx.fillStyle = g; ctx.fillRect(0,0,128,128);
    return new THREE.CanvasTexture(c);
  })();
  const steamMat = new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const steams = [];
  for (let i=0;i<18;i++){
    const s = new THREE.Sprite(steamMat);
    s.scale.setScalar(0.7 + Math.random()*0.5);
    s.userData = {
      y: 1.5 + Math.random()*0.5,
      x: (Math.random()-0.5)*0.4,
      z: (Math.random()-0.5)*0.4,
      speed: 0.3 + Math.random()*0.4,
      phase: Math.random()*Math.PI*2,
    };
    steamGroup.add(s);
    steams.push(s);
  }
  scene.add(steamGroup);

  // Ground reflection (subtle plane under saucer)
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(3, 64),
    new THREE.MeshBasicMaterial({ color: 0x1a0f08, transparent: true, opacity: 0.35 })
  );
  ground.rotation.x = -Math.PI/2;
  ground.position.y = -0.01;
  scene.add(ground);

  // Interaction — drag to rotate
  let rotY = 0, rotX = 0.1, targetRotY = 0, targetRotX = 0.1;
  let dragging = false, lastX = 0, lastY = 0;
  const canv = renderer.domElement;
  canv.style.cursor = 'grab';
  canv.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canv.style.cursor = 'grabbing';
    canv.setPointerCapture(e.pointerId);
  });
  canv.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    targetRotY += dx * 0.01;
    targetRotX = Math.max(-0.4, Math.min(0.6, targetRotX + dy*0.005));
    lastX = e.clientX; lastY = e.clientY;
  });
  canv.addEventListener('pointerup', e => {
    dragging = false;
    canv.style.cursor = 'grab';
  });

  function resize(){
    const W = w(), H = h();
    renderer.setSize(W, H, false);
    camera.aspect = W/H;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  const t0 = performance.now();
  function tick(){
    const t = (performance.now() - t0)/1000;
    if (!dragging) targetRotY += 0.004;
    rotY += (targetRotY - rotY) * 0.08;
    rotX += (targetRotX - rotX) * 0.08;
    cup.rotation.y = rotY;
    handle.position.x = Math.cos(rotY) * 0.85;
    handle.position.z = -Math.sin(rotY) * 0.85;
    handle.rotation.y = rotY;
    saucer.rotation.y = rotY;
    liquid.rotation.y = rotY;
    scene.rotation.x = rotX;
    liquidMat.uniforms.u_time.value = t;

    // Steam motion
    for (const s of steams){
      s.userData.y += 0.006 * s.userData.speed;
      const age = s.userData.y - 1.5;
      s.position.set(
        s.userData.x + Math.sin(t*0.8 + s.userData.phase)*0.08,
        s.userData.y,
        s.userData.z + Math.cos(t*0.7 + s.userData.phase)*0.08
      );
      s.material.opacity = Math.max(0, 1 - age*0.7);
      s.scale.setScalar(0.6 + age*0.8);
      if (age > 1.3){
        s.userData.y = 1.5;
        s.userData.x = (Math.random()-0.5)*0.4;
        s.userData.z = (Math.random()-0.5)*0.4;
      }
    }

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  resize();
  tick();
})();
