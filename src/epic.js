/* ---------- hidden ending: find all twelve, then fire up all three sheep, and they send the 年兽 (Nian, the bad luck beast) packing. 三羊开泰波! ---------- */
let epic = null
const power = new Set(),
  eD = V(0, 0, 0),
  eR = V(0, 0, 0),
  eF = V(0, 0, 0),
  eN = V(0, 0, 0),
  eO = V(0, 0, 0),
  eStar = V(0, 0, 0),
  eA = V(0, 0, 0),
  eB = V(0, 0, 0)
let stageSet = null
function props() {
  if (stageSet) return stageSet
  const G = new T.Group(),
    g = toys(T, mergeGeometries, small).nian(),
    hotU = { value: new T.Color(0) },
    beast = new T.Group(),
    head = new T.Group()
  /* the coat is wet ink: black with dry strokes, a cold edge of light, and ghost light from its own mouth */
  const coat = new T.MeshLambertMaterial({ vertexColors: true })
  coat.onBeforeCompile = (q) => {
    q.uniforms.hotU = hotU
    q.vertexShader =
      'varying vec3 iP;\n' + q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\niP=position;')
    q.fragmentShader =
      `varying vec3 iP;uniform vec3 hotU;float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
   ` +
      q.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
    float ink1=nn(vec2(iP.x*17.+iP.z*9.,iP.y*5.-iP.z*3.)),ink2=nn(vec2(iP.x*46.-iP.z*31.,iP.y*13.));float strk=smoothstep(.42,.66,ink1*.6+ink2*.5);diffuseColor.rgb*=mix(.16,1.9,strk);`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
    normal=normalize(normal+.55*(vec3(nn(iP.xy*15.+iP.z*7.),nn(iP.yz*15.+3.),nn(iP.zx*15.+8.))-.5)+.5*(vec3(nn(iP.xy*44.),nn(iP.yz*44.+3.),nn(iP.zx*44.+8.))-.5));`,
        )
        .replace(
          '#include <opaque_fragment>',
          `float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=vec3(.15,.25,.28)*rim*(.15+1.1*strk)+vec3(.022,.028,.032)*strk+hotU*(.10+diffuseColor.rgb*4.5+rim*1.3);\n#include <opaque_fragment>`,
        )
  }
  add(g.body, coat, beast)
  const jaw = add(g.jaw, coat, beast, 0, 0.86, 0.36),
    eyeM = new T.MeshBasicMaterial({ color: 0, fog: false }),
    eyes = add(g.eyes, eyeM, beast),
    ghost = []
  for (const [x, y, z, k, o] of [
    [0.168, 1.05, 0.78, 0.42, 0.75],
    [-0.168, 1.05, 0.78, 0.42, 0.75],
    [0, 0.86, 0.62, 0.6, 0.34],
  ]) {
    const h = glow(0x4dffb0, k, o)
    h.position.set(x, y, z)
    h.userData = { k, o }
    beast.add(h)
    ghost.push(h)
  }
  G.add(beast)
  /* the beam: a ribbon that always turns to the camera, from the fireball to the beast */
  const bU = { uT, a: { value: eA }, b: { value: eB }, w: { value: 0 }, l: { value: 0 }, f: { value: 1 } },
    bg = new T.PlaneGeometry(1, 2, 24, 1)
  bg.translate(0.5, 0, 0)
  const beam = add(
    bg,
    new T.ShaderMaterial({
      ...fireMix,
      side: T.DoubleSide,
      uniforms: bU,
      vertexShader:
        'uniform vec3 a,b;uniform float w,l;varying vec3 p;void main(){vec3 d=b-a,c=a+d*position.x*l;float L=length(d);vec3 s=normalize(cross(d,cameraPosition-c));p=vec3(position.x*l*L,position.y,(1.-position.x)*l*L);float W=w*mix(.55,1.35,smoothstep(0.,1.,position.x));gl_Position=projectionMatrix*viewMatrix*vec4(c+s*position.y*W*1.6,1.);}',
      fragmentShader: `precision highp float;uniform float uT,f;varying vec3 p;float h(vec2 a){vec3 v=fract(vec3(a.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){float y=p.y*1.6,s=p.x-uT*22.;float e=n(vec2(s*.8,y*2.+9.)),e2=n(vec2(s*2.2,y*5.));float r=abs(y)+(e-.5)*.42+(e2-.5)*.2;r/=smoothstep(-.1,.9,p.z)+.001;
     float body=smoothstep(1.02,.72,r),core=smoothstep(.62,.22,r);float coil=smoothstep(.12,0.,abs(y-.74*sin(p.x*1.5-uT*20.)))+smoothstep(.12,0.,abs(y+.74*sin(p.x*1.5-uT*20.)));
     vec3 c=mix(vec3(1.25,.22,.02),vec3(1.7,.78,.10),smoothstep(1.,.55,r));c=mix(c,vec3(2.3,1.9,1.05),core);c+=vec3(1.6,1.,.3)*coil*.55*body;float g=exp(-abs(y)*2.2)*.5*smoothstep(1.6,1.1,abs(y));float A=max(body,coil*.5*smoothstep(1.2,.9,abs(y)))*f;
     gl_FragColor=vec4(c*A+vec3(1.1,.36,.05)*g*f*(1.-A),A*.94+g*.4*f);}`,
    }),
    G,
  )
  beam.frustumCulled = false
  beam.renderOrder = 6
  /* one stream from each goat's mouth into the shared fireball */
  const feeds = [0, 1, 2].map(() => {
    const m = beam.material.clone()
    m.uniforms = {
      uT,
      a: { value: V(0, 0, 0) },
      b: { value: V(0, 0, 0) },
      w: { value: 0 },
      l: { value: 1 },
      f: { value: 1 },
    }
    const o = add(bg, m, G)
    o.frustumCulled = false
    o.renderOrder = 6
    return o
  })
  /* sparks: 0 drawn into the fireball, 1 thrown off the hit, 2 gold falling at the end */
  const PN = small ? 170 : 340,
    pp = [],
    pr = []
  for (let i = 0; i < PN; i++) {
    pp.push(0, 0, 0)
    pr.push(rnd(), rnd(), rnd(), rnd())
  }
  const pU = {
      uT,
      uS: auS,
      o: { value: V(0, 0, 0) },
      m: { value: 0 },
      R: { value: 3 },
      a: { value: 0 },
      d: { value: eD },
    },
    pg = new T.BufferGeometry()
  pg.setAttribute('position', new T.Float32BufferAttribute(pp, 3))
  pg.setAttribute('r', new T.Float32BufferAttribute(pr, 4))
  const dust = new T.Points(
    pg,
    new T.ShaderMaterial({
      ...fireMix,
      uniforms: pU,
      vertexShader: `uniform vec3 o,d;uniform float uT,uS,m,R,a;attribute vec4 r;varying vec4 c;void main(){float z=r.z*2.-1.,q=sqrt(1.-z*z),A=r.y*6.2832;vec3 s=vec3(cos(A)*q,z,sin(A)*q),p;float l,f,k;
     if(m<.5){l=fract(uT*(.7+.7*r.w)+r.x);p=o+s*R*pow(1.-l,1.5);f=smoothstep(0.,.25,l)*smoothstep(1.,.86,l);k=.05+.07*r.w;c=vec4(mix(vec3(1.5,.45,.06),vec3(2.,1.5,.6),l),f);}
     else if(m<1.5){l=fract(uT*(1.1+r.w)+r.x);vec3 v=normalize(s-d*.7);p=o+v*R*l*(.6+.8*r.w)-vec3(0.,1.6*l*l,0.);f=smoothstep(0.,.05,l)*smoothstep(1.,.3,l);k=.10+.16*r.w;c=vec4(mix(vec3(2.1,1.6,.7),vec3(1.2,.25,.03),l),f);}
     else{l=fract(uT*(.10+.07*r.w)+r.x);p=o+vec3((r.y-.5)*R*2.2+sin(uT*(1.+r.w)+r.x*30.)*.3,R*(1.-l*1.25),(r.z-.5)*R*1.2);f=smoothstep(0.,.1,l)*(.35+.65*abs(sin(uT*(3.+4.*r.w)+r.x*40.)));k=.05+.05*r.w;c=vec4(1.5,1.02,.28,f);}
     c.a*=a;vec4 e=viewMatrix*vec4(p,1.);gl_Position=c.a<.004?vec4(2.,2.,2.,1.):projectionMatrix*e;gl_PointSize=max(1.5,uS*k/-e.z);}`,
      fragmentShader:
        'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.,A=c.a*smoothstep(1.,.2,d);gl_FragColor=vec4(c.rgb*A,A*.8);}',
    }),
  )
  dust.frustumCulled = false
  dust.renderOrder = 7
  G.add(dust)
  const orb = new T.Group(),
    ball = add(
      new T.SphereGeometry(1, 24, 18),
      new T.MeshBasicMaterial({ color: new T.Color(2.4, 2, 1.2), fog: false }),
      orb,
    ),
    h1 = glow(0xffa030, 4.6, 0.95),
    h2 = glow(0xff5a18, 9, 0.5)
  ball.renderOrder = 6
  h1.renderOrder = h2.renderOrder = 6
  orb.add(h2, h1)
  G.add(orb)
  const blow = glow(0xffc060, 1, 0),
    starT = paint(256, 256, (c, W) => {
      const h = W / 2
      c.translate(h, h)
      const g = c.createRadialGradient(0, 0, 0, 0, 0, h)
      g.addColorStop(0, '#fff')
      g.addColorStop(0.12, 'rgba(255,244,200,.9)')
      g.addColorStop(0.4, 'rgba(255,220,140,.16)')
      g.addColorStop(1, 'rgba(255,220,140,0)')
      c.fillStyle = g
      c.fillRect(-h, -h, W, W)
      c.fillStyle = '#fffbe6'
      for (let i = 0; i < 4; i++) {
        c.rotate(Math.PI / 2)
        c.beginPath()
        c.moveTo(0, -h * 0.96)
        c.quadraticCurveTo(h * 0.05, -h * 0.05, h * 0.14, 0)
        c.lineTo(-h * 0.14, 0)
        c.quadraticCurveTo(-h * 0.05, -h * 0.05, 0, -h * 0.96)
        c.fill()
      }
    }),
    star = new T.Sprite(
      new T.SpriteMaterial({
        map: starT,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        fog: false,
        blending: T.AdditiveBlending,
      }),
    )
  blow.renderOrder = star.renderOrder = 8
  star.scale.setScalar(0.001)
  G.add(blow, star)
  /* storm cloud round its feet */
  const cloud = new T.Group()
  for (let i = 0; i < 20; i++) {
    const p = new T.Sprite(
      new T.SpriteMaterial({
        map: glowTex,
        color: 0x06070b,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        fog: false,
      }),
    )
    p.userData.a = (i / 9) * TAU
    cloud.add(p)
  }
  G.add(cloud)
  G.visible = false
  scene.add(G)
  return (stageSet = { G, beast, jaw, eyeM, eyes, ghost, hotU, beam, bU, feeds, dust, pU, orb, blow, star, cloud })
}
const caption = (big, sub) => {
  $('ebig').textContent = big || ''
  $('esub').textContent = sub || ''
  const b = $('ebig')
  b.style.animation = 'none'
  b.offsetWidth
  b.style.animation = ''
}
async function legend() {
  if (epic || seq || focus || visit >= 0 || document.querySelector('dialog[open]') || found.size < 12 || power.size < 3)
    return
  if (still) {
    power.clear()
    return say(
      word(
        'The three fire goats chased the Nian away. Bad luck out, good luck in!',
        '三只火羊赶跑了年兽！霉运走，好运来！',
      ),
      6000,
    )
  }
  const s = props(),
    tl = W / H < 0.8
  s.tl = tl
  s.n = 0
  s.t = 0
  s.lit = 1
  s.shake = 0
  s.hurt = 0
  s.home = goats.map((g) => ({ p: g.G.position.clone(), r: g.G.rotation.y, k: g.G.scale.x }))
  /* everything happens over the open river, with the ink hills behind. Wide screens: beam runs right to left. Phones: from the bottom up to the top */
  const a = W / H,
    cx = tl ? -5 : -8.4,
    half = Math.min(4.3, 15 * 0.315 * a * 0.56)
  s.cx = cx
  s.a = a
  s.base = V(cx, 2, -6)
  s.nA = V(cx, -0.35, -10)
  s.f = tl ? V(cx + 0.75, 0.75, -6.4) : V(cx + half + 0.5, 2.3, -6.6)
  s.nC = tl ? V(cx - 0.55, 4.7, -8.4) : V(cx - half - 0.1, 0.25, -8.2)
  eN.copy(s.nA)
  eF.copy(s.f)
  eD.copy(s.nC).sub(s.f)
  eD.y += tl ? 1.2 : -0.25
  eD.normalize()
  s.yS = tl ? Math.PI * 0.9 : -0.86
  s.yN = tl ? 0.35 : Math.PI / 2 - 0.55
  /* one formation, a triangle with the middle goat raised. The side view is the same triangle, turned */
  s.form = tl
    ? [
        [-0.66, -0.5, 0],
        [0, 0.92, -0.2],
        [0.66, -0.5, 0],
      ]
    : [
        [-1.4, -0.5, 0],
        [0, 0.98, -0.25],
        [1.4, -0.5, 0],
      ]
  s.k = tl ? 0.8 : 0.95
  s.kA = tl ? 3.1 : 3.9
  s.kC = tl ? 2.15 : Math.min(3.5, half * 0.86)
  eStar.set(
    cx - 53 * 0.315 * a * (tl ? 0.62 : 0.76),
    3 + 53 * 0.315 * (tl ? 0.92 : 0.86),
    -46,
  ) /* top left: the way the beam is going */
  s.G.visible = true
  s.beam.visible = s.dust.visible = s.orb.visible = false
  s.feeds.forEach((o) => (o.visible = false))
  s.star.scale.setScalar(0.001)
  s.blow.material.opacity = 0
  s.beast.visible = true
  s.beast.position.set(eN.x, -6, eN.z)
  s.hotU.value.set(0)
  try {
    await Promise.race([gl.compileAsync(scene, cam), new Promise((r) => setTimeout(r, 1500))])
  } catch {}
  if (tl)
    for (const R of RANGE) {
      R.m.scale.x *= 1.5
      R.f.scale.x *= 1.5
    }
  document.body.classList.add('epic')
  $('say').classList.remove('on')
  epic = s
}
function finish() {
  if (!epic) return
  if (epic.done) return epic.done()
  const s = epic
  epic = null
  power.clear()
  auU.lt.value.fill(0)
  auU.w.value.fill(0)
  s.G.visible = false
  fit()
  goats.forEach((g, i) => {
    g.G.position.copy(s.home[i].p)
    g.G.rotation.set(0, s.home[i].r, 0)
    g.G.scale.setScalar(s.home[i].k)
    g.hop = 0.9
  })
  animals[4].G.visible = animals[1].G.visible = true
  gl.toneMappingExposure = 1.05
  document.body.classList.remove('epic')
  $('flash').style.opacity = 0
  caption()
  nextFw = uT.value + 6
}
$('eskip').onclick = finish
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') finish()
})
const q3 = V(0, 0, 0),
  span = (t, a, b) => clamp((t - a) / (b - a), 0, 1),
  cue = (s, n, at, f) => {
    if (s.n === n && s.t >= at) {
      s.n++
      f()
    }
  }
