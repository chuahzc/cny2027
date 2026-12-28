/* ---------- the night: blue-green landscape, blossom tree, river ---------- */
async function build() {
  /* build in small steps, so a slow phone still answers taps */
  const breathe = () => new Promise((r) => setTimeout(r, document.hidden ? 0 : 12))
  const T = await import('three'),
    A = (p) => import('three/addons/' + p)
  const [
    { mergeGeometries, mergeVertices },
    { Reflector },
    { EffectComposer },
    { RenderPass },
    { UnrealBloomPass },
    { OutputPass },
  ] = await Promise.all(
    [
      'utils/BufferGeometryUtils.js',
      'objects/Reflector.js',
      'postprocessing/EffectComposer.js',
      'postprocessing/RenderPass.js',
      'postprocessing/UnrealBloomPass.js',
      'postprocessing/OutputPass.js',
    ].map(A),
  )
  await Promise.race([
    document.fonts.load('80px "Ma Shan Zheng"', SIGNS.map((s) => s.c).join('') + PACKETS.map((p) => p.c).join('')),
    new Promise((r) => setTimeout(r, 2500)),
  ]).catch(() => {})
  const stage = $('stage'),
    V = (x, y, z) => new T.Vector3(x, y, z),
    TAU = Math.PI * 2,
    clamp = T.MathUtils.clamp,
    mix = T.MathUtils.lerp,
    smooth = T.MathUtils.smoothstep
  let seed = 11
  const rnd = (a = 0, b = 1) => {
    seed = (seed * 16807) % 2147483647
    return a + (b - a) * (seed / 2147483647)
  }
  const small = Math.min(screen.width, screen.height) < 600
  const make = (o) => new T.WebGLRenderer({ antialias: false, ...o })
  let gl
  try {
    gl = make({ powerPreference: 'high-performance' })
  } catch {
    gl = make({})
  }
  /* some phones run the 3D but draw it wrongly. Count shaders that fail, so the page can go back to the picture */ let badShaders =
    ''
  gl.debug.onShaderError = (g, p, v, f) => {
    badShaders = (g.getShaderInfoLog(f) || g.getShaderInfoLog(v) || g.getProgramInfoLog(p) || 'shader')
      .trim()
      .slice(0, 160)
    console.warn(badShaders)
  }
  const TOP = Math.min(devicePixelRatio || 1, small ? 2.6 : 1.6),
    lowest = 3
  let q = clamp(
      +mem.get(
        'cny-quality3',
        small ? ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 ? 2 : 1) : 0,
      ) || 0,
      0,
      lowest,
    ),
    ratio = 1
  const setRatio = () => {
    ratio = Math.max(0.75, TOP * [1, 0.8, 0.66, 0.55][q])
  }
  setRatio()
  gl.toneMapping = T.NeutralToneMapping
  gl.toneMappingExposure = 1.05
  stage.append(gl.domElement)
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(35, 1, 0.1, 140)
  /* layer 1 is drawn for the eye but left out of the mirror */ cam.layers.enable(1)
  const near1 = (o) => (o.layers.set(1), o)
  scene.fog = new T.Fog(0x1a566c, 26, 95)
  const paint = (w, h, f, o = {}) => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    f(c.getContext('2d'), w, h)
    const t = new T.CanvasTexture(c)
    if (!o.data) t.colorSpace = T.SRGBColorSpace
    t.anisotropy = 8
    return t
  }
  const M = new T.Matrix4(),
    Q = new T.Quaternion(),
    S = V(1, 1, 1),
    P = V(0, 0, 0),
    E = new T.Euler(),
    col = new T.Color(),
    UP = V(0, 1, 0),
    uT = { value: 0 }
  const n1 = (x, y = 0, z = 0) => {
    const h = (a, b, c) => {
        const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
        return s - Math.floor(s)
      },
      i = Math.floor(x),
      j = Math.floor(y),
      k = Math.floor(z),
      f = (t) => t * t * (3 - 2 * t),
      u = f(x - i),
      v = f(y - j),
      w = f(z - k),
      g = (a, b, c) => h(i + a, j + b, k + c)
    return mix(
      mix(mix(g(0, 0, 0), g(1, 0, 0), u), mix(g(0, 1, 0), g(1, 1, 0), u), v),
      mix(mix(g(0, 0, 1), g(1, 0, 1), u), mix(g(0, 1, 1), g(1, 1, 1), u), v),
      w,
    )
  }
  const glowTex = paint(128, 128, (c, w) => {
    const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2)
    g.addColorStop(0, '#fff')
    g.addColorStop(0.25, 'rgba(255,255,255,.4)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = g
    c.fillRect(0, 0, w, w)
  })
  const glow = (c, s, o) => {
    const p = new T.Sprite(
      new T.SpriteMaterial({
        map: glowTex,
        color: c,
        transparent: true,
        opacity: o,
        blending: T.AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    )
    p.scale.setScalar(s)
    return p
  }
  const add = (g, m, p = scene, x = 0, y = 0, z = 0) => {
    const o = new T.Mesh(g, m)
    o.position.set(x, y, z)
    p.add(o)
    return o
  }
  const moonAt = V(-9, 11, -40),
    MD = V(-0.52, 0.5, -0.45).normalize()

  /* light: moon from behind the hills, lanterns under the tree */
  scene.add(new T.HemisphereLight(0x7fb7c4, 0x1c3a30, 1.15))
  const key = new T.DirectionalLight(0xfff0c8, 2.6)
  key.position.copy(MD).multiplyScalar(20)
  scene.add(key)
  const face = new T.DirectionalLight(0xffdcb0, 0.9)
  face.position.set(-3, 5, 10)
  scene.add(face)

  /* wind: one function bends branches, flowers and grass together */
  await breathe()
  const wind = (m) => {
    m.onBeforeCompile = (s) => {
      s.uniforms.uT = uT
      s.vertexShader =
        'uniform float uT;\n' +
        s.vertexShader.replace(
          '#include <project_vertex>',
          `vec4 mvPosition=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition;
 #endif
 float hh=max(0.,mvPosition.y-1.4);mvPosition.xyz+=vec3(sin(uT*.8+mvPosition.x*.7+mvPosition.y*.3),.5*sin(uT*1.1+mvPosition.x*.9),.4*sin(uT*.7+mvPosition.z))*.011*hh;
 mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`,
        )
    }
    return m
  }

  /* sky */
  const sky = new T.Mesh(
    new T.SphereGeometry(110, 32, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { m: { value: moonAt.clone().normalize() } },
      vertexShader:
        'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 d;uniform vec3 m;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
  void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(vec3(.10,.33,.40),vec3(.022,.115,.19),smoothstep(0.,.32,y));c=mix(c,vec3(.006,.030,.062),smoothstep(.25,.8,y));c+=vec3(.42,.30,.13)*exp(-max(y,0.)*13.)*.55;
  float a=max(dot(n,m),0.);c+=vec3(.75,.62,.36)*pow(a,90.)*.32+vec3(.25,.35,.32)*pow(a,9.)*.22;
  vec2 g=vec2(atan(n.x,-n.z)*90.,y*110.);vec2 i=floor(g);float s=step(.988,h(i))*smoothstep(.34,.0,length(fract(g)-.5))*smoothstep(.12,.4,y);c+=vec3(1.,.86,.58)*s*h(i+3.);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`,
    }),
  )
  sky.renderOrder = -10
  scene.add(sky)
  /* moon */
  await breathe()
  const moonTex = paint(768, 768, (c, W) => {
    const h = W / 2,
      g = c.createRadialGradient(h * 0.8, h * 0.76, W * 0.04, h, h, h)
    g.addColorStop(0, '#fffdf0')
    g.addColorStop(0.7, '#fbefc4')
    g.addColorStop(1, '#e9cf8c')
    c.fillStyle = g
    c.beginPath()
    c.arc(h, h, h - 4, 0, 7)
    c.fill()
    c.globalCompositeOperation = 'source-atop'
    for (let k = 0; k < 3; k++) {
      c.filter = `blur(${10 - k * 3}px)`
      ;[
        [0.34, 0.36, 0.13],
        [0.46, 0.29, 0.09],
        [0.29, 0.53, 0.1],
        [0.63, 0.37, 0.1],
        [0.69, 0.51, 0.07],
        [0.42, 0.63, 0.06],
        [0.56, 0.73, 0.05],
      ].forEach(([x, y, r], i) => {
        c.fillStyle = `rgba(150,140,96,.1)`
        c.beginPath()
        for (let a = 0; a <= 28; a++) {
          const q = (a / 28) * TAU,
            R = r * W * (0.8 + 0.55 * n1(Math.cos(q) * 1.6 + i * 7 + k, Math.sin(q) * 1.6 + 3))
          c.lineTo(x * W + Math.cos(q) * R, y * W + Math.sin(q) * R * 0.85)
        }
        c.fill()
      })
    }
  })
  const moon = add(
    new T.PlaneGeometry(2, 2),
    new T.MeshBasicMaterial({ map: moonTex, transparent: true, fog: false, depthWrite: false }),
  )
  moon.renderOrder = -9
  const halo = glow(0xffe2a0, 1, 0.34)
  halo.renderOrder = -9
  scene.add(halo)

  /* hills in ink wash (水墨): each peak is a wet dark edge, dry strokes dragged down from the ridge (皴), and a wash that thins into bare paper. The graphics chip paints each range once per screen size, then it is only a picture */
  const PK = 22,
    inkM = new T.ShaderMaterial({
      blending: T.NoBlending,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        sz: { value: new T.Vector2() },
        pk: { value: Array.from({ length: PK }, () => new T.Vector4()) },
        n: { value: 0 },
        ink: { value: new T.Color() },
        pap: { value: new T.Color() },
        st: { value: new T.Vector4() },
        px: { value: 0.01 },
      },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `precision highp float;varying vec2 v;uniform vec2 sz;uniform vec4 pk[${PK}],st;uniform int n;uniform vec3 ink,pap;uniform float px;
  float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
  float F(vec2 p){return N(p)*.5+N(p*2.03+7.1)*.27+N(p*4.1+3.7)*.15+N(p*8.3+1.3)*.08;}
  /* height of a peak's edge at x: a leaning tower with shoulders and small breaks */
  float edge(vec4 k,float x){float u=(x-k.x)/(k.y*.5),s=k.w;u+=(N(vec2(u*1.7,s))-.5)*.5;float a=abs(u);if(a>1.)return -1.;
   float tower=pow(1.-pow(a,1.7),1.25),step_=floor(a*4.+N(vec2(s,3.))*1.)/4.;float b=mix(tower,1.-step_*.95,.2*(1.-a));
   return k.z*b*(.86+.3*F(vec2(u*3.4,s*1.7)))+k.z*.09*(N(vec2(u*15.,s))-.5)*(1.-a)+k.z*.035*(N(vec2(u*44.,s*2.))-.5);}
  /* a small pine on the ridge: a leaning trunk and flat dabs of needles */
  float pine(vec2 p,float s){float H=.62+.75*h1(vec2(s,1.)),lean=(h1(vec2(s,2.))-.5)*.5;p/=H;p.x-=lean*p.y;float r=smoothstep(.05,.02,abs(p.x))*step(0.,p.y)*step(p.y,.9);
   for(int i=0;i<5;i++){float f=float(i),y=.36+f*.15,o=(h1(vec2(s,f+5.))-.5)*.34,w=.36*(1.-f*.14);vec2 q=(p-vec2(o,y+.1*o))/vec2(w,.062);r=max(r,smoothstep(1.25,.45,length(q)+(N(p*26.+s)-.5)*.9));}return r;}
  void main(){vec2 p=vec2(v.x,v.y)*sz;vec4 A=vec4(ink,0.);
   vec2 w=p+(vec2(N(p*5.5),N(p*5.5+40.))-.5)*.10;/* the brush never runs quite straight */
   for(int i=0;i<${PK};i++){if(i>=n)break;vec4 k=pk[i];float s=k.w,e=edge(k,w.x),u=(p.x-k.x)/(k.y*.5);
    if(e>0.){float d=e-w.y,t=clamp(d/max(e,.001),0.,1.),in_=smoothstep(-px*1.2,px*1.2,d);
     if(d>-.3){
      float blot=F(p*vec2(.9,.7)+s),fine=N(p*vec2(30.,26.));
      float wash=mix(.62,.0,smoothstep(0.,.62,t+(blot-.5)*.45))*(.55+.8*blot);
      /* strokes fan down from the top, broken where the brush ran dry */
      float fan=u/(.3+.8*t),a1=N(vec2(fan*8.+s+(F(p*1.6+s)-.5)*2.6,t*2.4)),a2=N(vec2(fan*21.+s*3.+(N(p*3.+s)-.5)*2.,t*4.2+s));
      float dry=smoothstep(.25,.75,N(vec2(fan*70.,t*9.))*.6+fine*.4),live=1.-smoothstep(.12,.8,t+(N(vec2(fan*5.,s))-.5)*.5);
      float cun=(smoothstep(.5,.78,a1)*.55+smoothstep(.56,.8,a2)*.5*dry)*live;
      /* the ridge line, pressed and lifted */
      float press=N(vec2(p.x*2.2+s,s)),lw=k.z*(.012+.045*press*press),line=smoothstep(lw,lw*.25,d+(fine-.5)*lw*.5)*smoothstep(.1,.42,press+.18);
      float in2=smoothstep(lw*7.,0.,d)*.35*press;
      float side=mix(.72,1.22,smoothstep(-.8,.7,u));/* the moon is on the left */
      float moss=smoothstep(.70,.82,N(p*vec2(9.,11.)+s*5.))*smoothstep(.45,.62,N(p*1.5+s))*(1.-smoothstep(.0,.55,t))*.8;
      float ink_=clamp((wash+cun*.85+in2)*side+line*.9+moss*st.y,0.,1.);ink_*=.95+.1*fine;
      vec3 c=mix(pap,ink,ink_*st.x);
      float a=in_*(1.-smoothstep(.42,.97,t+(blot-.5)*.34));
      float o=a+A.a*(1.-a);if(o>0.)A=vec4((c*a+A.rgb*A.a*(1.-a))/o,o);
     }}
    if(st.z>0.){float cs=st.z*.85;for(int q=-1;q<=1;q++){float ci=floor(p.x/cs)+float(q),r=h1(vec2(ci,s*7.));if(r>.62||N(vec2(ci*.55,s*3.))<.56)continue;float cx=(ci+.2+.6*h1(vec2(ci,s+2.)))*cs,ce=edge(k,cx);if(ce<k.z*.34)continue;vec2 l=(p-vec2(cx,ce-st.z*.12))/st.z;if(abs(l.x)>1.||l.y<-.1||l.y>1.5)continue;float a=pine(l,ci+s)*.92*st.x;float o=a+A.a*(1.-a);if(o>0.)A=vec4((ink*a+A.rgb*A.a*(1.-a))/o,o);}}
   }
   A.a*=smoothstep(0.,1.,p.y/st.w)*.985;gl_FragColor=A;}`,
    })
  await breathe()
  const inkS = new T.Scene()
  inkS.add(new T.Mesh(new T.PlaneGeometry(2, 2), inkM))
  inkS.children[0].frustumCulled = false
  const inkC = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  function hills(R, ww, hh, h, k) {
    let s = R.seed
    const r = (a = 0, b = 1) => {
      s = (s * 16807) % 2147483647
      return a + ((b - a) * s) / 2147483647
    }
    for (let i = 0; i < 4; i++) r()
    const L = [],
      gap = Math.max(R.w * 0.5, ww / (PK * 0.62))
    for (let x = -gap * 0.3; x < ww + gap * 0.3 && L.length < PK; x += gap * r(0.55, 1.35)) {
      const tall = r() < 0.36,
        H = h * (tall ? r(0.8, 1) : r(0.32, 0.66)),
        w = R.w * (tall ? r(0.62, 0.95) : r(0.95, 1.6))
      L.push([x, w, H, r(1, 90)])
      if (tall && L.length < PK)
        L.push([x + w * r(0.2, 0.42) * (r() < 0.5 ? -1 : 1), w * r(0.7, 1), H * r(0.42, 0.66), r(1, 90)])
    }
    L.sort((a, b) => b[2] - a[2])
    const U = inkM.uniforms
    L.forEach((a, i) => U.pk.value[i].set(...a))
    U.n.value = L.length
    U.sz.value.set(ww, hh)
    U.px.value = 1 / k
    U.ink.value.set(R.ink)
    U.pap.value.set(R.pap)
    U.st.value.set(R.dens, R.moss, R.pine, h * R.mist)
    const t = new T.WebGLRenderTarget(Math.max(64, (ww * k) | 0), Math.max(32, (hh * k) | 0), {
        depthBuffer: false,
        generateMipmaps: true,
        minFilter: T.LinearMipmapLinearFilter,
        colorSpace: T.SRGBColorSpace,
        anisotropy: 2,
      }),
      was = gl.getRenderTarget()
    gl.setRenderTarget(t)
    gl.render(inkS, inkC)
    gl.setRenderTarget(was)
    R.t?.dispose()
    R.t = t
    return t.texture
  }
  const RANGE = [
    { z: -62, w: 9, h: 16, seed: 5, ink: '#2f4a58', pap: '#9fb4b4', dens: 0.62, moss: 0, pine: 0, mist: 0.55 },
    {
      z: -46,
      w: 7.4,
      h: 11.8,
      seed: 31,
      ink: '#152a37',
      pap: '#a3b6b2',
      dens: 0.86,
      moss: 0.6,
      pine: 0.62,
      mist: 0.38,
    },
    { z: -32, w: 6, h: 5.2, seed: 77, ink: '#0a1720', pap: '#9db0ab', dens: 0.95, moss: 1, pine: 0.62, mist: 0.4 },
  ]
  for (const R of RANGE) {
    R.m = add(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false }))
    R.m.renderOrder = -8 + RANGE.indexOf(R) * 2
    R.f = add(
      new T.PlaneGeometry(1, 1),
      new T.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        fog: false,
        opacity: 0.6,
        color: 0xb9c9c4,
        map: paint(512, 128, (c, W, H) => {
          const b = c.createLinearGradient(0, 0, 0, H)
          for (let i = 0; i <= 16; i++)
            b.addColorStop(
              i / 16,
              `rgba(255,255,255,${(R.z < -40 ? 0.92 : 0.3) * Math.exp(-Math.pow((i / 16 - 0.52) / 0.17, 2)).toFixed(3)})`,
            )
          c.fillStyle = b
          c.fillRect(0, 0, W, H)
          for (let i = 0; i < 34; i++) {
            const x = rnd(0, W),
              y = rnd(H * 0.35, H * 0.7),
              w = rnd(48, 160),
              g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
            g.addColorStop(0, 'rgba(255,255,255,.17)')
            g.addColorStop(1, 'rgba(255,255,255,0)')
            c.save()
            c.translate(x, y)
            c.scale(w, rnd(8, 20))
            c.fillStyle = g
            c.fillRect(-1, -1, 2, 2)
            c.restore()
          }
        }),
      }),
    )
    R.f.renderOrder = R.m.renderOrder + 1
  }

  /* riverbank */
  await breathe()
  const shore = (z) =>
    1.45 +
    0.17 * Math.max(0, z) +
    0.42 * Math.sin(z * 0.8 + 1) +
    0.3 * (n1(z * 1.7, 9) - 0.5) -
    0.12 * Math.min(0, z + 2)
  const ground = (x, z) => {
    const d = x - shore(z)
    return d < 0
      ? Math.max(-1.2, d * 0.9)
      : 0.36 * smooth(d, 0, 0.75) +
          0.42 * smooth(d, 0.6, 4) +
          (n1(x * 1.3, z * 1.3) - 0.5) * 0.2 * smooth(d, 0.1, 1) +
          (n1(x * 4, z * 4, 3) - 0.5) * 0.05
  }
  {
    const g = new T.PlaneGeometry(15, 24, small ? 84 : 110, small ? 104 : 136)
    g.rotateX(-Math.PI / 2)
    g.translate(7.4, 0, 1.5)
    const p = g.attributes.position,
      c = new Float32Array(p.count * 3)
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i),
        y = ground(x, z)
      p.setY(i, y)
      const d = x - shore(z),
        q = n1(x * 2.2, z * 2.2, 7)
      col
        .set('#1c5a4c')
        .lerp(new T.Color('#2f7f62'), q)
        .lerp(new T.Color('#123d3c'), smooth(Math.hypot(x - 4.5, z + 0.4), 3.4, 0) * 0.45)
      if (d < 0.55) col.lerp(new T.Color('#5d6f63'), 1 - smooth(d, 0.12, 0.55))
      if (d < 0.12) col.lerp(new T.Color('#243c40'), 0.7)
      c.set([col.r, col.g, col.b], i * 3)
    }
    g.setAttribute('color', new T.BufferAttribute(c, 3))
    g.computeVertexNormals()
    add(g, new T.MeshLambertMaterial({ vertexColors: true }))
  }
  let rocks
  /* shore rocks */
  {
    const list = []
    for (let i = 0; i < 34; i++) {
      const big = i < 7,
        z = big ? [-5, -3.2, -1.3, 0.6, 2.7, 4.6, 6.4][i] : rnd(-7, 8),
        x = shore(z) + rnd(-0.2, 0.18),
        r = big ? rnd(0.3, 0.52) : rnd(0.09, 0.24),
        g = mergeVertices(
          ((q) => (q.deleteAttribute('uv'), q.deleteAttribute('normal'), q))(new T.IcosahedronGeometry(1, big ? 7 : 4)),
        ),
        p = g.attributes.position,
        c = new Float32Array(p.count * 3),
        o = rnd(0, 90)
      for (let k = 0; k < p.count; k++) {
        P.fromBufferAttribute(p, k)
        const f =
          0.72 +
          0.62 * Math.abs(n1(P.x * 1.7 + o, P.y * 1.7, P.z * 1.7) - 0.5) * 2 +
          0.12 * n1(P.x * 6 + o, P.y * 6, P.z * 6)
        P.multiplyScalar(f)
        p.setXYZ(k, P.x, P.y, P.z)
        col
          .set('#2b6f8a')
          .lerp(new T.Color('#2f8f7a'), clamp(0.5 + P.y * 0.5, 0, 1))
          .lerp(new T.Color('#0f3446'), clamp(0.4 - P.y * 0.5, 0, 1))
        c.set([col.r, col.g, col.b], k * 3)
      }
      g.setAttribute('color', new T.BufferAttribute(c, 3))
      g.computeVertexNormals()
      g.applyMatrix4(
        M.compose(
          V(x, ground(x, z) + r * 0.22, z),
          Q.setFromEuler(E.set(0, rnd(0, 6), rnd(-0.2, 0.2))),
          V(r * rnd(1, 1.5), r * rnd(0.8, 1.25), r),
        ),
      )
      list.push(g)
    }
    /* the same brush as the hills: pale tops, axe-cut strokes (斧劈皴) down the sides, a wet dark edge, and dots of moss */
    const m = new T.MeshLambertMaterial({ color: 0xffffff })
    m.onBeforeCompile = (q) => {
      q.vertexShader =
        'varying vec3 iP,iN;\n' +
        q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\niP=position;iN=normal;')
      q.fragmentShader =
        `varying vec3 iP,iN;vec3 inkC;float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
   ` +
        q.fragmentShader
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
   {vec3 n=normalize(iN);float up=n.y,side=iP.x*.8+iP.z,b=nn(iP.xz*4.+iP.y*3.),fine=nn(vec2(side,iP.y)*46.);
    float rim=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
    float wash=mix(.8,.0,smoothstep(-.4,.7,up+(b-.5)*.8));
    float s1=nn(vec2(side*13.+b*2.6,iP.y*4.5)),s2=nn(vec2(side*31.+b*3.,iP.y*7.+9.)),steep=1.-.8*smoothstep(.62,.98,up);
    float dry=smoothstep(.22,.55,fine),cut=(smoothstep(.50,.62,s1)*.62*mix(1.,dry,.5)+smoothstep(.54,.68,s2)*.55*dry)*steep;
    float line=smoothstep(.58,.86,rim+(b-.5)*.35+(fine-.5)*.12);
    float ink=clamp(wash*(.7+.6*b)+cut*.7+line*.75,0.,1.);
    diffuseColor.rgb=mix(vec3(.50,.585,.585),vec3(.008,.022,.034),ink);
    float dot_=smoothstep(.70,.79,nn(iP.xz*17.+3.))*smoothstep(.45,.6,nn(iP.xz*3.2+8.))*smoothstep(.15,.6,up);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.05,.04),dot_*.9);inkC=diffuseColor.rgb;}`,
          )
          .replace(
            '#include <opaque_fragment>',
            'outgoingLight=mix(inkC*.86,outgoingLight,.3);\n#include <opaque_fragment>',
          )
    }
    rocks = add(mergeGeometries(list), m)
  }
  /* grass */
  {
    const g = new T.BufferGeometry()
    g.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [-0.012, 0, 0, 0.012, 0, 0, -0.008, 0.1, 0.012, 0.008, 0.1, 0.012, 0, 0.21, 0.05],
        3,
      ),
    )
    g.setAttribute(
      'color',
      new T.Float32BufferAttribute([0.25, 0.3, 0.3, 0.25, 0.3, 0.3, 0.7, 0.75, 0.7, 0.7, 0.75, 0.7, 1.25, 1.2, 1], 3),
    )
    g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4])
    const n = small ? 3200 : 6500,
      m = new T.InstancedMesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }), n)
    let k = 0
    while (k < n) {
      const z = rnd(-6, 8.5),
        x = shore(z) + 0.16 + Math.pow(rnd(), 1.4) * 8
      if (n1(x * 1.1, z * 1.1, 5) < 0.36 && rnd() < 0.75) continue
      const s = rnd(0.6, 1.5)
      m.setMatrixAt(
        k,
        M.compose(
          P.set(x, ground(x, z) - 0.01, z),
          Q.setFromEuler(E.set(rnd(-0.3, 0.3), rnd(0, 6.28), rnd(-0.3, 0.3))),
          S.set(s, s, s),
        ),
      )
      const lit = smooth(Math.hypot(x - 3.6, z - 0.8), 3.6, 0.4)
      m.setColorAt(
        k++,
        col.setHSL(rnd(0.4, 0.46), rnd(0.4, 0.62), rnd(0.13, 0.24)).lerp(new T.Color('#c08a3e'), lit * 0.3),
      )
    }
    scene.add(near1(m))
  }

  /* the tree: hand-placed trunk and limbs, grown twigs */
  await breathe()
  const wood = [],
    tips = []
  function limb(pts, r0, r1, sides, gn) {
    const cv = new T.CatmullRomCurve3(pts),
      n = Math.max(4, Math.round(cv.getLength() * (sides > 7 ? 9 : 5))),
      fr = cv.computeFrenetFrames(n, false),
      pos = [],
      uv = [],
      idx = []
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        p = cv.getPointAt(t),
        r = mix(r0, r1, Math.pow(t, 0.8))
      for (let j = 0; j <= sides; j++) {
        const a = (j / sides) * TAU,
          kn =
            1 +
            gn *
              ((n1(Math.cos(a) * 1.4 + p.x * 1.5, p.y * 1.6 + Math.sin(a) * 1.4, p.z) - 0.5) * 1.1 +
                0.13 * Math.sin(a * 4 + p.y * 3.4) +
                0.09 * Math.sin(a * 7 - p.y * 5))
        P.copy(fr.normals[i])
          .multiplyScalar(Math.cos(a))
          .addScaledVector(fr.binormals[i], Math.sin(a))
          .multiplyScalar(r * kn)
          .add(p)
        pos.push(P.x, P.y, P.z)
        uv.push((j / sides) * Math.max(1, Math.round(r0 * 9)), t * cv.getLength() * 0.9)
      }
    }
    for (let i = 0; i < n; i++)
      for (let j = 0; j < sides; j++) {
        const a = i * (sides + 1) + j,
          b = a + sides + 1
        idx.push(a, a + 1, b, a + 1, b + 1, b)
      }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.setIndex(idx)
    g.computeVertexNormals()
    wood.push(g)
    return cv
  }
  const pt = (a) => a.map((p) => V(...p))
  const trunk = limb(
    pt([
      [4.75, -0.1, -0.5],
      [4.5, 0.65, -0.45],
      [4.12, 1.45, -0.3],
      [4.4, 2.35, -0.5],
      [4.02, 3.15, -0.35],
      [3.45, 3.85, -0.05],
    ]),
    0.42,
    0.25,
    22,
    0.2,
  )
  for (const [a, b] of [
    [
      [5.6, 0.25, 0.35],
      [4.75, 0.75, -0.4],
    ],
    [
      [3.65, 0.2, 0.45],
      [4.45, 0.8, -0.4],
    ],
    [
      [4.9, 0.15, 0.9],
      [4.6, 0.7, -0.35],
    ],
    [
      [4.2, 0.2, -1.5],
      [4.6, 0.8, -0.5],
    ],
  ])
    limb(
      [
        V(...a).setY(ground(a[0], a[2]) - 0.08),
        V(mix(a[0], b[0], 0.5), 0.42 + ground(a[0], a[2]) * 0.4, mix(a[2], b[2], 0.5)),
        V(...b),
      ],
      0.07,
      0.27,
      10,
      0.2,
    )
  await breathe()
  const L = [
    limb(
      pt([
        [3.5, 3.8, -0.1],
        [2.5, 4.2, 0.35],
        [1.25, 4.95, 0.75],
        [-0.2, 4.8, 1],
        [-1.2, 4.2, 1.2],
        [-2.1, 4.0, 1.25],
      ]),
      0.21,
      0.03,
      12,
      0.22,
    ),
    limb(
      pt([
        [3.5, 3.8, -0.1],
        [2.8, 4.95, 0],
        [2.1, 5.9, -0.3],
        [0.9, 6.5, -0.3],
        [-0.3, 7.2, -0.1],
      ]),
      0.19,
      0.03,
      11,
      0.22,
    ),
    limb(
      pt([
        [3.75, 3.5, -0.2],
        [3.95, 4.8, -0.6],
        [3.6, 6.1, -0.7],
        [4.1, 7.5, -0.6],
      ]),
      0.18,
      0.03,
      11,
      0.22,
    ),
    limb(
      pt([
        [4.35, 2.3, -0.5],
        [5.4, 3.05, -0.1],
        [6.3, 4.3, 0.15],
        [7.7, 4.85, 0.3],
        [9, 5.7, 0.2],
      ]),
      0.21,
      0.03,
      11,
      0.22,
    ),
    limb(
      pt([
        [4.0, 3.2, -0.35],
        [5.1, 4.6, -0.8],
        [5.7, 6, -1],
        [7, 7.3, -0.9],
      ]),
      0.2,
      0.03,
      11,
      0.2,
    ),
    limb(
      pt([
        [4.15, 1.7, -0.3],
        [4.9, 2.35, 0.7],
        [5.9, 2.6, 1.4],
        [7, 3.1, 1.8],
      ]),
      0.15,
      0.025,
      10,
      0.2,
    ),
  ]
  const flowers = [],
    fine = new Set()
  const ray = (o, d, len, r, depth) => {
    const mid = o
        .clone()
        .addScaledVector(d, len * 0.5)
        .add(V(rnd(-0.12, 0.12), rnd(-0.05, 0.16), rnd(-0.12, 0.12)).multiplyScalar(len)),
      e = o
        .clone()
        .addScaledVector(d, len)
        .add(V(0, rnd(-0.02, 0.14) * len, 0)),
      c = limb([o, mid, e], r, r * 0.32, depth ? 4 : 6, 0.2)
    if (depth) fine.add(wood[wood.length - 1])
    return c
  }
  const bloomOn = (c, n, a = 0.1) => {
    for (let i = 0; i < n; i++) {
      const t = mix(a, 1.02, Math.pow(rnd(), 0.8)),
        p = c.getPoint(Math.min(1, t)),
        d = V(rnd(-1, 1), rnd(-0.8, 1), rnd(-1, 1)).normalize()
      flowers.push([p.addScaledVector(d, rnd(0.02, 0.085)), d])
    }
  }
  L.forEach((c, li) => {
    const N = Math.round(c.getLength() * (small ? 2.4 : 2.9))
    for (let i = 0; i < N; i++) {
      const t = mix(0.24, 0.99, (i + rnd()) / N),
        o = c.getPoint(t),
        tg = c.getTangent(t),
        d = tg
          .multiplyScalar(0.6)
          .add(V(rnd(-1, 1), rnd(-0.55, 0.95), rnd(-0.9, 0.9)).multiplyScalar(0.95))
          .normalize(),
        len = rnd(0.55, 1.35) * (1 - 0.25 * t),
        b = ray(o, d, len, 0.03, 0)
      bloomOn(b, small ? 10 : 15, 0.2)
      const K = Math.round(rnd(4, 7))
      for (let k = 0; k < K; k++) {
        const tt = mix(0.25, 1, (k + rnd()) / K),
          oo = b.getPoint(tt),
          dd = b
            .getTangent(tt)
            .multiplyScalar(0.7)
            .add(V(rnd(-1, 1), rnd(-0.6, 0.8), rnd(-1, 1)).multiplyScalar(0.8))
            .normalize(),
          tw = ray(oo, dd, rnd(0.22, 0.55), 0.011, 1)
        bloomOn(tw, small ? 9 : 14)
      }
    }
    bloomOn(c, li < 2 ? 90 : 50, 0.45)
  })
  /* things that hang: every one gets a twig that grows from the nearest limb and passes through its knot */
  const CAP = small ? 16 : 26,
    slots = [
      [1.2, 3.5],
      [3.0, 3.05],
      [2.15, 4.45],
      [1.12, 4.85],
      [3.85, 4.35],
      [1.8, 5.9],
      [2.95, 5.55],
      [4.72, 5.5],
      [4.95, 3.3],
      [3.95, 6.4],
      [1.55, 2.35],
      [5.02, 4.42],
    ]
  await breathe()
  const LAMPS = [
    [2.25, 3.05, 1.1, 0.3],
    [5.35, 2.2, 1.55, 0.25],
    [0.1, 4.0, 1.35, 0.22],
    [6.6, 3.1, 0.9, 0.27],
  ]
  /* where the twelve animals hide: [place, size, turn] */
  const onLimb = (c, t, r0, r1) => {
      const p = c.getPointAt(t)
      return p.setY(p.y + mix(r0, r1, Math.pow(t, 0.8)) * 0.86)
    },
    land1 = (x, z) => V(x, ground(x, z) - 0.02, z)
  const onRock = (x, z) => {
    const r = new T.Raycaster(V(x, 4, z), V(0, -1, 0)),
      h = r.intersectObject(rocks)[0]
    return V(x, (h ? h.point.y : ground(x, z)) - 0.03, z)
  }
  const tall = stage.clientWidth / stage.clientHeight < 0.8,
    eye0 = ((a) => {
      const w = smooth(a, 0.6, 1.3),
        z = mix(17, 13.4, w)
      return V(4.35 - 0.5 * z * 0.3153 * a, mix(3.6, 2.7, w), z)
    })(stage.clientWidth / (stage.clientHeight || 1)),
    flatP = (x, y, z) => [((x - eye0.x) / (eye0.z - z)) * 12, ((y - eye0.y) / (eye0.z - z)) * 12]
  /* the stretch of a branch with the fewest twigs in front of it */
  const clear = (c, lo, hi, r0, r1, h) => {
    let best = lo,
      bn = 1e9
    for (let t = lo; t <= hi; t += 0.02) {
      const p = onLimb(c, t, r0, r1)
      let n = 0
      for (let w = 10; w < wood.length; w++) {
        const a = wood[w].attributes.position
        for (let i = 0; i < a.count; i += 3) {
          const x = a.getX(i),
            y = a.getY(i),
            z = a.getZ(i),
            f = (z - p.z) / (eye0.z - p.z)
          if (
            f > 0 &&
            f < 0.3 &&
            y > p.y + h * 0.12 &&
            y < p.y + h * 1.1 &&
            Math.abs(x - mix(p.x, eye0.x, f)) < h * 0.38
          )
            n++
        }
      }
      if (n < bn) {
        bn = n
        best = t
      }
    }
    return onLimb(c, best, r0, r1)
  }
  const FLOCK = tall
    ? [
        [2.35, -1.1, 0.8, 0.3],
        [3.55, -0.45, 0.76, -0.05],
        [4.85, 0.35, 0.78, -0.25],
      ]
    : [
        [2.75, 2.5, 0.94, 0.35],
        [4.5, 2.9, 0.86, 0.05],
        [5.95, 2.45, 0.92, -0.3],
      ]
  const DEN = [
    [
      V(
        FLOCK[0][0] - 0.36 * FLOCK[0][2],
        ground(FLOCK[0][0], FLOCK[0][1]) + 0.8 * FLOCK[0][2],
        FLOCK[0][1] - 0.27 * FLOCK[0][2],
      ),
      tall ? 0.43 : 0.48,
      0.3,
    ],
    [tall ? V(2.55, -0.42, -19) : V(-3, -0.33, -8.5), tall ? 1.5 : 1.12, tall ? 0.05 : 0.3],
    [clear(L[0], 0.34, 0.46, 0.2, 0.03, 0.52), 0.52, 0.1],
    [V(0, 0, -60), 5, 0],
    [V(0, tall ? 0.75 : 2.6, -24), tall ? 1.85 : 2.5, -0.12],
    [onLimb(L[3], tall ? 0.17 : 0.3, 0.2, 0.03), 0.52, -0.3],
    tall ? [land1(3.4, 0.62), 0.56, 0] : [land1(4, 3.45), 0.5, 0],
    tall ? [onRock(shore(-3.2) - 0.02, -3.2), 0.56, 0.35] : [onRock(shore(-3.2) + 0.05, -3.2), 0.62, 0.35],
    [clear(L[1], 0.36, 0.72, 0.18, 0.03, 0.5), 0.5, 0.3],
    [clear(L[2], 0.56, 0.86, 0.17, 0.03, 0.52), 0.52, -0.1],
    tall ? [onRock(shore(-1.3) + 0.02, -1.3), 0.52, 0.45] : [onRock(shore(0.6) + 0.02, 0.6), 0.5, 0.5],
    [tall ? V(0.05, 0.1, -8) : V(0.35, 0.07, -1.6), tall ? 0.86 : 0.62, 0.35],
  ]
  /* more places to hang wishes, spread out and clear of lanterns, animals and each other */
  /* where the moon rabbit shows, as seen from the home view */
  await breathe()
  const moonR = ((a) => {
    const w = smooth(a, 0.6, 1.3),
      r = Math.min(0.2, a * 0.34),
      k = a < 0.8
    return [
      (mix(-0.5, -0.27, w) - ((k ? 0.62 : 0.42) * r) / a) * 0.3153 * a * 12,
      (mix(0.3, 0.37, w) + (k ? 0.49 : 1.1) * r) * 0.3153 * 12 + 0.22,
    ]
  })(stage.clientWidth / (stage.clientHeight || 1))
  const hides = (x, y) =>
    ((q) => Math.abs(q[0] - moonR[0]) < 0.45 && Math.abs(q[1] - moonR[1]) < 0.72)(flatP(x, y - 0.08, 1.5)) ||
    DEN.some(([p, h]) => {
      if (p.z < -6) return false
      const a = flatP(p.x, p.y + h * 0.5, p.z),
        b = flatP(x, y - 0.08, 1.5),
        r = (12 / (eye0.z - p.z)) * h
      return Math.abs(a[0] - b[0]) < 0.24 + r * 0.36 && Math.abs(a[1] - b[1]) < 0.46 + r * 0.42
    })
  for (let i = slots.length - 1; i >= 0; i--) if (hides(...slots[i])) slots.splice(i, 1)
  for (let k = 0; k < 1600 && slots.length < CAP + 3; k++) {
    const x = small ? rnd(0.85, 5.2) : rnd(-1.3, 7.1),
      y = rnd(2.5, 6.7)
    if (y > 6.1 - Math.abs(x - 3) * 0.32 || y < 2.3 + Math.max(0, 1.2 - x) * 0.7) continue
    if (
      slots.some((q) => Math.abs(q[0] - x) < (tall ? 0.5 : 0.62) && Math.abs(q[1] - y) < (tall ? 0.95 : 1.02)) ||
      LAMPS.some((q) => Math.hypot(q[0] - x, (q[1] - y) * 0.8) < 0.8) ||
      hides(x, y)
    )
      continue
    slots.push([+x.toFixed(2), +y.toFixed(2)])
  }
  const knots = []
  const inFront = (p, k = 0.4) =>
    DEN.some(([q, h]) => {
      if (q.z < -3) return false
      const f = (p.z - q.z) / (eye0.z - q.z)
      return (
        f > -0.03 &&
        f < 0.45 &&
        Math.abs(p.x - mix(q.x, eye0.x, f)) < h * k &&
        p.y > q.y + h * 0.05 &&
        p.y < q.y + h * 1.15
      )
    })
  const vt = V(0, 0, 0)
  function twigTo(tie) {
    let best = null,
      bd = 1e9
    for (const c of [trunk, ...L])
      for (let t = 0.3; t < 0.97; t += 0.02) {
        const p = c.getPoint(t),
          up = p.y - tie.y,
          d =
            p.distanceTo(tie) +
            Math.max(0, up) * 0.8 +
            Math.max(0, -up - 1.1) * 0.5 +
            (() => {
              let n = 0
              for (let i = 1; i < 9; i++) {
                const u = i / 9
                if (
                  inFront(
                    vt.lerpVectors(p, tie, u).add(V(0, (0.1 + p.distanceTo(tie) * 0.13) * Math.sin(u * Math.PI), 0)),
                    0.48,
                  )
                )
                  n++
              }
              return n * 1.1
            })()
        if (d < bd) {
          bd = d
          best = p
        }
      }
    const dir = tie.clone().sub(best),
      len = dir.length(),
      flat = dir.clone().setY(0).normalize(),
      end = tie
        .clone()
        .addScaledVector(flat, 0.3)
        .add(V((tie.x - 3.4) * 0.03, 0.07, 0))
    const mid = best
        .clone()
        .lerp(tie, 0.5)
        .add(V(0, 0.1 + len * 0.13, 0)),
      r0 = 0.03 + Math.min(0.035, len * 0.018),
      c = limb([best, mid, tie, end], r0, 0.01, 7, 0.3)
    let kt = 0.8,
      kd = 9
    for (let t = 0.4; t < 1; t += 0.01) {
      const d = c.getPoint(t).distanceTo(tie)
      if (d < kd) {
        kd = d
        kt = t
      }
    }
    const k = { at: c.getPoint(kt), dir: c.getTangent(kt), r: mix(r0, 0.01, Math.pow(kt, 0.8)) }
    knots.push(k)
    for (let i = 0; i < 3; i++) {
      const t = 0.35 + i * 0.16,
        o = c.getPoint(t),
        d = c
          .getTangent(t)
          .multiplyScalar(0.6)
          .add(V(rnd(-0.9, 0.9), rnd(0.2, 0.9), rnd(-0.9, -0.1)))
          .normalize()
      if (slots.some(([x, y]) => Math.abs(o.x + d.x * 0.25 - x) < 0.42 && Math.abs(o.y + d.y * 0.25 - y) < 0.52))
        continue
      const b = ray(o, d, rnd(0.25, 0.5), 0.011, 1)
      bloomOn(b, small ? 7 : 11)
    }
    bloomOn(c, small ? 12 : 20, 0.12)
    return k
  }
  await breathe()
  const hangP = slots.map(([x, y], i) => {
    const len = 0.42 + ((i * 0.618) % 1) * 0.24
    return { len, k: twigTo(V(x, y + 0.32 + len, 1.2 + ((i * 0.382) % 1) * 0.5)) }
  })
  const hangL = LAMPS.map(([x, y, z, r], i) => twigTo(V(x, y + r * 0.88 + [0.55, 0.5, 0.6, 0.5][i], z)))
  for (let w = wood.length - 1; w > 10; w--)
    if (fine.has(wood[w])) {
      const a = wood[w].attributes.position
      let n = 0
      for (let i = 0; i < a.count; i++) if (inFront(vt.fromBufferAttribute(a, i))) n++
      if (n > a.count * 0.12) wood.splice(w, 1)
    }
  /* keep blossoms off the knots and out of the way of the cards */
  for (let i = flowers.length - 1; i >= 0; i--) {
    const p = flowers[i][0]
    if (
      knots.some((k) => k.at.distanceTo(p) < 0.1) ||
      slots.some(([x, y], j) => {
        const k = hangP[j].k.at,
          f = (p.z - k.z) / (13.5 - k.z)
        return (
          f > -0.01 && Math.abs(p.x - mix(k.x, eye0.x, f)) < 0.27 && p.y < k.y - 0.06 && p.y > k.y - hangP[j].len - 0.82
        )
      }) ||
      DEN.some(([q, h]) => {
        if (q.z < -3) return false
        const f = (p.z - q.z) / (13.5 - q.z)
        return f > -0.02 && Math.abs(p.x - mix(q.x, eye0.x, f)) < h * 0.36 && p.y > q.y - 0.02 && p.y < q.y + h * 1.12
      }) ||
      (() => {
        const f = flatP(p.x, p.y, p.z)
        return Math.abs(f[0] - moonR[0]) < 0.27 && Math.abs(f[1] - moonR[1]) < 0.4
      })()
    )
      flowers.splice(i, 1)
  }
  /* soft light for everything toy-like: a little of its own colour, and a warm edge */
  const soft = (m, k = 0.34, rim = 0.3) => {
    const f = m.onBeforeCompile
    m.onBeforeCompile = (q, r) => {
      f?.call(m, q, r)
      q.fragmentShader = q.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*${k.toFixed(3)}+vec3(1.,.83,.7)*pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.)*${rim.toFixed(3)};`,
      )
    }
    m.customProgramCacheKey = () => 'soft' + k + rim + (f ? f.toString().length : 0)
    return m
  }
  /* painted bark: warm brown with long flowing grain and a few swirls */
  await breathe()
  const bark = paint(512, 1024, (c, W, H) => {
    c.fillStyle = '#96614f'
    c.fillRect(0, 0, W, H)
    c.lineCap = 'round'
    const wave = (x, y) => Math.sin(((y * TAU) / H) * 2 + x * 0.02) * 16 + Math.sin(((y * TAU) / H) * 3 + x * 0.05) * 8
    for (let i = 0; i < 150; i++) {
      const x = rnd(0, W),
        y0 = rnd(0, H),
        l = rnd(160, 520),
        d = rnd() < 0.52
      c.strokeStyle = d ? `rgba(98,54,48,${rnd(0.22, 0.5)})` : `rgba(206,152,120,${rnd(0.2, 0.5)})`
      c.lineWidth = rnd(3, 11)
      for (const ox of [-W, 0, W])
        for (const oy of [0, -H]) {
          c.beginPath()
          for (let k = 0; k <= 14; k++) {
            const y = y0 + (l * k) / 14
            c.lineTo(x + ox + wave(x, y), y + oy)
          }
          c.stroke()
        }
    }
    for (let i = 0; i < 4; i++) {
      const x = rnd(80, W - 80),
        y = rnd(80, H - 80)
      c.fillStyle = '#8a5647'
      c.beginPath()
      c.ellipse(x, y, 30, 42, 0, 0, 7)
      c.fill()
      c.strokeStyle = '#cf9b7b'
      c.lineWidth = 6
      c.beginPath()
      for (let k = 0; k <= 40; k++) {
        const t = (k / 40) * TAU * 2,
          r = 30 * (1 - k / 46)
        c.lineTo(x + Math.cos(t) * r * 0.8, y + Math.sin(t) * r * 1.15)
      }
      c.stroke()
    }
  })
  bark.wrapS = bark.wrapT = T.RepeatWrapping
  const woodM = soft(wind(new T.MeshLambertMaterial({ map: bark, color: 0xdcbcb4 })), 0.19, 0.12)
  add(mergeGeometries(wood), woodM)

  /* a red sash, a bow and a lucky 福 on the trunk, upside down on purpose: 福倒了 sounds like 福到了, luck has arrived */
  {
    const red = soft(new T.MeshLambertMaterial({ color: 0xe8392a }), 0.38, 0.2),
      yel = soft(new T.MeshLambertMaterial({ color: 0xffcb4a }), 0.4, 0.2),
      a = [],
      tr = (t) => mix(0.42, 0.25, Math.pow(t, 0.8))
    const sash = (t0, t1, k) => {
      limb(
        [0, 0.34, 0.67, 1].map((u) => trunk.getPointAt(mix(t0, t1, u))),
        tr(t0) * k,
        tr(t1) * k,
        22,
        0,
      )
      return wood.pop()
    }
    add(sash(0.335, 0.4, 1.17), red)
    add(sash(0.327, 0.339, 1.2), yel)
    add(sash(0.396, 0.408, 1.2), yel)
    const o = trunk.getPointAt(0.367),
      z = o.z + tr(0.367) * 1.24
    for (const e of [-1, 1]) {
      const l = new T.SphereGeometry(1, 16, 10)
      l.scale(0.17, 0.105, 0.055)
      l.rotateZ(0.32 * e)
      l.translate(o.x + e * 0.16, o.y + 0.02, z + 0.05)
      a.push(l)
      const t = new T.SphereGeometry(1, 12, 8)
      t.scale(0.05, 0.2, 0.03)
      t.rotateZ(0.28 * e)
      t.translate(o.x + e * 0.085, o.y - 0.2, z + 0.05)
      a.push(t)
    }
    add(mergeGeometries(a), red)
    const n = add(new T.SphereGeometry(0.07, 14, 10), yel, scene, o.x, o.y, z + 0.08)
    n.scale.z = 0.7
    const f = trunk.getPointAt(0.74),
      fu = add(
        new T.PlaneGeometry(0.4, 0.4),
        soft(
          new T.MeshLambertMaterial({
            map: paint(256, 256, (c, W) => {
              c.fillStyle = '#e8392a'
              c.fillRect(0, 0, W, W)
              c.strokeStyle = '#ffcb4a'
              c.lineWidth = 12
              c.strokeRect(14, 14, W - 28, W - 28)
              c.translate(W / 2, W / 2)
              c.rotate(Math.PI * 1.25)
              c.fillStyle = '#ffd766'
              c.font = '150px "Ma Shan Zheng","Kaiti SC",serif'
              c.textAlign = 'center'
              c.textBaseline = 'middle'
              c.fillText('福', 0, 6)
            }),
          }),
          0.45,
          0,
        ),
        scene,
        f.x + 0.02,
        f.y,
        f.z + tr(0.74) * 1.5,
      )
    fu.rotation.set(-0.05, -0.12, Math.PI / 4, 'YXZ')
  }

  /* lanterns in the branches */
  await breathe()
  const lampTex = paint(512, 256, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H)
    g.addColorStop(0, '#8c1408')
    g.addColorStop(0.3, '#ee4a1c')
    g.addColorStop(0.58, '#ff9a48')
    g.addColorStop(0.85, '#dd3512')
    g.addColorStop(1, '#7a1006')
    c.fillStyle = g
    c.fillRect(0, 0, W, H)
    for (let i = 0; i < 16; i++) {
      const x = (i * W) / 16
      const s = c.createLinearGradient(x, 0, x + W / 16, 0)
      s.addColorStop(0, 'rgba(90,8,0,.75)')
      s.addColorStop(0.16, 'rgba(90,8,0,0)')
      s.addColorStop(0.84, 'rgba(90,8,0,0)')
      s.addColorStop(1, 'rgba(90,8,0,.75)')
      c.fillStyle = s
      c.fillRect(x, 0, W / 16, H)
    }
  })
  const gold = new T.MeshStandardMaterial({
      color: 0xe0a945,
      roughness: 0.45,
      metalness: 0.35,
      emissive: 0x6b3f08,
      emissiveIntensity: 0.6,
    }),
    lampM = new T.MeshBasicMaterial({ map: lampTex, color: 0xffffff }),
    swing = []
  const cord = new T.MeshBasicMaterial({ color: 0xd9ab55 })
  /* the loop goes round the twig, the knot sits under it, and the cord starts at the knot */
  const tieOn = (k, len, wide) => {
    const g = new T.Group()
    g.position.copy(k.at)
    g.userData.at = k.at.clone()
    scene.add(g)
    const R = k.r * 1.12 + 0.008
    const parts = [],
      put = (q, x, y, z) => {
        q.translate(x, y, z)
        parts.push(q.toNonIndexed())
      }
    for (const e of [-1, 1]) {
      const l = new T.TorusGeometry(R, 0.0085 * wide, 5, 14)
      l.applyQuaternion(Q.setFromUnitVectors(V(0, 0, 1), k.dir))
      put(
        l,
        ...k.dir
          .clone()
          .multiplyScalar(e * 0.009 * wide)
          .toArray(),
      )
    }
    const n = new T.SphereGeometry(0.021 * wide, 8, 6)
    n.scale(1, 1.3, 1)
    put(n, 0, -R - 0.008, 0)
    put(new T.CylinderGeometry(0.0075 * wide, 0.0075 * wide, len - R, 5), 0, -R - (len - R) / 2, 0)
    add(mergeGeometries(parts), cord, g)
    return g
  }
  LAMPS.forEach(([x, y, z, r], i) => {
    const k = hangL[i],
      drop = k.at.y - y - r * 0.88,
      g = tieOn(k, drop, 1.25),
      cy = -drop - r * 0.88,
      b = add(new T.SphereGeometry(1, 32, 20), lampM, g, 0, cy, 0)
    b.scale.set(r, r * 0.82, r)
    add(
      mergeGeometries(
        [-1, 1].map((e) => {
          const c = new T.CylinderGeometry(r * 0.42, r * 0.42, r * 0.16, 16)
          c.translate(0, cy + e * r * 0.8, 0)
          return c
        }),
      ),
      gold,
      g,
    )
    add(
      new T.CylinderGeometry(r * 0.05, r * 0.13, r * 1.1, 8),
      new T.MeshBasicMaterial({ color: 0xc4301a }),
      g,
      0,
      cy - r * 1.4,
      0,
    )
    const h = glow(0xff6a20, r * 6.5, 0.42)
    h.position.y = cy
    g.add(h)
    if (!small || i < 2) {
      const l = new T.PointLight(0xff9a50, r * 13, 6, 1.8)
      l.position.set(x, y, z + 0.2)
      scene.add(l)
    }
    swing.push({ g, p: x * 2, a: 0.035 })
  })

  let blooms
  /* blossoms: each flower is lit once, by how it faces the moon and how near a lantern it hangs */
  {
    const pos = [],
      cl = [],
      ix = []
    for (let k = 0; k < 5; k++) {
      const a = (k * TAU) / 5,
        ca = Math.cos(a),
        sa = Math.sin(a),
        b = pos.length / 3
      for (const [u, v, h, t] of [
        [0, 0.04, 0, 0],
        [-0.4, 0.5, 0.12, 0.55],
        [0.4, 0.5, 0.12, 0.55],
        [0, 0.55, 0.03, 0.5],
        [-0.24, 0.96, 0.3, 1],
        [0.24, 0.96, 0.3, 1],
      ]) {
        pos.push(u * ca - v * sa, h, u * sa + v * ca)
        cl.push(...[mix(0.78, 1, t), mix(0.2, 0.98, t), mix(0.36, 0.98, t)])
      }
      small
        ? ix.push(b, b + 1, b + 4, b, b + 4, b + 5, b, b + 5, b + 2)
        : ix.push(b, b + 1, b + 3, b, b + 3, b + 2, b + 1, b + 4, b + 3, b + 3, b + 4, b + 5, b + 3, b + 5, b + 2)
    }
    for (let i = flowers.length - 1; i > 0; i--) {
      const j = Math.floor(rnd(0, i + 1))
      ;[flowers[i], flowers[j]] = [flowers[j], flowers[i]]
    }
    const b = pos.length / 3
    pos.push(-0.13, 0.1, -0.13, 0.13, 0.1, -0.13, 0.13, 0.1, 0.13, -0.13, 0.1, 0.13)
    for (let i = 0; i < 4; i++) cl.push(1.1, 0.78, 0.25)
    ix.push(b, b + 2, b + 1, b, b + 3, b + 2)
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(cl, 3))
    g.setIndex(ix)
    const m = new T.InstancedMesh(
        g,
        wind(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })),
        flowers.length,
      ),
      dark = new T.Color('#96527a'),
      lit = new T.Color('#fff1ec'),
      warm = new T.Color('#ff9f6b')
    flowers.forEach(([p, d], i) => {
      const s = rnd(0.056, 0.105)
      Q.setFromUnitVectors(
        UP,
        d
          .clone()
          .add(V(0, 0.1, 0.55))
          .normalize(),
      )
      m.setMatrixAt(i, M.compose(p, Q, S.setScalar(s)))
      let f = 0.55 + 0.4 * d.dot(MD) + 0.25 * (n1(p.x * 1.6, p.y * 1.6, p.z * 1.6) - 0.4) + smooth(p.y, 3, 7) * 0.16
      col.copy(dark).lerp(lit, clamp(f, 0.06, 1))
      let w = 0
      for (const [x, y, z, r] of LAMPS) w += Math.max(0, 1 - Math.hypot(p.x - x, p.y - y, p.z - z) / (r * 6.5))
      col.lerp(warm, Math.min(0.72, w * 0.8))
      m.setColorAt(i, col)
    })
    m.computeBoundingSphere()
    scene.add(m)
    blooms = m
  }

  /* the twelve animals */
  await breathe()
  const animals = [],
    goats = [],
    faceT = paint(1024, 1024, (c) => paintFaces(c, 256)),
    toyM = (o) => new T.MeshLambertMaterial({ vertexColors: true, ...o }),
    faceM = soft(
      new T.MeshLambertMaterial({
        map: faceT,
        transparent: true,
        alphaTest: 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      }),
      0.34,
      0,
    )
  const zooM = soft(toyM()),
    moonM = soft(toyM({ fog: false }), 0.5, 0.25),
    moonF = soft(new T.MeshLambertMaterial({ map: faceT, transparent: true, fog: false }), 0.5, 0)
  /* the dragon's body: waves that travel down from the head */
  const longM = soft(
    ((m) => {
      m.onBeforeCompile = (q) => {
        q.uniforms.uT = uT
        q.vertexShader =
          'uniform float uT;\nvec3 bend(vec3 p,out vec2 tn){float s=max(0.,p.x-.32),e=smoothstep(0.,1.5,s),w=s*1.75-uT*1.7,y=.5*sin(w)*e+.1*s,d=.875*cos(w)*e+.1;tn=normalize(vec2(1.,d));vec2 n=vec2(-tn.y,tn.x);float k=smoothstep(.3,.7,p.x);vec3 b=vec3(.32+s*.84,.45+y,p.z+.42*sin(w*.5)*e);b.xy+=n*(p.y-.45);return mix(p,b,k);}\n' +
          q.vertexShader
            .replace(
              '#include <beginnormal_vertex>',
              '#include <beginnormal_vertex>\nvec2 tn;vec3 bent=bend(position,tn);if(position.x>.5)objectNormal.xy=tn*objectNormal.x+vec2(-tn.y,tn.x)*objectNormal.y;',
            )
            .replace('#include <begin_vertex>', 'vec3 transformed=bent;')
      }
      return m
    })(toyM({ fog: false })),
    0.42,
    0.3,
  )
  let horseS,
    horseT = 1.2,
    horseY = 0
  const kit = toys(T, mergeGeometries, small)
  const toy = (g, G, b, f) => {
      const m = new T.Group()
      add(g.body, b, m)
      add(g.face, f, m)
      G.add(m)
      return m
    },
    shade = (x, z, w) => {
      const e = add(
        new T.PlaneGeometry(w, w * 0.7),
        new T.MeshBasicMaterial({ map: glowTex, color: 0, transparent: true, opacity: 0.6, depthWrite: false }),
        scene,
        x,
        ground(x, z) + 0.05,
        z,
      )
      e.rotation.x = -Math.PI / 2
      near1(e)
      return e
    }
  kit.animals.forEach((g, i) => {
    const [p, h, ry] = DEN[i],
      G = new T.Group(),
      m = toy(g, G, i === 3 ? moonM : i === 4 ? longM : zooM, i === 3 ? moonF : faceM)
    G.position.copy(p)
    G.rotation.y = ry
    G.scale.setScalar(h)
    scene.add(G)
    if ([0, 2, 5, 6, 8, 9].includes(i)) m.children.forEach(near1)
    if (i === 4) m.children[0].frustumCulled = false
    if (i === 6) horseS = shade(p.x, p.z, h * 1.5)
    animals.push({ G, m, h, at: p.clone(), ry, hop: 0, ph: i * 1.7 })
  })
  {
    const l = add(
        new T.SphereGeometry(0.17, 18, 14),
        new T.MeshBasicMaterial({ color: 0xfff2c4, fog: false }),
        animals[4].G,
        -0.95,
        0.62,
        0.45,
      ),
      h = glow(0xffc765, 1.5, 0.55)
    l.add(h)
    h.scale.setScalar(6.5)
    animals[4].pearl = l
  }
  kit.sheep.forEach((g, i) => {
    const [x, z, k, ry] = FLOCK[i],
      G = new T.Group(),
      m = toy(g, G, zooM, faceM)
    G.position.set(x, ground(x, z) - 0.02, z)
    G.rotation.y = ry
    G.scale.setScalar(k)
    scene.add(G)
    shade(x, z, k * 1.7)
    goats.push({ G, m, hop: 0, ph: x })
  })
  /* fire sheep: a burning aura behind each one and embers climbing round it. All three share two draws, worked out on the graphics card. o = where and how big, w = how fired up (a tap sends it to 1) */
  await breathe()
  const auS = { value: 1 },
    FN = goats.length,
    auO = goats.map(() => new T.Vector4()),
    auU = { uT, o: { value: auO }, w: { value: new Float32Array(FN) }, lt: { value: new Float32Array(FN) } },
    fireMix = {
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
    }
  {
    const pos = [],
      k = [],
      idx = []
    for (let g = 0; g < FN; g++) {
      for (const [x, y] of [
        [-1, 0],
        [1, 0],
        [1, 1],
        [-1, 1],
      ]) {
        pos.push(x, y, 0)
        k.push(g)
      }
      const b = g * 4
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3)
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('k', new T.Float32BufferAttribute(k, 1))
    g.setIndex(idx)
    const m = new T.Mesh(
      g,
      new T.ShaderMaterial({
        ...fireMix,
        uniforms: auU,
        vertexShader: `uniform vec4 o[${FN}];uniform float w[${FN}],lt[${FN}];attribute float k;varying vec2 p;varying vec3 q;varying float Lt;void main(){int i=int(k+.5);vec4 O=o[i];float P=w[i];p=vec2(position.x*1.35,position.y*2.9-.25);Lt=lt[i];
    vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),b=normalize(vec3(O.x-cameraPosition.x,0.,O.z-cameraPosition.z));vec3 c=O.xyz+b*.3*O.w+r*p.x*O.w+vec3(0.,p.y*O.w,0.);
    q=vec3(k*7.3,P,max(smoothstep(2.6,7.,distance(cameraPosition,O.xyz)),smoothstep(1.02,1.12,P)));gl_Position=Lt<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(c,1.);}`,
        fragmentShader: `precision highp float;uniform float uT;varying vec2 p;varying vec3 q;varying float Lt;
    float h(vec2 a){vec3 v=fract(vec3(a.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){float t=uT*(1.+q.y*.7);vec2 C=vec2(0.,.56),R=vec2(.60,.50);
     /* flames leave the wool and bend upwards, so look for where this one started lower down */
     vec2 v=p-C;float off=max(0.,length(v/R)-1.);v.y-=off*.34;v.x*=1.+off*.32*step(0.,v.y);
     float r=length(v/R),th=atan(v.x,v.y),up=.5+.5*cos(th);
     float big=n(vec2(th*2.6+q.x,t*1.5-r*.7)),spike=n(vec2(th*6.2+q.x*2.,t*2.7-r*1.5)),fine=n(vec2(th*15.+q.x*3.,t*4.6-r*2.6));
     float len=(mix(.11,.17,q.y)+mix(.24,1.45,min(q.y,1.))*pow(up,mix(1.2,1.6,q.y))+q.y*.12)*(.30+.55*big+.75*spike*spike+.22*fine)*(.15+.85*Lt);
     float x=(r-1.)/max(len,.02);/* 0 at the wool, 1 at the tip */
     float A=smoothstep(1.,.55,x)*step(.0,1.-x),heat=1.-clamp(x,0.,1.);
     vec3 c=mix(vec3(.95,.13,.015),vec3(1.,.36,.03),smoothstep(.0,.45,heat));c=mix(c,vec3(1.,.66,.10),smoothstep(.38,.80,heat+fine*.18));c=mix(c,vec3(1.,.90,.42),smoothstep(.74,1.05,heat+q.y*.22));
     float glow=exp(-max(0.,r-1.)*(3.4-q.y*1.2))*mix(.26,.5,q.y);/* soft light round the flames */
     A*=mix(.84,.94,q.y)*smoothstep(-.12,.2,p.y)*smoothstep(2.6,1.9,p.y);glow*=smoothstep(-.25,.25,p.y)*(1.-A)*smoothstep(1.35,.9,abs(p.x))*smoothstep(2.6,2.,p.y);
     gl_FragColor=vec4(c*A+vec3(1.,.34,.05)*glow,A*.96+glow*.45)*q.z*smoothstep(0.,.35,Lt);}`,
      }),
    )
    m.frustumCulled = false
    m.renderOrder = 2
    scene.add(near1(m))
    /* embers: soft licks close to the wool, and small bright sparks that go higher */
    const E = small ? 46 : 84,
      ep = [],
      er = []
    for (let f = 0; f < FN; f++)
      for (let e = 0; e < E; e++) {
        ep.push(f, e % 3 === 0 ? 1 : 0, rnd())
        er.push(rnd(), rnd(), rnd(), rnd())
      }
    const eg = new T.BufferGeometry()
    eg.setAttribute('position', new T.Float32BufferAttribute(ep, 3))
    eg.setAttribute('r', new T.Float32BufferAttribute(er, 4))
    const em = new T.Points(
      eg,
      new T.ShaderMaterial({
        ...fireMix,
        uniforms: { ...auU, uS: auS },
        vertexShader: `uniform vec4 o[${FN}];uniform float w[${FN}],lt[${FN}],uT,uS;attribute vec4 r;varying vec4 c;varying float K;void main(){int i=int(position.x+.5);vec4 O=o[i];float P=w[i],s=position.y;K=s;
    float l=fract(uT*(s>.5?.34+.3*r.y:.62+.45*r.y)+r.x),a=r.z*6.283+uT*(.35+.5*r.w)*(s>.5?1.:.5),R=(.66+.14*r.w+P*.22)*(1.-(s>.5?.15:.5)*l);
    vec3 p=vec3(cos(a)*R,.12+(s>.5?1.75+r.w*.7:1.05+r.w*.35)*l*(1.+P*.4)+.25*r.w*(1.-l),sin(a)*R*.85);p.x+=sin(uT*3.+r.x*40.)*.07*l;p=O.xyz+p*O.w;
    float f=smoothstep(0.,.12,l)*smoothstep(1.,s>.5?.55:.3,l),near=smoothstep(2.6,7.,distance(cameraPosition,O.xyz));
    vec3 k=s>.5?mix(vec3(1.25,.72,.16),vec3(1.,.20,.02),l):mix(vec3(1.,.50,.06),vec3(.95,.14,.02),smoothstep(.1,.8,l));c=vec4(k,f*(s>.5?1.:.6)*near*mix(1.,s>.5?.7:.12,smoothstep(-.1,.45,sin(a)))*(s>.5?mix(step(.72,r.w),1.,lt[i]):lt[i]));
    vec4 mv=viewMatrix*vec4(p,1.);gl_Position=c.a<.004?vec4(2.,2.,2.,1.):projectionMatrix*mv;gl_PointSize=max(s>.5?2.:1.,uS*O.w*(s>.5?.034+.034*r.y*r.y:.26*(1.-.6*l))*(1.+P*.3)/-mv.z);}`,
        fragmentShader:
          'varying vec4 c;varying float K;void main(){vec2 u=(gl_PointCoord-.5)*2.;if(K<.5)u.x*=1.+.7*(1.-gl_PointCoord.y);float d=length(u),a=c.a*(K>.5?smoothstep(1.,.25,d):pow(max(0.,1.-d),1.4));gl_FragColor=vec4(c.rgb*a,a*(K>.5?.9:.6));}',
      }),
    )
    em.frustumCulled = false
    em.renderOrder = 3
    scene.add(near1(em))
  }

  /* sky lanterns: paper bags of warm air, drifting up from beyond the river */
  await breathe()
  const SKYN = small ? 13 : 20,
    skyL = [],
    skyTex = paint(512, 256, (c, W, H) => {
      const g = c.createLinearGradient(0, 0, 0, H)
      g.addColorStop(0, '#b8380f')
      g.addColorStop(0.35, '#ee7a24')
      g.addColorStop(0.75, '#ffc45e')
      g.addColorStop(1, '#fff0b4')
      c.fillStyle = g
      c.fillRect(0, 0, W, H)
      c.strokeStyle = 'rgba(120,40,6,.35)'
      c.lineWidth = 3
      for (let i = 0; i < 8; i++) {
        c.beginPath()
        c.moveTo((i * W) / 8, 0)
        c.lineTo((i * W) / 8, H)
        c.stroke()
      }
      c.fillStyle = 'rgba(120,20,4,.8)'
      c.font = '104px "Ma Shan Zheng","Kaiti SC",serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      for (let i = 0; i < 4; i++) c.fillText('福', (W * (i + 0.5)) / 4, H * 0.56)
    })
  const bag = new T.LatheGeometry(
      [
        [0.0, 1],
        [0.2, 0.99],
        [0.36, 0.93],
        [0.44, 0.8],
        [0.45, 0.62],
        [0.4, 0.34],
        [0.31, 0.04],
        [0.29, 0],
      ]
        .map(([x, y]) => new T.Vector2(x, y - 0.5))
        .reverse(),
      20,
    ),
    tinted = (g, h) => {
      const n = g.attributes.position.count,
        a = new Float32Array(n * 3)
      col.set(h)
      for (let k = 0; k < n; k++) a.set([col.r, col.g, col.b], k * 3)
      g.setAttribute('color', new T.BufferAttribute(a, 3))
      return g
    }
  const rim = new T.TorusGeometry(0.29, 0.014, 5, 20)
  rim.rotateX(Math.PI / 2)
  rim.translate(0, -0.5, 0)
  const wick = new T.SphereGeometry(0.07, 8, 6)
  wick.scale(1, 1.6, 1)
  wick.translate(0, -0.44, 0)
  const bagI = new T.InstancedMesh(bag, new T.MeshBasicMaterial({ map: skyTex, side: T.DoubleSide, fog: false }), SKYN),
    rimI = new T.InstancedMesh(
      mergeGeometries([tinted(rim, '#6b2a10'), tinted(wick, '#fff6cf')]),
      new T.MeshBasicMaterial({ vertexColors: true, fog: false }),
      SKYN,
    )
  bagI.frustumCulled = rimI.frustumCulled = false
  scene.add(bagI, rimI)
  for (let i = 0; i < SKYN; i++) {
    const h = glow(0xff9a3c, 1, 0.34)
    scene.add(h)
    skyL.push({
      h,
      p: V(0, 0, 0),
      u: -1 + 1.72 * ((i * 0.618 + 0.12) % 1),
      z: -17 - 20 * ((i * 0.382 + 0.2) % 1),
      k: (i * 0.7548 + 0.1) % 1,
      s: rnd(0.75, 1.1),
      ph: rnd(0, 6),
    })
  }
  function fly(t) {
    const tan = Math.tan((17.5 * Math.PI) / 180)
    skyL.forEach((l, i) => {
      const d = home.p.z - l.z,
        top = home.l.y + d * tan + 1.6,
        k = (l.k + t * 0.0075 * (0.8 + l.s * 0.4)) % 1,
        y = mix(1.4, top, k),
        z = l.s * 1.25 * smooth(k, 0, 0.07) * mix(1.05, 0.42, k)
      l.p.set(
        home.p.x + l.u * d * tan * Math.max(0.55, cam.aspect) * 0.98 + Math.sin(t * 0.16 + l.ph) * 0.7 + k * 1.2,
        y,
        l.z,
      )
      M.compose(
        l.p,
        Q.setFromEuler(E.set(Math.sin(t * 0.5 + l.ph) * 0.07, l.ph + t * 0.08, Math.cos(t * 0.43 + l.ph) * 0.07)),
        S.setScalar(z),
      )
      bagI.setMatrixAt(i, M)
      rimI.setMatrixAt(i, M)
      l.h.position.copy(l.p)
      l.h.scale.setScalar(Math.max(0.001, z * 3.1))
    })
    bagI.instanceMatrix.needsUpdate = rimI.instanceMatrix.needsUpdate = true
  }

  /* petals across the whole screen, moved on the graphics card */
  const uF = { value: 0 },
    uG = { value: 0 },
    uC = { value: V(0, 0, 0) }
  {
    const n = small ? 260 : 520,
      g = new T.BufferGeometry()
    g.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [0, -0.5, 0, -0.36, 0.1, 0.1, 0.36, 0.1, 0.1, 0, 0.1, -0.04, -0.17, 0.5, 0.02, 0.17, 0.5, 0.02],
        3,
      ),
    )
    g.setIndex([0, 3, 1, 0, 2, 3, 1, 3, 4, 3, 5, 4, 3, 2, 5])
    const m = new T.InstancedMesh(
        g,
        new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true, opacity: 0.94, fog: false }),
        n,
      ),
      r = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) {
      r.set([rnd(), rnd(), rnd(), rnd()], i * 4)
      m.setMatrixAt(i, M.identity())
      m.setColorAt(i, col.set(['#ffd7dc', '#f7aebc', '#fff1ee', '#e98aa0'][i % 4]))
    }
    g.setAttribute('r', new T.InstancedBufferAttribute(r, 4))
    m.material.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uT, uF, uG, uC })
      s.vertexShader =
        'attribute vec4 r;uniform float uT,uF,uG;uniform vec3 uC;\nmat3 R(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `float sp=.6+r.w*.8;vec3 box=vec3(24.,13.,19.);vec3 q=r.xyz*box+vec3(-uF*sp*1.5,-uT*.42*sp,uF*.22*sp);q.x+=sin(uT*.9*sp+r.w*40.)*.35;q.y+=sin(uT*.7+r.z*30.)*.22+uG*sin(uT*3.+r.x*20.)*.5;q=mod(q,box)-box*.5;q+=vec3(uC.x,uC.y+1.,uC.z-6.);q.y=max(q.y,.03);
   float z=uC.z-q.z;vec3 transformed=R(vec3(uT*sp*1.6+r.x*6.,r.y*6.+uT*.5,uT*sp+r.z*6.))*position*(.085+.05*r.w)*smoothstep(.9,2.4,z)+q;`,
        )
    }
    m.frustumCulled = false
    scene.add(near1(m))
  }
  /* petals resting on the water */
  {
    const n = 170,
      g = new T.CircleGeometry(1, 7)
    g.rotateX(-Math.PI / 2)
    g.scale(1, 1, 0.62)
    const m = new T.InstancedMesh(g, new T.MeshBasicMaterial({ color: 0xf3b7c3 }), n)
    for (let i = 0; i < n; i++) {
      const z = rnd(-9, 8),
        x = shore(z) - 0.15 - Math.pow(rnd(), 1.8) * 8
      m.setMatrixAt(
        i,
        M.compose(P.set(x, 0.012, z), Q.setFromEuler(E.set(0, rnd(0, 6), 0)), S.setScalar(rnd(0.025, 0.05))),
      )
      m.setColorAt(i, col.setScalar(rnd(0.45, 0.95)))
    }
    scene.add(near1(m))
  }

  /* fireworks: every spark is worked out on the graphics card, one draw for all of them */
  await breathe()
  const MIR = 0.5,
    mirP = V(99, 0, 0)
  let mirN = 0
  const FW = 8,
    fwO = Array.from({ length: FW }, () => new T.Vector4(0, 0, 0, -99)),
    fwC = Array.from({ length: FW }, () => new T.Vector4(1, 1, 1, 1)),
    fwK = new Float32Array(FW),
    fwU = { uT, uS: { value: 1 }, uP: { value: 1 }, o: { value: fwO }, c: { value: fwC }, k: { value: fwK } },
    FCOL = ['#ffc34d', '#ff5a3c', '#ff8fb8', '#7fe3b4', '#ffe9b0', '#ff9d3a'],
    shots = [],
    rise = []
  let fi = 0,
    nextFw = 1.6
  {
    const D = small ? 72 : 110,
      LAG = 6,
      pos = [],
      b = []
    for (let f = 0; f < FW; f++) {
      pos.push(0, 0, 0)
      b.push(f, -1, 0)
      for (let d = 0; d < D; d++) {
        const y = 1 - (2 * (d + 0.5)) / D,
          r = Math.sqrt(1 - y * y),
          a = d * 2.39996,
          v = rnd(0.86, 1.06),
          e = rnd()
        for (let l = 0; l < LAG; l++) {
          pos.push(Math.cos(a) * r * v, y * v, Math.sin(a) * r * v)
          b.push(f, l, e)
        }
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('b', new T.Float32BufferAttribute(b, 3))
    const m = new T.Points(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        fog: false,
        uniforms: fwU,
        vertexShader: `uniform float uT,uS,uP;uniform vec4 o[${FW}],c[${FW}];uniform float k[${FW}];attribute vec3 b;varying vec4 q;varying float soft;
    void main(){int i=int(b.x+.5);vec4 O=o[i],C=c[i];float K=k[i],t=uT-O.w-max(0.,b.y)*(K>1.5?.062:.05);vec3 p=O.xyz;float a=0.,s=.5;soft=0.;vec3 col=C.rgb;
     if(b.y<-.5){float e=t-1.;soft=1.;s=C.w*1.9;a=e<0.?0.:exp(-e*3.6)*(uP<.8?.07:.13);}
     else if(t<1.){float e=clamp(t,0.,1.);p.y-=(1.-e)*(1.-e)*11.;p.x+=sin(e*9.+b.y)*.06;a=(b.z<.05&&t>0.)?.5*(1.-b.y/6.)*smoothstep(1.,.8,e):0.;col=vec3(1.,.72,.36);s=.32;}
     else{float e=t-1.;vec3 d=position;if(K>.5&&K<1.5){d=normalize(vec3(d.x,d.y*.08,d.z));float A=.5+O.x;d=vec3(d.x*cos(A)-d.y*sin(A),d.x*sin(A)*.8+d.y*cos(A)+d.z*.45,d.z);}
      p+=d*C.w*(1.-exp(-e*2.5));p.y-=(K>1.5?1.5:.8)*e*e;float life=(K>1.5?2.9:2.1)-b.z*.6;a=smoothstep(life,life*.35,e)*pow(1.-b.y/6.,1.6);a*=mix(1.,.35+.65*step(.5,fract(sin(b.z*91.+floor(uT*14.))*47.)),smoothstep(.9,1.7,e));col=mix(vec3(1.,.93,.76),b.z>.72?vec3(1.,.8,.38):col,smoothstep(0.,.22,e));s=mix(.6,.34,smoothstep(0.,1.8,e))*uP;}
     q=vec4(col*mix(1.05,1.55,smoothstep(.55,1.,uP)),a);vec4 mv=viewMatrix*vec4(p,1.);gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*mv;gl_PointSize=min(900.,uS*s/-mv.z);}`,
        fragmentShader:
          'varying vec4 q;varying float soft;void main(){float r=length(gl_PointCoord-.5)*2.;float a=soft>.5?pow(max(0.,1.-r),2.):smoothstep(1.,.15,r);gl_FragColor=vec4(q.rgb,q.a*a);}',
      }),
    )
    m.frustumCulled = false
    m.renderOrder = -5
    scene.add(m)
  }
  /* x and y are where it opens, over the middle hills */
  await breathe()
  const FZ = -40,
    fire = (x, y, delay = 0, vol = 0.25, size = 1) => {
      if (still) return
      const i = fi++ % FW,
        wide = smooth(W / H, 0.6, 1.3)
      fwO[i].set(x, y, FZ + Math.random() * 4, uT.value + delay)
      col.set(FCOL[Math.floor(Math.random() * FCOL.length)])
      const kind = Math.random()
      fwK[i] = kind < 0.62 ? 0 : kind < 0.8 ? 1 : 2
      if (fwK[i] === 2) col.set('#ffbe55')
      fwC[i].set(col.r, col.g, col.b, (4.4 + Math.random() * 1.8 + wide * 1.6) * size)
      shots.push([uT.value + delay + 1, vol, fwK[i] === 2])
      if (delay > -0.1) rise.push([uT.value + delay + 0.05, vol])
    }
  const skyFire = (delay, vol, low) => {
    const d = home.p.z - FZ,
      h = d * Math.tan((17.5 * Math.PI) / 180),
      u = -0.92 + Math.random() * 1.5
    fire(
      home.p.x + u * h * cam.aspect,
      low ? 4 + Math.random() * 8 : home.l.y + h * (0.3 + Math.random() * 0.5),
      delay,
      vol,
    )
  }

  /* water: a real mirror, bent by waves and by whatever lands in it */
  const RN = 6,
    rip = Array.from({ length: RN }, () => new T.Vector4(0, 0, 99, 0))
  let ri = 0
  const water = new Reflector(new T.PlaneGeometry(260, 130), {
    textureWidth: 512,
    textureHeight: 512,
    clipBias: 0.002,
    multisample: 0,
    shader: {
      name: 'River',
      uniforms: {
        color: { value: null },
        tDiffuse: { value: null },
        textureMatrix: { value: null },
        time: uT,
        rip: { value: rip },
      },
      vertexShader:
        'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D tDiffuse;uniform float time;uniform vec4 rip[6];varying vec4 u;varying vec3 w;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   float hgt(vec2 p){return n(p*vec2(.7,2.1)+vec2(time*.16,time*.22))+.5*n(p*vec2(1.6,4.6)-vec2(time*.2,time*.13))+.25*n(p*vec2(3.6,9.)+time*.3);}
   void main(){float far=clamp((6.-w.z)/50.,0.,1.);vec2 e=vec2(.05,0.);float b=hgt(w.xz);vec2 d=vec2(hgt(w.xz+e.xy)-b,hgt(w.xz+e.yx)-b)*mix(.085,.03,far);float ring=0.;
    for(int i=0;i<6;i++){vec2 q=w.xz-rip[i].xy;float r=length(q),t=rip[i].z,k=rip[i].w*exp(-t*.85)*smoothstep(.62,0.,abs(r-t*.8)),s=sin((r-t*.8)*17.);d+=q/max(r,.05)*s*k*.03;ring+=max(0.,s)*k;}
    vec2 p=u.xy/u.w;vec3 c=texture2D(tDiffuse,p+d*vec2(.5,1.)).rgb*.55+texture2D(tDiffuse,p+d*vec2(.9,1.9)).rgb*.45;
    c=c*mix(vec3(.62,.72,.74),vec3(.9,.95,.95),far)+vec3(.004,.030,.040)*(1.-far)+vec3(1.,.92,.72)*ring*.17;c=mix(c,vec3(.12,.34,.38),smoothstep(.35,1.,far)*.55);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
    },
  })
  water.rotation.x = -Math.PI / 2
  water.position.set(0, 0, -52)
  scene.add(water)
  water.material.uniforms.rip.value = rip
  water.material.uniforms.time = uT
  {
    const mirror = water.onBeforeRender
    water.onBeforeRender = (r, sc, c) => {
      if (mirN++ % (q > 2 ? 3 : 2) && mirP.distanceTo(cam.position) < 0.35) return
      mirP.copy(cam.position)
      const n = blooms.count,
        ps = fwU.uS.value
      blooms.count = Math.round(n * (small ? 0.3 : 0.5))
      fwU.uS.value = ps * MIR
      mirror.call(water, r, sc, c)
      blooms.count = n
      fwU.uS.value = ps
    }
  }
  await breathe()
  const ripple = (x, z, a = 1) => rip[(ri = (ri + 1) % RN)].set(x, z, 0, a)

  /* mandarins */
  const peel = paint(
    256,
    256,
    (c, W) => {
      c.fillStyle = '#999'
      c.fillRect(0, 0, W, W)
      for (let i = 0; i < 1500; i++) {
        c.fillStyle = `rgba(40,40,40,${rnd(0.2, 0.6)})`
        c.beginPath()
        c.arc(rnd(0, W), rnd(0, W), rnd(1, 2.6), 0, 7)
        c.fill()
      }
    },
    { data: 1 },
  )
  peel.wrapS = peel.wrapT = T.RepeatWrapping
  peel.repeat.set(2, 1.4)
  const fruit = (a, b) => {
      const g = new T.SphereGeometry(1, a, b)
      const p = g.attributes.position
      for (let i = 0; i < p.count; i++) {
        P.fromBufferAttribute(p, i)
        const a = Math.atan2(P.z, P.x),
          t = Math.abs(P.y)
        P.y *= 0.8
        P.multiplyScalar(1 + 0.018 * Math.cos(a * 9) * (1 - t))
        if (P.y > 0.55) P.y -= (P.y - 0.55) * 0.55
        p.setXYZ(i, P.x, P.y, P.z)
      }
      g.computeVertexNormals()
      return g
    },
    fg = fruit(40, 30),
    fl = fruit(24, 16)
  const skin = new T.MeshStandardMaterial({
      color: 0xff7a12,
      roughness: 0.42,
      bumpMap: peel,
      bumpScale: 1.6,
      emissive: 0xb33a00,
      emissiveIntensity: 0.42,
    }),
    leafM = new T.MeshStandardMaterial({ color: 0x2f8f5a, side: T.DoubleSide, emissive: 0x0c3a22 }),
    stem = new T.MeshStandardMaterial({ color: 0x5c3a17 })
  const lg = new T.SphereGeometry(1, 12, 8)
  lg.scale(0.42, 0.03, 0.2)
  lg.translate(0.42, 0, 0)
  const mandarin = (r) => {
    const g = new T.Group()
    add(fg, skin, g)
    add(new T.CylinderGeometry(0.045, 0.06, 0.2, 7), stem, g, 0, 0.72, 0)
    const l = add(lg, leafM, g, 0.02, 0.78, 0)
    l.rotation.set(0.2, 0.5, 0.32)
    g.scale.setScalar(r)
    scene.add(g)
    return g
  }
  /* a wish is a red packet with a small mandarin tied under it. All of them together take five draws */
  await breathe()
  const CW = 0.4,
    CH = 0.58,
    FR = 0.1,
    cardTex = paint(1024, 1536, (c) => {
      c.fillStyle = '#7d1a12'
      c.fillRect(0, 0, 1024, 1536)
      PACKETS.forEach((_, i) => {
        c.save()
        c.translate((i % 4) * 256 + 4, Math.floor(i / 4) * 384 + 4)
        drawPacket(c, 248, 361, i)
        c.restore()
      })
    })
  const cardG = (cell) => {
    const g = new T.BoxGeometry(CW, CH, 0.022),
      u = g.attributes.uv,
      x = (cell % 4) * 256,
      y = Math.floor(cell / 4) * 384
    for (let k = 0; k < 24; k++)
      k < 16
        ? u.setXY(k, (x + 60) / 1024, 1 - (y + 378) / 1536)
        : u.setXY(k, (x + 4 + u.getX(k) * 248) / 1024, 1 - (y + 4 + (1 - u.getY(k)) * 361) / 1536)
    g.clearGroups()
    return g
  }
  const cardM = new T.MeshBasicMaterial({ map: cardTex }),
    cardIM = new T.MeshBasicMaterial({ map: cardTex })
  cardIM.onBeforeCompile = (q) => {
    q.vertexShader =
      'attribute vec2 cell;\n' + q.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv+=cell;')
  }
  const leafG = (() => {
      const l = lg.clone()
      l.applyMatrix4(M.compose(P.set(0.02, 0.78, 0), Q.setFromEuler(E.set(0.2, 0.5, 0.32)), S.setScalar(1)))
      const c = new T.CylinderGeometry(0.045, 0.06, 0.2, 7)
      c.translate(0, 0.72, 0)
      return mergeGeometries([tinted(l, '#2f8f5a'), tinted(c, '#5c3a17')])
    })(),
    lineG = new T.CylinderGeometry(0.0075, 0.0075, 1, 5)
  lineG.translate(0, -0.5, 0)
  const loopG = (() => {
      const a = []
      for (const e of [-1, 1]) {
        const l = new T.TorusGeometry(1, 0.26, 5, 12)
        l.translate(0, 0, e * 0.27)
        a.push(l)
      }
      return mergeGeometries(a)
    })(),
    HN = CAP + 3,
    inst = (g, m) => {
      const o = new T.InstancedMesh(g, m, HN)
      o.count = 0
      o.frustumCulled = false
      scene.add(o)
      return o
    }
  const cg = cardG(0),
    cells = new T.InstancedBufferAttribute(new Float32Array(HN * 2), 2)
  cg.setAttribute('cell', cells)
  const cardI = inst(cg, cardIM),
    lineI = inst(lineG, cord),
    loopI = inst(loopG, cord),
    bodyI = inst(small ? fruit(11, 8) : fruit(16, 11), skin),
    leafI = inst(leafG, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
  near1(lineI)
  near1(loopI)
  near1(leafI)
  const hash = (q) => {
    let h = 2166136261
    for (const c of String(q)) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
    return h >>> 0
  }
  /* fill the tree evenly: each next hook is the one furthest from those before it */
  await breathe()
  const mid = (i, x = tall ? 2.6 : 2.5, y = 4.1) => Math.hypot(slots[i][0] - x, slots[i][1] - y),
    order = [slots.reduce((b, _, i) => (mid(i) < mid(b) ? i : b), 0)]
  while (order.length < slots.length) {
    let b = -1,
      bd = -1
    slots.forEach((q, i) => {
      if (order.includes(i)) return
      const d =
        Math.min(...order.map((o) => Math.hypot(slots[o][0] - q[0], slots[o][1] - q[1]))) -
        (tall ? mid(i) * 0.45 : Math.max(0, Math.abs(q[0] - 2.9) - 1.6) * 0.7)
      if (d > bd) {
        bd = d
        b = i
      }
    })
    order.push(b)
  }
  const FULL = Math.min(CAP, slots.length - 2),
    hung = [],
    freeHook = () => order.find((h) => !hung.some((f) => f.h === h))
  function hang(w, h, fresh) {
    while (hung.length >= FULL || h == null) {
      const k = hung.findIndex((f) => f !== focus)
      hung.splice(k, 1)
      h ??= freeHook()
    }
    const f = { w, h, age: fresh ? 0 : 9, ph: rnd(0, 6), kick: fresh ? 1 : 0, cell: designOf(w), p: V(0, 0, 0) }
    hung.push(f)
    return f
  }
  /* petals knocked loose when a packet catches */
  const drops = near1(
      new T.InstancedMesh(
        ((g) => (g.scale(1, 0.2, 0.7), g))(new T.SphereGeometry(1, 6, 4)),
        new T.MeshBasicMaterial({ color: 0xffc4d2 }),
        80,
      ),
    ),
    dp = []
  drops.frustumCulled = false
  drops.count = 0
  scene.add(drops)
  const burst = (p, n) => {
    for (let i = 0; i < n && dp.length < 80; i++)
      dp.push({
        p: p.clone().add(V(rnd(-0.2, 0.2), rnd(-0.1, 0.2), rnd(-0.1, 0.3))),
        v: V(rnd(-1.3, 1.3), rnd(-0.2, 1.7), rnd(-0.4, 1.4)),
        r: rnd(0.02, 0.045),
        a: rnd(0, 6),
        t: rnd(2, 4),
      })
  }

  /* camera: home view, and a close view of whatever you're looking at */
  let W = 1,
    H = 1,
    seq = null,
    aim = 0
  const home = { p: V(0, 0, 0), l: V(0, 0, 0) },
    cp = V(0, 0, 0),
    cl = V(0, 0, 0),
    near = { p: V(0, 0, 0), l: V(0, 0, 0) },
    ptr = { x: 0, y: 0, tx: 0, ty: 0 }
  let composer, bloom
  /* edge smoothing. A phone that can't do it gets the same picture without */
  let smooth4 = mem.get('cny-smooth', 1)
  function sizeUp() {
    gl.setPixelRatio(ratio)
    gl.setSize(W, H, false)
    const smp = !smooth4 || q > (small ? 2 : 1) ? 0 : small ? 2 : devicePixelRatio > 1.4 ? 2 : 4
    if (!composer || composer.smp !== smp) {
      composer?.renderTarget1.dispose()
      composer?.renderTarget2.dispose()
      composer = new EffectComposer(gl, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: smp }))
      composer.smp = smp
      composer.addPass(new RenderPass(scene, cam))
      bloom ??= new UnrealBloomPass(new T.Vector2(4, 4), 0.42, 0.55, 0.82)
      composer.addPass(bloom)
      composer.addPass(new OutputPass())
    }
    bloom.enabled = q < 3
    composer.setPixelRatio(ratio)
    composer.setSize(W, H)
    bloom.setSize(W * ratio * 0.5, H * ratio * 0.5)
    water
      .getRenderTarget()
      .setSize(Math.round(Math.min(900, W * ratio * MIR)), Math.round(Math.min(900, H * ratio * MIR)))
    auS.value = fwU.uS.value = (H * ratio) / (2 * Math.tan((17.5 * Math.PI) / 180))
    fwU.uP.value = mix(0.58, 1, smooth(W / H, 0.6, 1.3))
    mirN = 0
  }
  function fit() {
    W = stage.clientWidth || 1
    H = stage.clientHeight || 1
    const a = W / H,
      tan = Math.tan((17.5 * Math.PI) / 180),
      d = mix(17, 13.4, smooth(a, 0.6, 1.3)),
      half = d * tan * a
    cam.aspect = a
    home.p.set(4.35 - 0.5 * half, mix(3.5, 2.45, smooth(a, 0.6, 1.3)), d)
    home.l.set(home.p.x, mix(3.62, 3.3, smooth(a, 0.6, 1.3)), 0)
    sizeUp()
    const wide = smooth(a, 0.6, 1.3),
      sx = mix(-0.5, -0.27, wide),
      sy = mix(0.3, 0.37, wide),
      mz = 100
    cam.position.copy(home.p)
    cam.lookAt(home.l)
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    P.set(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize()
    moonAt.copy(P)
    moon.position.copy(cam.position).addScaledVector(P, mz)
    const r = mz * tan * Math.min(0.2, a * 0.34)
    moon.scale.setScalar(r)
    halo.position.copy(moon.position)
    halo.scale.setScalar(r * 5.4)
    moon.lookAt(cam.position)
    {
      const a = animals[3],
        k = 0.62
      a.at.copy(cam.position).addScaledVector(P, mz * k)
      a.h = r * k * 0.66
      a.at.y += r * k * (H > W * 1.25 ? 0.16 : 0.78)
      a.at.x -= r * k * (H > W * 1.25 ? 0.62 : 0.42)
      a.G.scale.setScalar(a.h)
    }
    sky.material.uniforms.m.value.copy(P)
    sky.position.set(home.p.x, 0, 0)
    for (const R of RANGE) {
      const dist = home.p.z - R.z,
        ww = dist * tan * a * 2 * 1.15 + 17,
        hh = R.h * 1.25 * mix(0.55, 1, wide),
        k = Math.min(3000 / ww, gl.capabilities.maxTextureSize / ww, ((H * ratio) / (dist * tan * 2)) * 1.1)
      R.m.material.map = hills(R, ww, hh, R.h * mix(0.55, 1, wide), k)
      R.m.material.needsUpdate = true
      R.m.scale.set(ww, hh, 1)
      R.m.position.set(home.p.x, hh / 2 - 0.25, R.z)
      R.f.scale.set(ww, R.z < -40 ? R.h * 0.62 : R.h * 0.8, 1)
      R.f.position.set(home.p.x, R.z < -40 ? home.p.y + 0.1 : R.h * 0.16, R.z + 1)
    }
  }
  /* phones may wipe the graphics memory in the background: paint the hills again on return */
  gl.domElement.addEventListener('webglcontextrestored', () => setTimeout(fit, 0))
  let W0 = 0,
    H0 = 0
  new ResizeObserver(() => {
    if (stage.clientWidth === W0 && Math.abs(stage.clientHeight - H0) < 2) return
    W0 = stage.clientWidth
    H0 = stage.clientHeight
    fit()
    if (!run) draw(0)
  }).observe(stage)

  const hand = (o) => o.set(0, -0.37, -2.7).applyQuaternion(cam.quaternion).add(cam.position)
  /* a throw has three parts: hold (yours to drag and flick), fly, done */
  let focus = null,
    visit = -1,
    zoomAt = 0
  const goal = { p: V(0, 0, 0), l: V(0, 0, 0) },
    wideK = () => smooth(W / H, 0.6, 1.3)
  const jump = () => {
    if (aim < 0.02 || still) {
      near.p.copy(goal.p)
      near.l.copy(goal.l)
    }
    if (still) aim = 1
  }
  const treeView = () => {
    const k = wideK()
    goal.p.set(2.85, mix(2.7, 2.2, k), mix(14.3, 10.6, k))
    goal.l.set(2.85, mix(4.35, 3.95, k), 0)
  }
  const hookView = (h) => {
    const p = hangP[h].k.at,
      k = wideK()
    goal.p.set(p.x + 0.35, p.y - 0.75, p.z + mix(4.5, 3.7, k))
    goal.l.set(p.x + 0.02, p.y - 0.5, p.z)
  }
  const bundle = (cell) => {
    const g = new T.Group(),
      o = new T.Group()
    g.add(o)
    add(cardG(cell), cardM, o, 0, -0.12 - CH / 2, 0)
    const l = add(lineG, cord, o)
    l.scale.y = 0.12
    const f = add(fg, skin, o, 0, -0.12 - CH - FR * 0.86, 0)
    f.scale.setScalar(FR)
    const e = add(leafG, leafI.material, o, 0, -0.12 - CH - FR * 0.86, 0)
    e.scale.setScalar(FR)
    o.position.y = 0.46
    g.userData.o = o
    scene.add(g)
    return g
  }
  function hold(w, cb) {
    drop()
    blur()
    leave()
    treeView()
    jump()
    document.body.classList.add('throwing', 'holding')
    seq = { w, cb, phase: 'hold', t: 0, m: bundle(designOf(w)), drag: null, from: V(0, 0, 0), to: V(0, 0, 0) }
  }
  function drop() {
    if (!seq) return
    if (seq.phase !== 'done') scene.remove(seq.m)
    seq = null
    document.body.classList.remove('throwing', 'holding')
  }
  /* vx, vy: screen heights a second, up is positive. The flick points at a spot, and the packet catches the nearest free twig */
  function flick(vx, vy) {
    const s = seq
    if (!s || s.phase !== 'hold') return
    if (vy < 0.4) {
      s.drag = null
      say(word('Flick it upwards, a bit faster.', '往上甩，再快一点。'), 1800)
      return
    }
    const sp = Math.hypot(vx, vy),
      reach = H * mix(0.2, 0.72, clamp((sp - 0.4) / 2.4, 0, 1)),
      scr = (q) => {
        P.copy(q).project(cam)
        return [((P.x + 1) / 2) * W, ((1 - P.y) / 2) * H]
      },
      a = scr(s.m.position),
      tx = a[0] + (vx / sp) * reach,
      ty = a[1] - (vy / sp) * reach
    let best = null,
      bd = 1e9
    slots.forEach((_, h) => {
      if (hung.some((f) => f.h === h)) return
      const q = scr(hangP[h].k.at),
        off = Math.max(0, W * 0.09 - q[0], q[0] - W * 0.91) * 3,
        d = Math.hypot(q[0] - tx, q[1] - ty) + off
      if (d < bd) {
        bd = d
        best = h
      }
    })
    s.h = best
    s.from.copy(s.m.position)
    s.to.copy(hangP[best].k.at)
    s.phase = 'fly'
    s.t = 0
    s.dur = 0.95 + clamp(1.9 - sp, 0, 1.2) * 0.25
    s.side = vx / sp
    say('')
    document.body.classList.remove('holding')
    s.saved = s.cb()
    sfx.whoosh()
    hookView(best)
  }
  const fire1 = (n) => {
    for (let i = 0; i < n; i++) skyFire(0.2 + (i * 4.3) / n, 0.75, i < n * 0.6)
    nextFw = uT.value + 9
  }
  function look(id, w) {
    zoomAt = performance.now()
    drop()
    leave()
    let f = hung.find((q) => q.w.id === id)
    if (!f) f = hang(w, freeHook(), false)
    focus = f
    hookView(f.h)
    jump()
    openNote(f.w, still ? 0 : 650)
    document.body.classList.add('reading')
    f.kick = 0.35
    f.age = 0
  }
  function blur() {
    if (!focus) return
    focus = null
    note.hide()
    document.body.classList.remove('reading')
  }
  function see(i) {
    zoomAt = performance.now()
    drop()
    blur()
    visit = i
    animals[i].hop = 1
    watch()
    jump()
    document.body.classList.add('finding')
  }
  function watch() {
    const a = animals[visit],
      k = wideK(),
      d = a.h * mix(6.4, 4.6, k) * (visit === 4 ? 1.45 : 1)
    P.copy(home.p).sub(a.G.position).normalize()
    goal.p.copy(a.G.position).addScaledVector(P, d)
    goal.p.y += a.h * 0.45
    goal.l.copy(a.G.position)
    goal.l.y += a.h * mix(0.3, 0.45, k)
    if (visit === 4) {
      goal.l.x += a.h * mix(0.75, 1.7, k)
      goal.p.x += a.h * 0.6
    }
  }
  function leave() {
    if (visit < 0) return
    visit = -1
    document.body.classList.remove('finding')
    if (found.size === 12 && power.size === 3) setTimeout(legend, 900)
  }
  function sync(list) {
    const ids = new Set(list.map((w) => w.id))
    for (let i = hung.length - 1; i >= 0; i--)
      if (!ids.has(hung[i].w.id) && hung[i] !== focus && !hung[i].w.pending) hung.splice(i, 1)
    for (const f of hung) {
      const w = list.find((w) => w.id === f.w.id)
      /* edited: new words, maybe a new packet, same place */ if (w) {
        f.w = w
        f.cell = designOf(w)
      }
    }
    const have = new Set(hung.map((f) => f.w.id)),
      first = !hung.length
    for (const w of list.slice(0, FULL).reverse())
      if (!have.has(w.id)) {
        const f = hang(w, freeHook(), !first)
        if (!first) burst(hangP[f.h].k.at, 14)
      }
  }
  const ease = (t) => t * t * (3 - 2 * t)

  /* pointer */
  let busy = 0
  const down = new Map(),
    tilt = { x: 0, y: 0, tx: 0, ty: 0, b: null }
  let mv = 0,
    touchy = false
  /* Tilting the phone looks around. It goes by which way is down on the screen, so it works upright and sideways, and slowly takes the way you're holding it as the middle */
  const lean = (e) => {
    if (e.gamma == null || e.beta == null) return
    const k = Math.PI / 180,
      b = e.beta * k,
      g = e.gamma * k,
      a = (screen.orientation?.angle ?? self.orientation ?? 0) * k,
      gx = Math.cos(b) * Math.sin(g),
      gy = -Math.sin(b),
      gz = -Math.cos(b) * Math.cos(g),
      sx = gx * Math.cos(a) - gy * Math.sin(a),
      sy = gx * Math.sin(a) + gy * Math.cos(a)
    const roll = Math.asin(clamp(sx, -1, 1)) / k,
      pitch = -Math.atan2(-gz, -sy) / k
    if (tilt.a !== a) {
      tilt.a = a
      tilt.b = null
    }
    tilt.b ??= [roll, pitch]
    const turn = (v, w) => ((v - w + 540) % 360) - 180
    tilt.b[0] += turn(roll, tilt.b[0]) * 0.0025
    tilt.b[1] += turn(pitch, tilt.b[1]) * 0.0025
    const x = clamp(turn(roll, tilt.b[0]) / 15, -1.25, 1.25),
      y = clamp(turn(pitch, tilt.b[1]) / 17, -1.25, 1.25)
    if (Math.abs(x - tilt.tx) + Math.abs(y - tilt.ty) > 0.015) busy = performance.now()
    tilt.tx = x
    tilt.ty = y
    tilt.on = true
  }
  const listen = () => addEventListener('deviceorientation', lean, { passive: true })
  if (matchMedia('(pointer:coarse)').matches && self.DeviceOrientationEvent) {
    const ask = DeviceOrientationEvent.requestPermission
    if (!ask) listen()
    else if (mem.get('cny-lean', '') !== 'no') {
      /* an iPhone asks once, on the first tap */ const go = () => {
        stage.removeEventListener('click', go)
        ask
          .call(DeviceOrientationEvent)
          .then((a) => {
            mem.set('cny-lean', a === 'granted' ? 'yes' : 'no')
            if (a === 'granted') listen()
          })
          .catch(() => {})
      }
      stage.addEventListener('click', go)
    }
  }
  let baa = 0,
    oxT = 1
  const near2 = (x, y) => {
    let best = null,
      bd = 1e9
    const t = (p, kind, i, rad) => {
        P.copy(p).project(cam)
        const d = Math.hypot(((P.x + 1) / 2) * W - x, ((1 - P.y) / 2) * H - y)
        if (d < rad && d < bd) {
          bd = d
          best = [kind, i]
        }
      },
      v = V(0, 0, 0)
    animals.forEach((a, i) => {
      v.copy(a.G.position)
      v.y += a.h * 0.5
      const d = cam.position.distanceTo(v)
      t(v, 'a', i, Math.max(24, (a.h * 0.62 * H) / (2 * d * Math.tan((17.5 * Math.PI) / 180))))
    })
    const old = best
    if (best && !found.has(best[1])) return best
    best = null
    bd = 1e9
    goats.forEach((g, i) => t(v.copy(g.G.position).add(V(0, 0.6, 0)), 'g', i, Math.max(30, H * 0.055)))
    if (best) return best
    if (old) return old
    hung.forEach((f, i) => t(f.p, 'm', i, Math.max(26, H * 0.045)))
    if (best) return best
    goats.forEach((g, i) => t(v.copy(g.G.position).add(V(0, 0.6, 0)), 'g', i, Math.max(30, H * 0.055)))
    return best
  }
  const caster = new T.Raycaster(),
    flat = new T.Plane(UP, 0),
    nd = new T.Vector2(),
    toRay = (x, y) => {
      caster.setFromCamera(nd.set((x / W) * 2 - 1, 1 - (y / H) * 2), cam)
      return caster.ray
    }
  let track = []
  stage.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) return
    down.set(e.pointerId, [e.clientX, e.clientY])
    mv = 0
    stage.setPointerCapture(e.pointerId)
    if (seq?.phase === 'hold') {
      P.copy(seq.m.position).project(cam)
      const mx = ((P.x + 1) / 2) * W,
        my = ((1 - P.y) / 2) * H
      seq.drag = [e.clientX - mx, e.clientY - my, e.clientX, e.clientY]
      track = [[e.clientX, e.clientY, e.timeStamp]]
    }
  })
  stage.addEventListener('pointermove', (e) => {
    const o = down.get(e.pointerId)
    if (o) mv += Math.hypot(e.clientX - o[0], e.clientY - o[1])
    if (e.pointerType === 'mouse') {
      touchy = false
      ptr.tx = (e.clientX / W) * 2 - 1
      ptr.ty = (e.clientY / H) * 2 - 1
    } else if (o) {
      touchy = true
      ptr.tx = clamp(ptr.tx - ((e.clientX - o[0]) / W) * 2.6, -1, 1)
      ptr.ty = clamp(ptr.ty - ((e.clientY - o[1]) / H) * 2.2, -1, 1)
    }
    if (o) down.set(e.pointerId, [e.clientX, e.clientY])
    if (seq?.phase === 'hold') {
      if (seq.drag) {
        seq.drag[2] = e.clientX
        seq.drag[3] = e.clientY
        track.push([e.clientX, e.clientY, e.timeStamp])
        while (track.length > 2 && e.timeStamp - track[0][2] > 110) track.shift()
      }
      stage.style.cursor = o ? 'grabbing' : 'grab'
      return
    }
    if (o) uG.value = Math.min(1, uG.value + 0.03)
    if (e.pointerType === 'mouse' && !o)
      stage.style.cursor = !seq && !epic && near2(e.clientX, e.clientY) ? 'pointer' : ''
  })
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse' && e.target !== stage && !stage.contains(e.target)) {
        touchy = false
        ptr.tx = (e.clientX / W) * 2 - 1
        ptr.ty = (e.clientY / H) * 2 - 1
      }
    },
    { passive: true },
  )
  stage.addEventListener('pointercancel', (e) => {
    down.delete(e.pointerId)
    if (seq?.drag) seq.drag = null
  })
  /* going back out brings the buttons back, so the rest of this tap must not press one */
  const eat = () => {
    const no = (q) => {
      q.stopPropagation()
      q.preventDefault()
    }
    addEventListener('click', no, true)
    setTimeout(() => removeEventListener('click', no, true), 350)
  }
  stage.addEventListener('pointerup', (e) => {
    if (!down.delete(e.pointerId)) return
    if (seq?.phase === 'hold' && seq.drag) {
      track.push([e.clientX, e.clientY, e.timeStamp])
      while (track.length > 2 && e.timeStamp - track[0][2] > 110) track.shift()
      const a = track[0],
        b = track[track.length - 1],
        s = Math.max(0.016, (b[2] - a[2]) / 1000)
      return flick((b[0] - a[0]) / H / s, (a[1] - b[1]) / H / s)
    }
    if (mv > 12 || epic) return
    if (seq) {
      if (seq.phase === 'done' && seq.t > 1) {
        eat()
        seq.t = 9
      }
      return
    }
    /* zoomed in: tap the animal and it hops, tap anywhere else to go back out */ if (visit >= 0) {
      const a = animals[visit]
      P.copy(a.G.position)
      P.y += a.h * 0.5
      const r = Math.max(40, (a.h * 0.62 * H) / (2 * cam.position.distanceTo(P) * Math.tan((17.5 * Math.PI) / 180)))
      const on = (q) => {
        P.copy(q).project(cam)
        return Math.hypot(((P.x + 1) / 2) * W - e.clientX, ((1 - P.y) / 2) * H - e.clientY) < r
      }
      /* the middle of what the camera looks at counts too: the dragon is much longer than its head */ if (
        on(P) ||
        on(goal.l)
      ) {
        a.hop = 1
        return sfx.squeak(visit)
      }
    }
    if (visit >= 0 || focus) {
      if (performance.now() - zoomAt > 600) {
        eat()
        visit >= 0 ? leave() : blur()
      }
      return
    }
    const h = near2(e.clientX, e.clientY)
    if (h?.[0] === 'a') return findAnimal(h[1])
    if (h?.[0] === 'm') return openWish(hung[h[1]].w.id)
    if (h?.[0] === 'g') {
      goats[h[1]].hop = 1
      sfx.goat()
      sfx.whoosh()
      const i = h[1]
      auU.w.value[i] = 1
      baa++
      const fresh = !power.has(i)
      power.add(i)
      if (found.size === 12) {
        if (power.size === 3) setTimeout(legend, 1200)
        if (fresh || power.size === 3)
          return say(
            power.size === 3
              ? word('All three are burning!', '三羊都着火了！')
              : word(`${power.size} of 3 goats burning`, `${power.size}/3 只羊着火了`),
            1800,
          )
      }
      return say(
        baa % 4 === 0 && !found.has(7)
          ? word('Not us. The little goat is still hiding.', '不是我们哦，小羊还躲着呢。')
          : [
              word('2027 is 丁未, the Fire Goat. That\u2019s why we glow.', '2027 是丁未火羊年，所以我们会发光。'),
              word('丁未 is fire on earth, so we burn bright and stay grounded.', '丁是火，未是土：火旺，脚踏实地。'),
              word(
                'Why three? 三羊 sounds like 三阳, the warmth coming back. 三阳开泰: winter ends, good days begin.',
                '为什么三只？「三羊」谐音「三阳」。三阳开泰：寒冬过去，好日子来了！',
              ),
            ][i],
        i === 2 ? 6500 : 4200,
      )
    }
    const p = V(0, 0, 0)
    if (toRay(e.clientX, e.clientY).intersectPlane(flat, p) && p.x < shore(p.z) && p.z > -25) ripple(p.x, p.z, 0.9)
    else if (caster.ray.direction.y > 0.01) {
      const r = caster.ray,
        k = (FZ - r.origin.z) / r.direction.z,
        y = r.origin.y + r.direction.y * k
      if (y > 3) fire(r.origin.x + r.direction.x * k, y, -0.45, 0.95, 1.1)
    }
  })

  /* @include epic.js */
  /* @include dance.js */
  /* frame */
  const q0 = V(0, 0, 0),
    vq = V(0, 0, 0),
    ZZ = V(0, 0, 1)
  let last = 0,
    run = false,
    slow = 0,
    fr = 0
  function draw(dt) {
    uT.value += dt
    const t = uT.value
    uF.value += dt * (0.42 + uG.value * 3.2)
    uG.value *= Math.exp(-dt * 0.8)
    if (touchy && !down.size) {
      ptr.tx *= Math.exp(-dt * 0.7)
      ptr.ty *= Math.exp(-dt * 0.7)
    }
    ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * 3.2)
    ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * 3.2)
    tilt.x += (tilt.tx - tilt.x) * Math.min(1, dt * 6)
    tilt.y += (tilt.ty - tilt.y) * Math.min(1, dt * 6)
    let want = 0
    if (!still && t > nextFw) {
      skyFire(0, 0.42)
      if (Math.random() < 0.35) skyFire(0.45, 0.34)
      nextFw = t + 7 + Math.random() * 5
    }
    for (let i = shots.length - 1; i >= 0; i--)
      if (t >= shots[i][0]) {
        const s = shots.splice(i, 1)[0]
        sfx.pop(s[1], s[2])
      }
    for (let i = rise.length - 1; i >= 0; i--) if (t >= rise[i][0]) sfx.rise(rise.splice(i, 1)[0][1])
    fly(still ? 40 : t)
    if (visit >= 0) {
      want = 1
      watch()
    }
    if (focus) want = 1
    if (seq) {
      const s = seq,
        m = s.m
      s.t += dt
      want = 1
      if (s.phase === 'hold') {
        hand(P)
        if (s.drag) {
          const r = toRay(s.drag[2] - s.drag[0], s.drag[3] - s.drag[1])
          P.copy(r.origin).addScaledVector(r.direction, 2.72)
        } else if (!still) {
          const u = (s.t % 2.8) / 0.7
          if (u < 1 && s.t > 1.6) P.y += Math.sin(u * Math.PI) * 0.13
          P.y += Math.sin(s.t * 2.4) * 0.012
        }
        if (s.t < 0.05) m.position.copy(P)
        else m.position.lerp(P, 1 - Math.exp(-dt * (s.drag ? 30 : 9)))
        m.rotation.set(
          s.drag ? clamp((m.position.y - P.y) * 1.5, -0.5, 0.5) : 0,
          Math.sin(s.t * 0.9) * 0.22,
          Math.sin(s.t * 1.3) * 0.05,
        )
      } else if (s.phase === 'fly') {
        const k = clamp(s.t / s.dur, 0, 1),
          e = 1 - Math.pow(1 - k, 1.6)
        m.position.lerpVectors(s.from, s.to, e)
        m.position.y += Math.sin(k * Math.PI) * mix(0.85, 0.5, wideK())
        m.userData.o.position.y = mix(0.46, 0, k)
        m.rotation.set(-TAU * ease(k), 0, -s.side * Math.sin(k * Math.PI) * 0.8)
        if (k >= 1) {
          scene.remove(m)
          s.f = hang(s.w, s.h, true)
          burst(s.to, 46)
          uG.value = 1
          sfx.chime()
          s.phase = 'done'
          s.t = 0
          fire1(W / H < 0.8 ? 5 : 7)
          s.saved.then((r) => {
            if (seq === s) s.ok = r
            if (r === true)
              say(
                s.w.wait
                  ? word(
                      'It caught! Everyone else will see it once it\u2019s been checked.',
                      '挂上了！审核后，大家就看得到。',
                    )
                  : word('It caught! Tap your red packet to see inside.', '挂上了！点一下你的红包，打开看看。'),
                s.w.wait ? 4600 : 3200,
              )
            else {
              const i = hung.indexOf(s.f)
              if (i >= 0) hung.splice(i, 1)
            }
          })
        }
      } else if (s.t > 4.6) drop()
    }
    const fk = seq?.phase === 'fly' ? 0.35 + smooth(seq.t / seq.dur, 0.35, 1) * 0.65 : 1,
      gk = 1 - Math.exp(-dt * 2.3 * fk)
    near.p.lerp(goal.p, gk)
    near.l.lerp(goal.l, gk)
    aim += (want - aim) * (1 - Math.exp(-dt * (want ? 2.6 : 1.9)))
    const k = ease(clamp(aim, 0, 1))
    cp.lerpVectors(home.p, near.p, k)
    cl.lerpVectors(home.l, near.l, k)
    if (!still) {
      const f = 1 - k * (seq ? 1 : 0.88),
        lx = ptr.x + tilt.x * 1.15,
        ly = ptr.y + tilt.y * 1.15
      cp.x += lx * 1.55 * f + Math.sin(t * 0.13) * (small ? 0.22 : 0.08) * (1 - k)
      cp.y = Math.max(1.1, cp.y - ly * 0.62 * f)
      cl.x += lx * 0.34 * f
      cl.y -= ly * 0.16 * f
    }
    if (epic) shoot(t)
    cam.position.copy(cp)
    cam.lookAt(cl)
    uC.value.copy(cp)
    if (epic) act(dt, t)
    swing.forEach((s) => {
      const a = s.g.userData.at,
        hh = Math.max(0, a.y - 1.4) * 0.011
      s.g.position.set(
        a.x + Math.sin(t * 0.8 + a.x * 0.7 + a.y * 0.3) * hh,
        a.y + 0.5 * Math.sin(t * 1.1 + a.x * 0.9) * hh,
        a.z + 0.4 * Math.sin(t * 0.7 + a.z) * hh,
      )
      if (still) return
      s.g.rotation.z = Math.sin(t * 1.2 + s.p) * (s.a + uG.value * 0.18)
      s.g.rotation.x = Math.cos(t * 0.9 + s.p) * s.a * 0.5
    })
    animals.forEach((a, i) => {
      const G = a.G
      G.position.copy(a.at)
      if (!still && a.hop <= 0 && i !== 4 && i !== 11 && i !== 1 && i !== 6 && Math.random() < dt * 0.07) a.hop = 0.55
      if (i === 1 && !still) {
        const w = Math.sin(t * 0.13)
        G.position.x += w * 0.45
        G.position.y += Math.sin(t * 1.1) * 0.025
        G.rotation.y = a.ry + Math.sin(t * 0.4) * 0.22
        if ((oxT -= dt) < 0) {
          oxT = 2.6 + Math.random() * 2
          ripple(G.position.x, G.position.z + 0.1, 0.28)
        }
      }
      if (i === 4 && !still) {
        const w = t * 0.11 + 1.2
        G.position.set(
          home.p.x - (home.p.z + 24) * 0.315 * mix(0.42, 1.05, wideK()) * (0.62 + 0.3 * Math.cos(w)),
          a.at.y + Math.sin(t * 0.8) * 0.22 + mix(0, 0.7, wideK()),
          a.at.z,
        )
        G.rotation.y = -0.12 + Math.sin(w) * 0.16
      } else if (i === 4) G.position.x = home.p.x - (home.p.z + 24) * 0.315 * mix(0.42, 0.95, wideK()) * 0.5
      if (i === 6 && !still) {
        if (visit !== 6) horseT += dt
        const RUN = 2.7,
          REST = 1.7,
          c = horseT % (2 * (RUN + REST)),
          back = c > RUN + REST,
          u = back ? c - RUN - REST : c,
          on = u < RUN && visit !== 6,
          z = a.at.z,
          x0 = shore(z) + (tall ? 0.75 : 1.55),
          x1 = Math.max(x0 + 1, Math.min(tall ? 5.2 : 6.2, home.p.x + (home.p.z - z) * 0.3153 * cam.aspect - 0.95)),
          k = ease(Math.min(1, u / RUN)),
          x = mix(x1, x0, back ? 1 - k : k),
          gal = on ? Math.sin(Math.PI * Math.min(1, u / RUN)) : 0
        G.position.set(x, ground(x, z) - 0.02 + Math.abs(Math.sin(horseT * 11)) * 0.11 * Math.min(1, gal * 2), z)
        const face = on ? (back ? 1.15 : -1.15) : 0
        horseY += (face - horseY) * Math.min(1, dt * 7)
        G.rotation.y = horseY
        G.rotation.z = on ? Math.sin(horseT * 11) * 0.07 * Math.min(1, gal * 2) : 0
        horseS.position.set(x, ground(x, z) + 0.05, z)
      }
      if (i === 11) {
        const w = still ? 0 : Math.sin(t * 0.09)
        G.position.x += w * 0.35
        G.position.z += w * 0.9
        G.position.y += Math.sin(t * 1.3) * 0.02
        G.rotation.y = a.ry + Math.sin(t * 0.35) * 0.3
        a.m.rotation.z = still ? 0 : Math.sin(t * 1.1) * 0.06
      }
      if (a.hop > 0) {
        a.hop -= dt * 1.3
        const u = 1 - Math.max(0, a.hop)
        a.m.position.y = Math.abs(Math.sin(u * TAU)) * 0.3 * (1 - u * 0.5)
        a.m.scale.set(1, 1 + 0.1 * Math.sin(u * TAU * 2) * (1 - u), 1)
      } else {
        a.m.position.y = 0
        const b = still ? 0 : Math.sin(t * 1.9 + a.ph) * 0.012
        a.m.scale.set(1 - b * 0.5, 1 + b, 1 - b * 0.5)
      }
    })
    goats.forEach((g, gi) => {
      const W1 = auU.w.value
      W1[gi] = Math.max(0, W1[gi] - dt * 0.42)
      {
        const f = auU.lt.value,
          to = epic ? (epic.lit ?? 1) : power.has(gi) ? 1 : 0
        f[gi] += (to - f[gi]) * Math.min(1, dt * (to ? 7 : 1.6))
      }
      auO[gi].set(g.G.position.x, g.G.position.y + g.m.position.y * g.G.scale.x, g.G.position.z, g.G.scale.x)
      if (!still && g.hop <= 0 && Math.random() < dt * 0.16) {
        g.hop = 0.7
        if (power.has(gi)) W1[gi] = Math.max(W1[gi], 0.4)
      }
      if (g.hop > 0) {
        g.hop -= dt * 1.5
        const u = 1 - Math.max(0, g.hop)
        g.m.position.y = Math.abs(Math.sin(u * TAU)) * 0.24 * (1 - u * 0.4)
        g.m.rotation.z = Math.sin(u * TAU) * 0.1
        g.m.scale.set(1 + 0.05 * Math.cos(u * TAU * 2), 1 - 0.06 * Math.cos(u * TAU * 2), 1)
      } else {
        const b = still ? 0 : Math.sin(t * 2.3 + g.ph)
        g.m.position.y = 0
        g.m.rotation.z = b * 0.02
        g.m.scale.set(1 - b * 0.012, 1 + b * 0.016, 1)
      }
    })
    if (epic && goats[0].G.position.y > 1) {
      const a = animals[0].G,
        g = goats[0].G
      a.position.copy(g.position)
      const sn = Math.sin(g.rotation.y),
        cs = Math.cos(g.rotation.y),
        gk = g.scale.x
      a.position.x += (-0.26 * cs - 0.3 * sn) * gk
      a.position.z += (0.26 * sn - 0.3 * cs) * gk
      a.position.y += gk * 0.84
      a.rotation.y = g.rotation.y
    } else animals[0].G.rotation.y = animals[0].ry
    if (goats[0] && visit !== 0) animals[0].G.position.y += goats[0].m.position.y * goats[0].G.scale.x
    {
      const o = animals[4].pearl
      o.position.y = 0.62 + Math.sin(t * 1.9) * 0.12
      o.position.x = -0.95 + Math.cos(t * 1.3) * 0.08
    }
    let n = 0
    for (const f of hung) {
      f.age += dt
      f.kick *= Math.exp(-dt * 0.75)
      const { k, len } = hangP[f.h],
        a = k.at,
        hh = Math.max(0, a.y - 1.4) * 0.011,
        big = f === focus || seq?.f === f ? 1.06 : 1,
        L1 = f.kick > 0.02 && f.age < 1.2 ? mix(0.12, len, 1 - Math.exp(-f.age * 6) * Math.cos(f.age * 11)) : len
      P.set(
        a.x + Math.sin(t * 0.8 + a.x * 0.7 + a.y * 0.3) * hh,
        a.y + 0.5 * Math.sin(t * 1.1 + a.x * 0.9) * hh,
        a.z + 0.4 * Math.sin(t * 0.7 + a.z) * hh,
      )
      const w = still ? 0 : 1
      Q.setFromEuler(
        E.set(
          w * (Math.cos(t * 0.9 + f.ph) * 0.025 - Math.sin(f.age * 5.2) * f.kick * 0.85),
          Math.sin(t * 0.5 + f.ph) * 0.16 * w,
          w * (Math.sin(t * 1.2 + f.ph) * (0.05 + uG.value * 0.16) + Math.sin(f.age * 4.1) * f.kick * 0.35),
        ),
      )
      const put = (o, y, x1, y1, z1) => {
          vq.set(0, y, 0).applyQuaternion(Q).add(P)
          o.setMatrixAt(n, M.compose(vq, Q, S.set(x1, y1, z1)))
        },
        R1 = k.r * 1.12 + 0.008
      put(cardI, -L1 - (CH / 2) * big, big, big, big)
      f.p.copy(vq)
      put(lineI, -R1, 1, L1 - R1, 1)
      put(bodyI, -L1 - CH * big - FR * 0.86, FR, FR, FR)
      put(leafI, -L1 - CH * big - FR * 0.86, FR, FR, FR)
      loopI.setMatrixAt(n, M.compose(P, Q.setFromUnitVectors(ZZ, k.dir), S.setScalar(R1)))
      cells.setXY(n, (f.cell % 4) * 0.25, -Math.floor(f.cell / 4) * 0.25)
      n++
    }
    for (const o of [cardI, lineI, bodyI, leafI, loopI]) {
      o.count = n
      o.instanceMatrix.needsUpdate = true
    }
    cells.needsUpdate = true
    /* in a close-up, step aside if you're standing between the camera and the one being looked at */
    if (!epic) {
      const T0 = visit >= 0 ? animals[visit] : null
      for (const o of [...animals, ...goats]) {
        let vis = true
        if (T0 && o !== T0) {
          const hh = o.h || 1.2 * o.G.scale.x
          q0.copy(T0.G.position)
          q0.y += T0.h * 0.5
          q0.sub(cam.position)
          const L2 = q0.length()
          q0.divideScalar(L2)
          vq.copy(o.G.position)
          vq.y += hh * 0.5
          vq.sub(cam.position)
          const f = vq.dot(q0)
          if (
            f > 0 &&
            f < L2 - hh * 0.3 - T0.h * 0.3 &&
            vq.addScaledVector(q0, -f).length() < hh * 0.5 + (T0.h * 0.42 * f) / L2
          )
            vis = false
        }
        o.G.visible = vis
      }
      goats.forEach((g, i) => {
        if (!g.G.visible) auO[i].y = -99
      })
    }
    rip.forEach((r) => (r.z += dt))
    n = 0
    for (let i = dp.length - 1; i >= 0; i--) {
      const d = dp[i]
      if ((d.t -= dt) < 0) {
        dp.splice(i, 1)
        continue
      }
      d.v.multiplyScalar(Math.exp(-dt * 1.5))
      d.v.y -= 1.5 * dt
      d.p.addScaledVector(d.v, dt)
      d.a += dt * 3
      drops.setMatrixAt(
        n++,
        M.compose(d.p, Q.setFromEuler(E.set(d.a, d.a * 0.7, d.a * 0.4)), S.setScalar(d.r * Math.min(1, d.t))),
      )
    }
    drops.count = n
    drops.instanceMatrix.needsUpdate = true
    composer.render(dt)
  }
  /* 60 frames a second at most, fewer behind an open panel. If a device can't keep up, quality drops one step and is remembered */
  let acc = 0,
    cnt = 0,
    shownMs = 0,
    poor = 0,
    dead = false,
    easy = 0
  /* sharper again after a few smooth seconds, unless that step has already been too slow twice */ const fails = [],
    settled = () => q === 0 || (fails[q - 1] || 0) >= 2,
    redo = () => {
      mem.set('cny-quality3', q)
      setRatio()
      sizeUp()
      fr = Math.min(fr, 1)
    }
  const wake = () => {
    busy = performance.now()
  }
  for (const e of ['pointerdown', 'pointermove', 'keydown']) addEventListener(e, wake, { passive: true })
  function loop(now) {
    if (!run) return
    requestAnimationFrame(loop)
    const raw = now - last,
      cover = document.querySelector('dialog[open]') || lion.state.t < 7.2
    /* a phone left alone draws 30 frames a second: it looks the same and stays cooler */
    const calm =
        small &&
        settled() &&
        !epic &&
        !cover &&
        !seq &&
        !focus &&
        visit < 0 &&
        aim < 0.02 &&
        fr > 200 &&
        now - busy > 4000,
      gap = cover ? (W < 700 ? 90 : 32) : calm ? 31 : 14.5
    if (raw < gap) return
    last = now
    shownMs += (raw - shownMs) * 0.06
    if (!cover && !epic?.play && raw < 400 && fr++ > (small ? 90 : 30)) {
      acc += raw
      if (++cnt >= 40) {
        const ms = acc / cnt
        acc = cnt = 0
        if (ms > (calm ? 42 : 21.5) && q < lowest) {
          fails[q] = (fails[q] || 0) + 1
          easy = 0
          q += ms > (calm ? 70 : 38) && q < lowest - 1 ? 2 : 1
          redo()
        } else if (!calm && ms < 18.5 && !settled()) {
          if (++easy >= 3) {
            easy = 0
            q--
            redo()
          }
        } else if (ms > 90 && q >= lowest && ++poor > 2) api.slow?.()
      }
    }
    draw(Math.min(0.05, raw / 1000 || 0.016))
  }
  const go = () => {
    const v = !document.hidden && !dead
    if (v && !run) {
      run = true
      last = performance.now()
      fr = 0
      requestAnimationFrame(loop)
    } else if (!v) run = false
  }
  document.addEventListener('visibilitychange', go)
  W0 = stage.clientWidth
  H0 = stage.clientHeight
  fit()
  try {
    gl.setRenderTarget(composer.renderTarget1)
    await gl.compileAsync(scene, cam)
  } catch {}
  gl.setRenderTarget(null)
  draw(0)
  go()
  /* does the picture on screen look like anything? Compares 60 spots of the finished frame */
  const check = () => {
    draw(0)
    const g = gl.getContext(),
      w = g.drawingBufferWidth,
      h = g.drawingBufferHeight,
      b = new Uint8Array(4)
    let lo = [255, 255, 255],
      hi = [0, 0, 0]
    g.bindFramebuffer(g.FRAMEBUFFER, null)
    for (let i = 0; i < 60; i++) {
      g.readPixels(
        Math.floor((((i % 6) + 0.5) / 6) * w),
        Math.floor(((Math.floor(i / 6) + 0.5) / 10) * h),
        1,
        1,
        g.RGBA,
        g.UNSIGNED_BYTE,
        b,
      )
      for (let c = 0; c < 3; c++) {
        lo[c] = Math.min(lo[c], b[c])
        hi[c] = Math.max(hi[c], b[c])
      }
    }
    const spread = Math.max(...hi.map((x, c) => x - lo[c]))
    if (spread < 40 && composer.smp) {
      smooth4 = 0
      mem.set('cny-smooth', 0)
      sizeUp()
      return check()
    }
    return badShaders
      ? 'a shader failed: ' + badShaders
      : spread < 40
        ? 'the 3D came out blank (' + spread + ')'
        : g.isContextLost()
          ? 'the 3D stopped'
          : ''
  }
  const api = {
    gl,
    check,
    get tilts() {
      return !!tilt.on
    },
    get smp() {
      return composer.smp
    },
    stop() {
      dead = true
      run = false
      api.slow = null
      try {
        gl.dispose()
        gl.forceContextLoss()
      } catch {}
      gl.domElement.remove()
    },
    spots: () =>
      hangP.map((h) => {
        P.copy(h.k.at)
        P.project(cam)
        return [(P.x + 1) / 2, (1 - P.y) / 2]
      }),
    fire: () => skyFire(0, 0.3),
    get quality() {
      return q
    },
    speed: () =>
      word(
        `${Math.round(1000 / Math.max(1, shownMs))} frames a second, quality ${4 - q} of 4, ${gl.domElement.width} x ${gl.domElement.height}${composer.smp ? ', smooth edges' : ''}${tilt.on ? ', tilt on' : ''}`,
        `每秒 ${Math.round(1000 / Math.max(1, shownMs))} 帧，画质 ${4 - q}/4`,
      ),
    hold,
    drop,
    flick,
    look,
    blur,
    sync,
    get phase() {
      return seq?.phase
    },
    get floats() {
      return hung.length
    },
    hooks: slots.length,
    visit: see,
    leave,
    party: (n) => fire1(n),
    wushi: dance,
    secret() {
      for (const i of [0, 1, 2]) power.add(i)
      return legend()
    },
    get epic() {
      return epic?.t
    },
    where: (i) => {
      const a = animals[i]
      P.copy(a.G.position)
      P.y += a.h * 0.5
      P.project(cam)
      return [((P.x + 1) / 2) * W, ((1 - P.y) / 2) * H]
    },
    pick(i) {
      if (i >= 0) {
        uG.value = Math.max(uG.value, 0.35)
        animals[i].hop = 1
      }
    },
    goats,
    step(n, dt = 0.04) {
      run = false
      for (let i = 0; i < n - 1; i++) {
        const r = composer.render
        composer.render = () => {}
        draw(dt)
        composer.render = r
      }
      draw(dt)
    },
  }
  return api
}