/* called before the sheep are drawn */
function act(dt, t) {
  if (epic.play) return epic.play(dt, t)
  const s = epic
  s.t += dt
  const e = s.t,
    B = 4.3,
    C = 7.5,
    X = 10.5,
    Z = 12.5
  s.shake *= Math.exp(-dt * 3.2)
  nextFw = t + 3
  cue(s, 0, 0, () => {
    sfx.gong()
    sfx.growl()
    caption('', word('Something is in the water…', '水里……有东西……'))
  })
  cue(s, 1, 2.05, () => {
    sfx.thunder()
    sfx.roar(0.62)
    s.shake = 0.75
    ripple(eN.x, eN.z, 1)
    caption('年兽！', word('The Nian. It eats good luck.', '专吃好运的凶兽！'))
  })
  cue(s, 2, B, () => {
    sfx.whoosh()
    sfx.charge()
    caption('三羊……', word('It fears red, fire and loud noise.', '它怕红、怕火、怕响声！'))
  })
  cue(s, 3, B + 1.5, () => {
    caption('三羊开泰……', word('Fire goats, together!', '火羊，合力！'))
    sfx.goat()
  })
  cue(s, 4, C, () => {
    eN.copy(s.nC)
    sfx.beam()
    s.shake = 0.3
    caption('波！！', word('Three goats, one good start!', '三羊开泰波！'))
  })
  cue(s, 5, C + 1.7, () => {
    s.shake = 0.5
    s.hurt = 1
    sfx.roar(0.9)
    caption()
  })
  cue(s, 6, X, () => {
    sfx.blast()
    s.shake = 0.8
    caption()
  })
  cue(s, 7, X + 1.45, () => sfx.chime())
  cue(s, 8, Z, () => {
    caption('恭喜发财！', word('Bad luck out, good luck in!', '霉运走，好运来！'))
    fire1(12)
    uG.value = 1
  })
  /* light */
  const dusk = smooth(e, 0, 0.7) * (1 - smooth(e, X + 0.9, Z + 0.3)),
    bolt =
      e < B
        ? Math.max(
            e > 2.02 && e < 2.12 ? 1 : 0,
            e > 2.2 && e < 2.52 ? 1 - (e - 2.2) / 0.32 : 0,
            e > 3.25 && e < 3.45 ? 0.6 - (e - 3.25) * 3 : 0,
          )
        : 0
  gl.toneMappingExposure = 1.05 - dusk * (e < B ? mix(0.8, 0.56, smooth(e, 2, 2.6)) : 0.42) + bolt * 1.5
  animals[4].G.visible = animals[1].G.visible = e > Z
  /* the beast */
  const K = e < C ? s.kA : s.kC,
    yN = e < C ? 0.1 + 0.12 * Math.sin(t * 0.9) : s.yN,
    up = mix(0.6 * ease(span(e, -0.6, 0.9)), 1, ease(span(e, 1.5, 2.5))),
    hitK = span(e, C + 0.3, X),
    out = span(e, X, X + 1.5),
    b = s.beast,
    tr = hitK * 0.09 + (e > 2.05 && e < 3.5 ? 0.045 : 0)
  b.visible = out < 1 && !(e > B && e < C)
  if (!out) {
    b.position
      .set(
        eN.x + Math.sin(t * 61) * tr,
        mix(-6, eN.y, up) + Math.sin(t * 2.1) * 0.12 * up + Math.cos(t * 53) * tr,
        eN.z,
      )
      .addScaledVector(eD, hitK * (s.tl ? 0.5 : 0.9))
    b.rotation.y = yN
    b.rotation.x = e < B ? -0.24 * Math.sin(span(e, 2, 3.7) * Math.PI) : -0.2 * smooth(e, C + 0.3, C + 0.9)
    b.rotation.z = Math.sin(t * 1.7) * 0.04
    const r = 1 + 0.07 * Math.sin(span(e, 2, 3.5) * Math.PI)
    b.scale.set(K * r, K * (2 - r) + 0.05 * Math.sin(t * 3), K * r)
  } else {
    const o = 1 - Math.pow(1 - out, 1.7)
    /* carried along the beam first, then up and away */ q3.copy(eN).addScaledVector(eD, s.tl ? 3 : 3.4)
    q3.y += s.tl ? 1.4 : 3.4
    q3.z -= 7
    const m = 1 - o
    b.position.set(
      m * m * eN.x + 2 * m * o * q3.x + o * o * eStar.x,
      m * m * eN.y + 2 * m * o * q3.y + o * o * eStar.y,
      m * m * eN.z + 2 * m * o * q3.z + o * o * eStar.z,
    )
    b.rotation.y = yN
    b.rotation.x = -0.2 - out * 17
    b.rotation.z = out * 2.2
    b.scale.setScalar(K * (1 - o * 0.97))
  }
  const hot = smooth(e, C + 0.4, X) * 0.8 * (1 - out)
  s.hotU.value.setRGB(hot, hot * 0.4, hot * 0.06)
  /* jaw, eyes */
  const gape =
    e < B
      ? 0.1 + 0.62 * smooth(e, 1.9, 2.25) * (1 - smooth(e, 3.5, 4.1)) + 0.03 * Math.sin(t * 31) * smooth(e, 2, 2.2)
      : s.hurt
        ? 0.95 + 0.05 * Math.sin(t * 40)
        : 0.42 + 0.1 * Math.sin(t * 3)
  s.jaw.rotation.x = gape
  const lit = smooth(e, 0.55, 0.95) * (e > 1.25 && e < 1.38 ? 0 : 1) * (e < B ? 1 : 0.9),
    ey = lit * (s.hurt ? 1.5 : 1)
  s.eyeM.color.setRGB(0.55 * ey, 2.5 * ey, 1.5 * ey)
  s.eyes.scale.set(1, 1, 1)
  s.ghost.forEach((h, i) => {
    const u = h.userData
    h.material.opacity =
      u.o * lit * (i === 2 ? clamp(gape * 1.5, 0, 1) : 1) * (0.85 + 0.15 * Math.sin(t * 17 + i * 2)) * (1 - out)
    h.scale.setScalar(u.k * (i === 2 ? 1 : 1 + 0.1 * Math.sin(t * 13 + i)))
  })
  s.cloud.visible = out < 0.4 && !(e > B && e < C)
  s.cloud.children.forEach((p, i) => {
    if (i > 8) {
      const l = (t * 0.32 + i * 0.618) % 1,
        k = Math.sin(l * Math.PI)
      p.position.set(
        eN.x + Math.sin(i * 2.4) * K * 0.5 + Math.sin(t * 0.7 + i) * 0.3,
        b.position.y + K * (0.45 + l * 1.25),
        eN.z - K * 0.45,
      )
      p.scale.setScalar(K * (0.5 + l * 0.8) * (1 - out * 2.4 + 0.001))
      p.material.opacity = 0.62 * k * (e < B ? 1 : 0.8)
      return
    }
    const a = p.userData.a + t * 0.25,
      r = K * (0.5 + 0.1 * Math.sin(t + i))
    p.position.set(
      eN.x + Math.cos(a) * r * 1.25,
      eN.y + 0.35 + 0.25 * Math.sin(t * 1.3 + i * 2),
      eN.z + Math.sin(a) * r * 0.8,
    )
    p.scale.setScalar(K * (0.66 + 0.24 * Math.sin(i * 5)) * up * (1 - out * 2.4 + 0.001))
    p.material.opacity = 0.85 * up
  })
  /* the sheep: up in the air, side by side */
  const fly = e >= B - 0.05 && e < Z
  goats.forEach((g, i) => {
    const h = s.home[i]
    if (!fly) {
      g.G.position.copy(h.p)
      g.G.rotation.set(0, h.r, 0)
      g.G.scale.setScalar(h.k)
      if (e > Z && g.hop <= 0 && e < Z + 2) g.hop = 1
      return
    }
    const shot = e < C,
      [lx, y, lz] = s.form[i],
      yw = shot ? 0 : s.yS,
      x = lx * Math.cos(yw) + lz * Math.sin(yw),
      z = -lx * Math.sin(yw) + lz * Math.cos(yw),
      u = ease(span(e, B + i * 0.12, B + 0.6 + i * 0.12)),
      kick =
        e >= C
          ? 0.32 * Math.exp(-(e - C) * 2.2) + (e < X ? 0.1 + Math.sin(t * 70 + i) * 0.016 : 0)
          : -0.12 * smooth(e, C - 0.5, C - 0.05)
    g.G.position.copy(shot ? s.base : s.f)
    g.G.position.x += x
    g.G.position.y += y + (!shot && !s.tl && i === 0 ? -0.42 : 0) + (1 - u) * 3.2 + Math.sin(t * 2.6 + i * 1.4) * 0.06
    g.G.position.z += z - (1 - u) * 4
    if (shot) g.G.position.z -= kick
    else g.G.position.addScaledVector(eD, -kick)
    g.G.rotation.set(shot ? 0 : s.tl ? 0.0 : 0.06, shot ? -lx * 0.3 : s.yS - (s.tl ? 0 : lx * 0.1), (1 - u) * TAU)
    g.G.scale.setScalar(s.k)
    g.hop = 0
    auU.w.value[i] =
      e < C ? Math.max(0.35, 1.16 * smooth(e, B + 0.3, B + 1.4)) : e < X ? 0.5 + 0.1 * Math.sin(t * 9 + i) : 0.2
  })
  /* fireball and beam */
  const ch = smooth(e, B + 0.7, C - 0.1),
    R =
      (0.07 + (s.tl ? 0.3 : 0.38) * ch * ch) *
      (1 + 0.07 * Math.sin(t * 38)) *
      (e > C ? 1.15 : 1) *
      (1 - smooth(e, X - 0.05, X + 0.25))
  /* the middle of the triangle, a little ahead of all three */ if (e < C) {
    eO.copy(s.base)
    eO.y += s.tl ? 0.45 : 0.62
    eO.z += 1.35
  } else {
    const hx = eD.x,
      hz = eD.z,
      hl = Math.hypot(hx, hz) || 1
    eO.copy(s.f)
    if (s.tl) {
      eO.addScaledVector(eD, 1.5)
      eO.y += 0.55
    } else {
      eO.x += (hx / hl) * 2.35
      eO.z += (hz / hl) * 2.35
      eO.y += 0.8
    }
  }
  s.orb.visible = e > B + 0.6 && e < X + 0.25
  s.orb.position.copy(eO)
  s.orb.scale.setScalar(Math.max(0.001, R))
  const fk = smooth(e, B + 1.1, B + 1.7) * (1 - smooth(e, X - 0.05, X + 0.2))
  s.feeds.forEach((o, i) => {
    const g = goats[i].G,
      u = o.material.uniforms,
      k = g.scale.x,
      sn = Math.sin(g.rotation.y),
      cs = Math.cos(g.rotation.y)
    o.visible = fk > 0.01
    u.a.value.set(g.position.x + sn * 0.62 * k, g.position.y + 0.84 * k, g.position.z + cs * 0.62 * k)
    u.b.value.copy(eO)
    u.w.value = (e < C ? 0.13 + 0.05 * ch : 0.24) * (1 + 0.12 * Math.sin(t * 37 + i * 2)) * (s.tl ? 0.8 : 1)
    u.f.value = fk
  })
  s.beam.visible = e > C && e < X + 0.3
  eA.copy(eO)
  {
    const kb = b.scale.x
    eB.copy(b.position)
    eB.y += kb * (s.tl ? 0.72 : 0.86) * (1 - out * 0.5)
    eB.addScaledVector(eD, -kb * (s.tl ? 0.1 : 0.5))
  }
  s.bU.l.value = ease(span(e, C, C + 0.38))
  s.bU.w.value =
    (s.tl ? 0.7 : 1) * (mix(0.3, 0.62, smooth(e, C, C + 0.5)) + 0.62 * smooth(e, C + 1.6, X)) + 0.05 * Math.sin(t * 44)
  s.bU.f.value = 1 - smooth(e, X + 0.05, X + 0.28)
  const D = s.pU
  s.dust.visible = true
  if (e < C) {
    D.m.value = 0
    D.o.value.copy(eO)
    D.R.value = 2.6
    D.a.value = smooth(e, B + 0.5, B + 1)
  } else if (e < Z - 0.5) {
    D.m.value = 1
    D.o.value.copy(eB)
    D.R.value = e < X ? 3.4 : 7
    D.a.value = smooth(e, C + 0.35, C + 0.5) * (1 - smooth(e, X + 0.7, X + 1.35))
  } else {
    D.m.value = 2
    D.o.value.set(home.p.x, -0.3, home.p.z - 10)
    D.R.value = 6
    D.a.value = smooth(e, Z - 0.2, Z + 0.4) * (1 - smooth(e, Z + 2.6, Z + 3.4))
  }
  const hitG = e > C + 0.35 && e < X ? 1 : 0,
    bo = span(e, X, X + 1)
  s.blow.position.copy(eB)
  s.blow.position.z += 0.8
  s.blow.scale.setScalar(hitG ? K * (1 + 0.7 * hitK) + Math.sin(t * 50) * 0.6 : 7 + bo * 30)
  s.blow.material.opacity = hitG ? 0.7 : e >= X ? (1 - bo) * 0.95 : 0
  const tw = span(e, X + 1.4, X + 2)
  s.star.position.copy(eStar)
  s.star.scale.setScalar(Math.max(0.001, Math.sin(tw * Math.PI) * (s.tl ? 7 : 9)))
  s.star.material.rotation = tw * 0.8
  $('flash').style.opacity =
    e > X - 0.06 && e < X + 0.8
      ? e < X + 0.05
        ? 0.95
        : 0.95 * Math.pow(1 - span(e, X + 0.05, X + 0.55), 2)
      : e > C && e < C + 0.25
        ? 0.45 * (1 - span(e, C, C + 0.25))
        : 0
  if (e > Z + 1.6) s.lit = 0
  if (e > Z + 3.8) finish()
}
/* called after the usual camera has been worked out */
const q1 = V(0, 0, 0),
  q2 = V(0, 0, 0)
function shoot(t) {
  if (epic.film) return epic.film(t)
  const s = epic,
    e = s.t,
    B = 4.3,
    C = 7.5,
    X = 10.5,
    Z = 12.5,
    tl = s.tl
  if (e < B) {
    const k = span(e, 0, B),
      z = mix(tl ? 17 : 13.5, tl ? 18.5 : 12.2, smooth(e, 1.4, 2.5)) - 0.8 * smooth(e, 2.6, B)
    q1.set(s.cx + mix(2, 0.5, k), mix(1.25, 0.75, smooth(e, 1.8, 2.6)), -10 + z)
    q2.set(
      s.cx,
      mix(tl ? 2.5 : 2.2, tl ? 3.6 : 3.3, smooth(e, 1.5, 2.6)) + (tl ? 0.5 : 0.45) * smooth(e, 1.5, 2.6),
      -10,
    )
  } else if (e < C) {
    const k = span(e, B, C),
      z = mix(tl ? 11 : 7.8, tl ? 8.6 : 6.2, ease(k))
    q1.set(s.cx + mix(-1.6, 0.5, k), mix(1.75, 2.2, k), -6 + z)
    q2.set(s.cx, tl ? 2.95 : 2.85, -6)
  } else if (e < Z) {
    const k = span(e, C, X)
    q1.set(s.cx + mix(0.35, -0.25, k), 3, tl ? mix(11.4, 10.4, k) : mix(8.6, 7.6, k))
    q2.set(s.cx, tl ? 3.7 : 3, -8)
    q2.y += smooth(e, X + 0.1, X + 1.2) * (tl ? 1.2 : 1.6)
  } else return
  if (s.shake > 0.01) {
    q1.x += Math.sin(t * 67) * s.shake * 0.22
    q1.y += Math.cos(t * 59) * s.shake * 0.2
    q2.x += Math.sin(t * 43) * s.shake * 0.25
  }
  cp.copy(q1)
  cl.copy(q2)
}
