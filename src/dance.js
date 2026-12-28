/* ---------- the lion dance, filmed: poles rise from the river, the lion leaps along them, stands up to light the firecrackers, and the box bursts open. 高桩舞狮 ---------- */
let troupe = null
const GLY = BIGWORDS
function troop() {
  if (troupe) return troupe
  const G = new T.Group(),
    L = wushi(T, small),
    K = 1.15,
    box = new T.Group(),
    { kit, vc } = L
  L.G.scale.setScalar(K)
  G.add(L.G)
  /* six poles with round platforms, in three pairs */
  const pg = kit()
  pg.geo(new T.CylinderGeometry(0.085, 0.1, 7, 14, 1), '#d8230f', new T.Matrix4().makeTranslation(0, -3.6, 0))
  for (let i = 0; i < 9; i++)
    pg.geo(
      new T.CylinderGeometry(0.102, 0.102, 0.09, 14, 1, true),
      '#ffc436',
      new T.Matrix4().makeTranslation(0, -0.42 - i * 0.42, 0),
    )
  pg.geo(new T.CylinderGeometry(0.36, 0.31, 0.1, 30), '#c21c10', new T.Matrix4().makeTranslation(0, -0.06, 0))
  pg.geo(
    new T.TorusGeometry(0.35, 0.035, 8, 34),
    '#ffc436',
    new T.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, -0.025, 0),
  )
  pg.geo(new T.CylinderGeometry(0.27, 0.27, 0.012, 30), '#ff6a4a', new T.Matrix4().makeTranslation(0, -0.008, 0))
  pg.geo(new T.CylinderGeometry(0.13, 0.13, 0.014, 24), '#ffc436', new T.Matrix4().makeTranslation(0, -0.006, 0))
  const poles = new T.InstancedMesh(pg.done(), vc, 6)
  poles.frustumCulled = false
  G.add(poles)
  const bg = kit()
  bg.geo(new T.CylinderGeometry(0.028, 0.028, 1.02 * K, 8), '#d9a441', new T.Matrix4().makeRotationX(Math.PI / 2))
  const bars = new T.InstancedMesh(bg.done(), vc, 6)
  bars.frustumCulled = false
  G.add(bars)
  /* the string of firecrackers */
  const cg = kit()
  cg.geo(new T.CylinderGeometry(0.052, 0.052, 0.27, 10), '#e62b1a', new T.Matrix4().makeTranslation(0, -0.15, 0))
  for (const y of [-0.05, -0.25])
    cg.geo(new T.CylinderGeometry(0.055, 0.055, 0.03, 10, 1, true), '#ffd15a', new T.Matrix4().makeTranslation(0, y, 0))
  cg.geo(new T.CylinderGeometry(0.008, 0.008, 0.05, 5), '#fff0c0', new T.Matrix4().makeTranslation(0, -0.3, 0))
  const ROW = small ? 40 : 52,
    crk = new T.InstancedMesh(cg.done(), vc, ROW * 4)
  crk.frustumCulled = false
  G.add(crk)
  /* the box, in two halves with a lid */
  const half = (s) => {
      const k = kit()
      k.geo(new T.BoxGeometry(0.62, 1.05, 1.24), '#d9230f', new T.Matrix4().makeTranslation(0.31 * s, -0.52, 0))
      for (const y of [-0.03, -1.01])
        k.geo(new T.BoxGeometry(0.65, 0.07, 1.3), '#ffc436', new T.Matrix4().makeTranslation(0.325 * s, y, 0))
      for (const z of [0.62, -0.62])
        k.geo(new T.BoxGeometry(0.07, 1.0, 0.07), '#ffc436', new T.Matrix4().makeTranslation(0.61 * s, -0.52, z))
      const g = new T.Group()
      add(k.done(), vc, g)
      return g
    },
    ha = half(-1),
    hb = half(1),
    lk = kit()
  lk.geo(new T.BoxGeometry(1.46, 0.28, 1.46), '#ef3a24', new T.Matrix4().makeTranslation(0, 0.14, 0))
  lk.geo(new T.BoxGeometry(1.5, 0.06, 1.5), '#ffc436', new T.Matrix4().makeTranslation(0, 0.02, 0))
  lk.geo(new T.BoxGeometry(1.5, 0.06, 1.5), '#ffc436', new T.Matrix4().makeTranslation(0, 0.27, 0))
  lk.e('#ffc436', [0, 0.38, 0], [0.12, 0.12, 0.12])
  const lid = new T.Group()
  add(lk.done(), vc, lid)
  const fuT = L.paint(256, 256, (c, W) => {
      c.translate(W / 2, W / 2)
      c.save()
      c.rotate(Math.PI / 4)
      c.fillStyle = '#ffc436'
      c.fillRect(-82, -82, 164, 164)
      c.lineWidth = 7
      c.strokeStyle = '#d9230f'
      c.strokeRect(-68, -68, 136, 136)
      c.restore()
      c.fillStyle = '#c21c10'
      c.font = '128px "Ma Shan Zheng","Kaiti SC",STKaiti,serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText('福', 0, 4)
    }),
    fu = add(new T.PlaneGeometry(1.02, 1.02), L.mat({ map: fuT, transparent: true }), box, 0, -0.52, 0.632)
  box.add(ha, hb, lid)
  G.add(box)
  /* gold letters, cut from the brush shapes and given depth */
  const shape = (d) => {
    const sp = new T.ShapePath(),
      q = d.match(/[A-Z]|-?\d+(?:\.\d+)?/g)
    let i = 0,
      x = 0,
      y = 0,
      cm = ''
    const f = () => +q[i++]
    while (i < q.length) {
      if (/[A-Z]/.test(q[i])) cm = q[i++]
      if (cm === 'M') {
        x = f()
        y = f()
        sp.moveTo(x, -y)
        cm = 'L'
      } else if (cm === 'L') {
        x = f()
        y = f()
        sp.lineTo(x, -y)
      } else if (cm === 'H') {
        x = f()
        sp.lineTo(x, -y)
      } else if (cm === 'V') {
        y = f()
        sp.lineTo(x, -y)
      } else if (cm === 'Q') {
        const a = f(),
          b = f()
        x = f()
        y = f()
        sp.quadraticCurveTo(a, -b, x, -y)
      } else if (cm === 'C') {
        const a = f(),
          b = f(),
          c = f(),
          e = f()
        x = f()
        y = f()
        sp.bezierCurveTo(a, -b, c, -e, x, -y)
      } else if (cm !== 'Z') break
    }
    return sp.toShapes(false)
  }
  const ball = (a, b, c1, d) =>
    L.paint(256, 256, (c, W) => {
      const g = c.createRadialGradient(W * 0.36, W * 0.28, 4, W * 0.5, W * 0.5, W * 0.56)
      g.addColorStop(0, a)
      g.addColorStop(0.32, b)
      g.addColorStop(0.72, c1)
      g.addColorStop(1, d)
      c.fillStyle = g
      c.fillRect(0, 0, W, W)
      c.globalAlpha = 0.55
      c.strokeStyle = a
      c.lineWidth = 9
      c.beginPath()
      c.arc(W / 2, W / 2, W * 0.4, 0.35, 1.25)
      c.stroke()
    })
  const gold = new T.MeshMatcapMaterial({ matcap: ball('#fff6cf', '#ffc93a', '#e5840a', '#7a2c00'), fog: false }),
    red = new T.MeshMatcapMaterial({ matcap: ball('#ff9a7a', '#e2281a', '#a80f08', '#4a0402'), fog: false })
  const words = {}
  const word3 = (id, rows) => {
    if (words[id]) return words[id]
    const g = new T.Group()
    let w = 0,
      h = 0
    rows.forEach(([gl, x, y]) => {
      w = Math.max(w, x + gl[1])
      h = Math.max(h, y + (id === 'zh' ? 600 : 420))
    })
    const m = 1 / w
    rows.forEach(([gl, x, y]) => {
      const sh = shape(gl[0]),
        o = new T.Group(),
        cs = small ? 3 : 5,
        a = new T.ExtrudeGeometry(sh, {
          depth: 46,
          bevelEnabled: true,
          bevelThickness: 20,
          bevelSize: id === 'zh' ? 1 : 8,
          bevelSegments: small ? 2 : 3,
          curveSegments: cs,
        }),
        b = new T.ExtrudeGeometry(sh, {
          depth: 30,
          bevelEnabled: true,
          bevelThickness: 16,
          bevelSize: 44,
          bevelSegments: 2,
          curveSegments: Math.max(2, cs - 2),
        })
      const lx = gl[1] / 2,
        ly = -(id === 'zh' ? 300 : 210)
      for (const q of [a, b]) q.translate(-lx, -ly, 0)
      add(a, gold, o, 0, 0, 26)
      add(b, red, o, 0, 0, -44)
      o.position.set((x + lx - w / 2) * m, (h / 2 - y + ly) * m, 0)
      o.scale.setScalar(m)
      o.userData = { at: o.position.clone(), m }
      g.add(o)
    })
    g.userData.ratio = h / w
    g.visible = false
    G.add(g)
    return (words[id] = g)
  }
  /* paper, sparks, flashes and smoke */
  const PN = small ? 90 : 170,
    pap = new T.InstancedMesh(
      new T.PlaneGeometry(1, 1.5),
      new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false }),
      PN,
    ),
    bits = []
  pap.frustumCulled = false
  pap.count = 0
  for (let i = 0; i < PN; i++) pap.setColorAt(i, col.set('#fff'))
  G.add(pap)
  const SN = small ? 110 : 220,
    sp = [],
    sg = new T.BufferGeometry(),
    sP = new Float32Array(SN * 3),
    sC = new Float32Array(SN * 3)
  sg.setAttribute('position', new T.BufferAttribute(sP, 3))
  sg.setAttribute('color', new T.BufferAttribute(sC, 3))
  const spk = new T.Points(
    sg,
    new T.PointsMaterial({
      map: glowTex,
      size: 0.24,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      fog: false,
    }),
  )
  spk.frustumCulled = false
  spk.renderOrder = 7
  G.add(spk)
  const fl = Array.from({ length: 9 }, () => {
      const o = glow(0xffc060, 1, 0)
      o.renderOrder = 6
      G.add(o)
      return o
    }),
    sm = Array.from({ length: small ? 8 : 14 }, () => {
      const o = new T.Sprite(
        new T.SpriteMaterial({
          map: glowTex,
          color: 0xd8cbb8,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          fog: false,
        }),
      )
      G.add(o)
      return o
    }),
    halo = glow(0xffb040, 1, 0),
    ray = new T.Sprite(
      new T.SpriteMaterial({
        map: L.paint(512, 512, (c, W) => {
          c.translate(W / 2, W / 2)
          const g = c.createRadialGradient(0, 0, 0, 0, 0, W / 2)
          g.addColorStop(0, 'rgba(255,236,170,1)')
          g.addColorStop(0.45, 'rgba(255,190,80,.35)')
          g.addColorStop(1, 'rgba(255,150,40,0)')
          c.fillStyle = g
          for (let i = 0; i < 18; i++) {
            const a = (i / 18) * TAU
            c.beginPath()
            c.moveTo(0, 0)
            c.arc(0, 0, W / 2, a, a + (i % 2 ? 0.12 : 0.2))
            c.fill()
          }
        }),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        fog: false,
        blending: T.AdditiveBlending,
      }),
    )
  halo.renderOrder = ray.renderOrder = 1
  G.add(halo, ray)
  G.visible = false
  scene.add(G)
  return (troupe = {
    G,
    L,
    K,
    poles,
    bars,
    crk,
    ROW,
    box,
    ha,
    hb,
    lid,
    fu,
    word3,
    pap,
    PN,
    bits,
    spk,
    sp,
    SN,
    sP,
    sC,
    fl,
    sm,
    halo,
    ray,
  })
}
/* one lion's body language, eased with springs so the head, ears and pompoms follow through */
const spring = (o, k, to, dt, w = 11, z = 0.55) => {
  const v = o.v[k] || 0,
    x = o[k] ?? to,
    a = w * w * (to - x) - 2 * z * w * v
  o.v[k] = v + a * dt
  return (o[k] = x + o.v[k] * dt)
}
async function dance(end) {
  if (epic || seq || focus || visit >= 0 || still || document.querySelector('dialog[open]')) return false
  document.body.classList.add('epic')
  caption()
  $('say').classList.remove('on')
  sfx.gong()
  await new Promise((r) => setTimeout(r, 140))
  const s = troop(),
    tl = W / H < 0.8,
    a = W / H,
    ph = tl ? 0.86 : 0.46
  Object.assign(s, {
    tl,
    n: 0,
    t: 0,
    lit: 0,
    shy: 0,
    clk: 0,
    ms: 16,
    thin: 0,
    fn: s.fn || s.L.FN,
    shake: 0,
    end,
    play: dancing,
    film: filming,
    done: bow,
    beat: -1,
    pop: 0,
    fi: 0,
    a,
    b: { v: {} },
    prev: V(0, 0, 0),
  })
  s.u = V(Math.cos(ph), 0, Math.sin(ph))
  s.yaw = Math.atan2(s.u.x, s.u.z)
  s.cx = tl ? -5.4 : -8
  s.h = [0.95, 1.55, 2.2]
  s.Q = V(s.cx, 0, -6)
  const step = (tl ? 2.35 : 2.6) * s.K
  s.P = [0, 1, 2].map((i) =>
    s.Q.clone()
      .addScaledVector(s.u, (i - 2) * step)
      .setY(s.h[i]),
  )
  s.R = s.P.map((p) => p.clone().addScaledVector(s.u, 0.27 * s.K))
  s.R0 = s.R[0].clone().addScaledVector(s.u, tl ? -4.2 : -5.6)
  s.R0.y = 0.2
  s.D = tl ? 15.6 : 13.2
  s.vw = 2 * Math.tan((cam.fov * Math.PI) / 360) * s.D * a
  s.look = V(s.Q.x + (tl ? 0.42 : 0.75), s.h[2] + (tl ? 2.8 : 2.45), -6)
  s.S = V(s.Q.x + (tl ? 1.62 : 2.35), s.h[2] + (tl ? 5.6 : 4.9), -5.7)
  const zh = lang === 'zh',
    A = zh
      ? [
          [GLY.fa, 0, 0],
          [GLY.a, GLY.fa[1] + 30, 34],
          [GLY.ex, GLY.fa[1] + GLY.a[1] + 60, 30],
        ]
      : tl
        ? [
            [GLY.huat, 0, 0],
            [GLY.ah, 0, 500],
          ]
        : [
            [GLY.huat, 0, 0],
            [GLY.ah, GLY.huat[1] + 130, 0],
          ]
  s.wd = s.word3(zh ? 'zh' : tl ? 'tall' : 'en', A)
  const wmax = s.vw * (tl ? 0.86 : 0.74),
    hmax = tl ? 3.15 : 2.15
  s.ws = Math.min(wmax, hmax / s.wd.userData.ratio)
  s.wy = s.h[2] + (tl ? 5.1 : 3.98) + (tl ? (zh ? -0.2 : -0.32) : 0)
  s.bits.length = s.sp.length = 0
  s.pap.count = 0
  s.wd.visible = false
  for (const o of s.fl) o.userData.t = 9
  for (const o of s.sm) {
    o.userData.t = 9
    o.material.opacity = 0
  }
  s.ha.position.set(0, 0, 0)
  s.hb.position.set(0, 0, 0)
  s.lid.position.set(0, 0, 0)
  for (const o of [s.ha, s.hb, s.lid]) {
    o.rotation.set(0, 0, 0)
    o.scale.setScalar(1)
  }
  s.fu.visible = true
  s.G.visible = true
  s.wd.visible = true
  s.wd.scale.setScalar(0.001)
  try {
    await Promise.race([gl.compileAsync(scene, cam), new Promise((r) => setTimeout(r, 1500))])
  } catch {}
  if (!document.body.classList.contains('epic')) return false
  s.wd.visible = false
  for (const R of RANGE) {
    const f = tl ? 2.3 : 1.6,
      m = tl ? -8 : -8
    R.m.scale.x *= f
    R.f.scale.x *= f
    R.m.position.x += m
    R.f.position.x += m
  }
  epic = s
  return true
}
function bow() {
  const s = epic
  epic = null
  s.G.visible = false
  fit()
  animals[4].G.visible = animals[1].G.visible = true
  gl.toneMappingExposure = 1.05
  document.body.classList.remove('epic')
  $('flash').style.opacity = 0
  caption()
  nextFw = uT.value + 8
  s.end?.()
}
const dA = V(0, 0, 0),
  dB = V(0, 0, 0),
  dC = V(0, 0, 0),
  dQ = new T.Quaternion(),
  dE = new T.Euler()
/* the story, in seconds. It behaves like a happy, curious puppy: hop on, shake, bow, hop, get a fright and jump back, sniff, come again, sit and look at you */
const IN = 1.0,
  J1 = 3.65,
  J2 = 6.0,
  JB = 7.0,
  J3 = 8.75,
  FACE = 9.85,
  DROP = 12.0,
  TALL = 13.0,
  FIRE = 13.6,
  ENDF = 16.2,
  BANG = 16.6,
  OVER = 22.6,
  HOP = 0.62
function dancing(dt, t) {
  const s = epic,
    { L, K } = s,
    b = s.b
  s.t += dt
  /* on a slow device, draw the fur in fewer layers */ {
    const now = performance.now(),
      g = now - (s.clk || now)
    s.clk = now
    if (g > 0 && g < 400) {
      s.ms = (s.ms ?? 16) + (g - (s.ms ?? 16)) * 0.08
      if (s.ms > 25 && (s.thin = (s.thin || 0) + 1) > 14 && s.fn > 4) {
        s.thin = 0
        s.fn = L.layers(s.fn - 2)
      }
    }
  }
  const e = s.t
  s.shake *= Math.exp(-dt * 3.4)
  nextFw = t + 6
  cue(s, 0, 0, () => {
    caption('', word('Drums on the river…', '河上传来鼓声……'))
    sfx.whoosh()
  })
  cue(s, 1, IN + 0.05, () => {
    sfx.whoosh()
    caption('醒狮！', word('The lion is awake!', '狮子醒来了！'))
  })
  cue(s, 2, J1 + 0.75, () => caption('高桩舞狮', word('High pole lion dance, Malaysian style', '大马高桩舞狮')))
  if (s.n === 3 && e > J1 + 2.1 && !s.shy && $('ebig').textContent) $('ebig').textContent = ''
  if (s.n === 3 && e > JB - 0.02 && !s.shy) {
    s.shy = 1
    caption('', word('Oh! What was that?', '咦？那是什么？'))
    sfx.squeak(9)
  }
  if (s.n === 2 && e > IN + 1.5 && $('ebig').textContent) $('ebig').textContent = ''
  cue(s, 3, FACE, () => {
    caption()
    sfx.squeak(2)
  })
  cue(s, 4, FACE + 1.25, () => sfx.chime())
  cue(s, 5, DROP, () => {
    sfx.whoosh()
    caption('', word('Light the firecrackers!', '点鞭炮！'))
  })
  cue(s, 6, TALL, () => sfx.whoosh())
  cue(s, 7, ENDF, () => caption())
  cue(s, 8, BANG, () => {
    sfx.thunder()
    sfx.gong()
    sfx.blast()
    s.shake = 1.1
    fire1(tl2(s) ? 10 : 13)
    uG.value = 1
    s.wd.visible = true
    blast(s)
  })
  cue(s, 9, BANG + 1.6, () => {
    caption('', word('Huat ah! Prosperity to everyone!', '恭喜发财，人人都发！'))
    sfx.chime()
  })
  animals[4].G.visible = animals[1].G.visible = false
  gl.toneMappingExposure =
    1.05 -
    0.2 * smooth(e, 0, 0.5) * (1 - smooth(e, BANG - 0.1, BANG + 0.1)) +
    0.15 * Math.exp(-Math.max(0, e - BANG) * 4) * (e > BANG ? 1 : 0)
  /* poles rise one after another */
  for (let i = 0; i < 6; i++) {
    const p = s.P[i >> 1],
      sd = i % 2 ? 0.51 : -0.51,
      u = ease(span(e, 0.05 + i * 0.11, 0.75 + i * 0.11)),
      y = mix(-1.2, p.y, 1 - Math.pow(1 - u, 2) * (1 - u * 0.35)),
      x = p.x + s.u.x * sd * K,
      z = p.z + s.u.z * sd * K
    s.poles.setMatrixAt(i, M.compose(dA.set(x, y, z), dQ.identity(), S.setScalar(1)))
    if (u > 0 && u < 1 && Math.random() < dt * 7) ripple(x, z, 0.55)
    if (i % 2 === 0)
      for (const [k, r, oy] of [
        [0, 0, -0.55],
        [1, 0.62, -1.0],
      ]) {
        dE.set(k ? r * 0 : 0, s.yaw, 0)
        const n = (i >> 1) * 2 + k
        s.bars.setMatrixAt(n, M.compose(dA.set(p.x, y + oy - (k ? 0.25 : 0), p.z), dQ.setFromEuler(dE), S.setScalar(1)))
      }
  }
  s.poles.instanceMatrix.needsUpdate = s.bars.instanceMatrix.needsUpdate = true
  /* where the lion is */
  const J = L.rest(),
    bt = 0.3,
    be = Math.floor(e / bt)
  let R = s.R[2],
    air = -1,
    crouch = 0
  let gy = 0,
    back = 0
  const leap = (a, b2, t0, t1, h, bk = 0) => {
    if (e < t0 - 0.42 || e > t1 + 0.3) return false
    crouch = e < t0 ? smooth(e, t0 - 0.42, t0 - 0.05) : e > t1 ? 1 - smooth(e, t1 + 0.02, t1 + 0.3) : 0
    const k = span(e, t0, t1)
    dA.lerpVectors(a, b2, mix(k, ease(k), 0.3))
    gy = dA.y
    dA.y += 4 * h * k * (1 - k)
    if (k > 0 && k < 1) air = k
    back = bk
    R = dA
    return true
  }
  if (!(
    leap(s.R0, s.R[0], IN, IN + 0.8, 0.75) ||
    leap(s.R[0], s.R[1], J1, J1 + HOP, 0.5) ||
    leap(s.R[1], s.R[2], J2, J2 + HOP, 0.5) ||
    leap(s.R[2], s.R[1], JB, JB + 0.5, 0.42, 1) ||
    leap(s.R[1], s.R[2], J3, J3 + HOP, 0.6) ||
    leap(s.R[2], s.R[2], BANG + 0.04, BANG + 0.62, 0.62, 1)
  )) {
    R = e < IN ? s.R0 : e < J1 ? s.R[0] : e < J2 ? s.R[1] : e < JB ? s.R[2] : e < J3 ? s.R[1] : s.R[2]
    gy = R.y
  }
  s.gy = gy
  s.dt = dt
  for (const [n, at] of [
    [0, IN + 0.8],
    [1, J1 + HOP],
    [2, J2 + HOP],
    [1, JB + 0.5],
    [2, J3 + HOP],
    [3, BANG + 0.62],
  ])
    if (e >= at && e - dt < at) {
      sfx.drum(1.2)
      sfx.cymbal(0.8)
      s.shake = Math.max(s.shake, 0.14)
      if (n < 3)
        for (let i = 0; i < 5; i++)
          ripple(s.P[n].x + (Math.random() - 0.5) * 1.6, s.P[n].z + (Math.random() - 0.5) * 1.2, 0.35)
    }
  /* drums and cymbals */
  if (be !== s.beat && e > IN + 0.8 && e < OVER - 1) {
    s.beat = be
    const n = ((be % 8) + 8) % 8,
      soft = (e > FACE && e < DROP) || (e > JB && e < J3) ? 0.35 : 1
    if (n !== 6) sfx.drum((n === 0 || n === 3 ? 1 : 0.6) * soft)
    if (n === 2 || n === 5 || n === 7) sfx.cymbal(0.55 * soft)
  }
  /* how it behaves */
  const toCam = -s.yaw * 0.62,
    blink = (q) => Math.max(0, 1 - Math.abs(q) / 0.09),
    win = (a, b2, f = 0.22) => smooth(e, a, a + f) * (1 - smooth(e, b2 - f, b2)),
    F0 = L.rest().f
  let wag = 0.55
  J.hy = 1.15 + Math.sin(t * 2.6) * 0.018
  J.yaw = toCam
  J.roll = Math.sin(t * 1.3) * 0.06
  J.pitch = -0.03
  J.jaw = 0.16 + 0.05 * Math.sin(t * 5)
  J.bow = 0.1
  J.lid = blink((e % 2.9) - 1.4)
  const look = (a, yw, rl = 0, b2 = a + 0.75) => {
    const k = win(a, b2, 0.16)
    J.yaw = mix(J.yaw, yw, k)
    J.roll = mix(J.roll, rl, k)
  }
  /* shake, like a wet dog: the head leads, the body follows */
  const shiver = (a, d = 0.85) => {
    const k = win(a, a + d, 0.12)
    if (!k) return
    J.roll += Math.sin(e * 41) * 0.42 * k
    J.hx += Math.sin(e * 41 - 0.8) * 0.07 * k
    J.rx = Math.sin(e * 41 - 2) * 0.1 * k
    J.lid = Math.max(J.lid, 0.95 * k)
    J.jaw = mix(J.jaw, 0.05, k)
    J.ear = Math.sin(e * 41 + 1) * 0.5 * k
  }
  /* the play bow: chest down, bottom up, tail going */
  const playbow = (a, b2) => {
    const k = win(a, b2, 0.26)
    if (!k) return
    J.hf = mix(J.hf, 0.37, k)
    J.hy = mix(J.hy, 0.72 + 0.03 * Math.abs(Math.sin(e * 6)), k)
    J.hz = mix(J.hz, 0.66, k)
    J.hb = mix(J.hb, 0.72, k)
    J.bow = mix(J.bow, 0.02, k)
    J.pitch = mix(J.pitch, -0.26, k)
    J.jaw = mix(J.jaw, 0.42, k)
    for (const n of [0, 1]) J.f[n] = [F0[n][0] * (1 + 0.25 * k), 0, F0[n][2] + 0.17 * k]
    wag = mix(wag, 1.6, k)
    J.roll += Math.sin(e * 4.2) * 0.16 * k
    J.hx += Math.sin(e * 4.2) * 0.04 * k
  }
  const sniff = (a, b2) => {
    const k = win(a, b2, 0.24)
    if (!k) return
    J.hy = mix(J.hy, 0.84 + 0.025 * Math.sin(e * 17), k)
    J.hz = mix(J.hz, 0.82 + 0.03 * Math.sin(e * 8.5), k)
    J.pitch = mix(J.pitch, 0.42, k)
    J.yaw = mix(J.yaw, Math.sin(e * 3) * 0.25, k)
    J.roll = mix(J.roll, 0, k)
    J.hf = mix(J.hf, 0.52, k)
    J.jaw = mix(J.jaw, 0.08, k)
    wag = mix(wag, 0.25, k)
  }
  const sit = (a, b2) => {
    const k = win(a, b2, 0.3)
    if (!k) return
    J.hb = mix(J.hb, 0.36, k)
    J.zb = mix(J.zb, -0.72, k)
    J.hy = mix(J.hy, 1.2, k)
    J.bow = mix(J.bow, 0.16, k)
  }
  shiver(IN + 1.0)
  look(IN + 1.95, toCam + 0.62, 0.12, IN + 2.5)
  playbow(J1 + HOP + 0.12, J2 - 0.4)
  if (e > JB - 0.3 && e < JB + 0.7) {
    J.lid = 0
    J.jaw = 0.05
  }
  look(JB + 0.62, -0.05, 0.32, JB + 1.05)
  sniff(JB + 0.95, J3 - 0.25)
  if (e > FACE - 0.15 && e < DROP + 0.05) {
    const q = e - FACE
    sit(FACE - 0.2, DROP + 0.1)
    J.f = F0
    J.shoe = [0, 0, 0, 0]
    J.yaw = toCam * 1.05 + (q < 1.05 ? -0.12 : 0.14)
    J.roll = q < 0.35 ? 0 : q < 1.05 ? 0.36 : q < 1.15 ? 0 : -0.32
    J.pitch = 0.01
    J.jaw = q > 1.35 && q < 1.95 ? 0.22 + 0.2 * Math.abs(Math.sin(q * 9)) : 0.1
    J.lid = Math.max(blink(q - 0.55), blink(q - 0.78))
    J.ear = q > 0.85 && q < 1.25 ? Math.sin(q * 40) * 0.4 : 0
    wag = 1.1
    if (q > 1.35 && q < 2) {
      J.f = F0.map((a) => [...a])
      J.f[0] = [0.24, 0.3 + 0.07 * Math.sin(q * 16), 0.42]
      J.shoe = [-0.7, 0, 0, 0]
    }
  }
  if (e >= DROP && e < TALL) {
    J.yaw = -0.12
    J.pitch = -0.3 * smooth(e, DROP + 0.1, DROP + 0.5)
    J.roll = 0.26 * win(DROP + 0.35, TALL, 0.2)
    J.jaw = 0.28
    wag = 0.9
  }
  const rear = Math.min(
    1,
    smooth(e, TALL, TALL + 0.5) * (1 - smooth(e, ENDF - 0.05, ENDF + 0.32)) + win(BANG + 2.9, BANG + 4.4, 0.45),
  )
  if (rear > 0) {
    J.rear = rear
    const fin = e > BANG
    J.yaw = mix(
      J.yaw,
      fin ? toCam * 0.95 + Math.sin(e * 2.4) * 0.35 : mix(-0.1, toCam * 0.9, smooth(e, FIRE + 0.7, FIRE + 1.3)),
      rear,
    )
    J.pitch = mix(J.pitch, fin ? -0.1 : -0.18 - 0.12 * smooth(e, FIRE + 0.4, ENDF), rear)
    J.roll = Math.sin(e * 2.2) * 0.12
    J.jaw = 0.36 + 0.06 * Math.sin(e * 6)
    J.hx = Math.sin(e * 2.2) * 0.06
    wag = 1
  }
  if (e > ENDF && e < BANG) {
    J.pitch = -0.28
    J.jaw = 0.2
    J.lid = 0
    J.hy = 1.02
  }
  if (e > BANG + 0.6) {
    wag = Math.max(wag, 1.2)
    J.jaw = Math.max(J.jaw, 0.34)
    playbow(BANG + 0.85, BANG + 2.7)
    look(BANG + 4.5, toCam + 0.55, 0.1, BANG + 5.1)
    look(BANG + 5.05, toCam - 0.5, -0.12, BANG + 5.7)
  }
  /* a wiggle of the bottom before each hop */
  if (crouch) {
    const w = air < 0 && (e < J1 || (e > J1 + HOP && e < J2) || (e > JB + 0.6 && e < J3)) ? crouch : 0
    J.hy -= 0.2 * crouch
    J.hf -= 0.13 * crouch
    J.hb -= 0.1 * crouch
    J.pitch += 0.1 * crouch
    J.rx = (J.rx || 0) + Math.sin(e * 24) * 0.09 * w
    J.yaw = mix(J.yaw, toCam * 0.35, crouch * (back ? 0 : 1))
    J.f = F0
  }
  J.tail = Math.sin(t * 13) * wag
  J.rx = (J.rx || 0) + Math.sin(t * 13 + 0.6) * 0.035 * wag
  J.sway = 0.35
  let tip = 0
  if (air >= 0) {
    const q = air,
      go = smooth(q, 0, 0.3) * (1 - smooth(q, 0.7, 1)),
      d = back ? -0.45 : 1
    J.f = [
      [0.18, 0.2 * go, 0.24 + 0.24 * go * d],
      [-0.18, 0.25 * go, 0.24 + 0.19 * go * d],
      [0.18, 0.1 * go, -0.78 - 0.2 * go * d],
      [-0.18, 0.06 * go, -0.78 - 0.25 * go * d],
    ]
    J.shoe = [-0.35 * go, -0.35 * go, 0.55 * go * d, 0.55 * go * d]
    J.hy = 1.2
    J.hz = 0.6
    J.hf = 0.68
    J.hb = 0.65
    J.pitch = back ? -0.12 : mix(-0.16, 0.12, q)
    J.jaw = back ? 0.06 : 0.3
    J.yaw = toCam * (back ? 0.8 : 0.4)
    J.roll = 0
    J.lid = 0
    J.sway = 1
    tip = back ? mix(-0.1, 0.06, q) : mix(-0.24, 0.17, q)
  }
  for (const k of ['hy', 'hz', 'hx', 'yaw', 'pitch', 'roll', 'hf', 'hb', 'bow', 'zb'])
    J[k] = spring(b, k, J[k], dt, k === 'roll' ? 26 : k === 'yaw' ? 13 : 16, 0.72)
  J.jaw = spring(b, 'jaw', J.jaw, dt, 24, 0.6)
  tip = spring(b, 'tip', tip, dt, 14, 0.8)
  const vy = (R.y - (s.py ?? R.y)) / Math.max(dt, 0.001)
  s.py = R.y
  J.pom = spring(b, 'pom', clamp(-vy * 0.09 - (b.v.pitch || 0) * 0.12, -0.9, 0.9), dt, 15, 0.22)
  J.pomz = spring(b, 'pomz', clamp((b.v.roll || 0) * 0.14, -0.8, 0.8), dt, 15, 0.22)
  J.ear += spring(b, 'er', clamp(vy * 0.05, -0.5, 0.5), dt, 16, 0.35)
  L.G.position.copy(R)
  L.G.rotation.set(0, s.yaw, 0)
  if (tip) {
    dQ.setFromAxisAngle(dB.set(1, 0, 0), tip)
    L.G.quaternion.multiply(dQ)
    /* turn about the middle of the body, not the feet */ dC.set(0, 0.8 * K, -0.27 * K)
    dB.copy(dC).applyQuaternion(L.G.quaternion).sub(dC.applyAxisAngle(UP3, s.yaw))
    L.G.position.sub(dB)
  }
  L.G.visible = e > IN - 0.02
  L.set(J, t)
  /* the string and the box */
  const sx = Math.sin(t * 1.7) * 0.05,
    down = ease(span(e, DROP, DROP + 0.55)),
    burn = span(e, FIRE, ENDF),
    len = s.S.y - 1.12 - (s.h[2] - 0.35),
    gone = e >= BANG
  s.box.visible = e > DROP - 0.05 && e < BANG + 2.2
  s.box.position.set(s.S.x + sx, s.S.y + (1 - down) * 5 + Math.sin(down * Math.PI * 2.5) * (1 - down) * 0.5, s.S.z)
  const near = span(e, ENDF, BANG)
  if (!gone) {
    s.box.rotation.set(
      Math.sin(t * 71) * 0.05 * near,
      Math.sin(t * 63) * 0.05 * near + 0.18,
      Math.sin(t * 1.7) * 0.03 + Math.cos(t * 67) * 0.06 * near,
    )
    s.box.scale.setScalar((tl2(s) ? 0.86 : 1) * (1 + near * 0.16 + Math.sin(t * 50) * 0.02 * near))
  }
  const roll = ease(span(e, DROP + 0.3, DROP + 1)),
    left = Math.ceil(s.ROW * (1 - burn))
  s.crk.visible = roll > 0 && burn < 1
  if (s.crk.visible) {
    let n = 0
    const y0 = s.box.position.y - 1.05 * s.box.scale.y
    for (let i = 0; i < left; i++) {
      const v = (i + 0.4) / s.ROW,
        y = y0 - v * len * roll,
        w = Math.sin(t * 2.2 - v * 2.6) * 0.1 * v,
        x = s.box.position.x + w,
        z = s.box.position.z + Math.cos(t * 1.9 - v * 2) * 0.06 * v
      for (let k = 0; k < 4; k++) {
        const an = (k * Math.PI) / 2 + (i % 2) * 0.78 + 0.4
        dE.set(Math.cos(an) * 0.62, 0, Math.sin(an) * 0.62)
        s.crk.setMatrixAt(
          n++,
          M.compose(dA.set(x + Math.sin(an) * -0.02, y, z), dQ.setFromEuler(dE), S.setScalar(1.22)),
        )
      }
    }
    s.crk.count = n
    s.crk.instanceMatrix.needsUpdate = true
  }
  const fy = s.box.position.y - 1.1 - (1 - burn) * len,
    v0 = 1 - burn
  dC.set(s.box.position.x + Math.sin(t * 2.2 - v0 * 2.6) * 0.1 * v0, fy, s.box.position.z)
  const lit = e > FIRE && e < BANG
  if (lit) {
    s.pop -= dt
    while (s.pop < 0) {
      s.pop += 0.042
      sfx.cracker(0.4 + Math.random() * 0.6)
      const o = s.fl[s.fi++ % s.fl.length]
      o.position.set(
        dC.x + (Math.random() - 0.5) * 0.55,
        dC.y + (Math.random() - 0.5) * 0.5,
        dC.z + 0.15 + Math.random() * 0.2,
      )
      o.userData = { t: 0, d: 0.1 + Math.random() * 0.08, k: 0.8 + Math.random() * 1.3 }
      fling(s, dC, 2, 2.2, ['#e62b1a', '#c81c0f', '#ff5a3c', '#ffd15a'], 0.055)
      spit(s, dC, 3, 4.2)
      if (Math.random() < 0.3) puff(s, dC)
    }
  }
  s.halo.position.copy(lit ? dC : dA.set(s.look.x, s.wy, -7.4))
  const after = e - BANG
  s.halo.material.opacity = lit ? 0.42 + Math.random() * 0.2 : gone ? 0.4 * Math.exp(-after * 1.1) : 0
  s.halo.scale.setScalar(lit ? 3 + Math.random() * 0.8 : s.vw * 1.25)
  L.U.lamp.value.copy(gone ? s.halo.position : dC)
  L.U.hot.value = lit ? 1.2 + Math.random() * 0.9 : gone ? 1.8 * Math.exp(-after * 1.1) + 0.3 : 0
  /* bang */
  if (gone) {
    const q = after
    for (const [o, d] of [
      [s.ha, -1],
      [s.hb, 1],
    ]) {
      o.position.set(d * q * 4.2, q * 2.2 - q * q * 5, q * 1.2)
      o.rotation.set(q * 3, q * 2 * d, -d * q * 4)
      o.scale.setScalar(Math.max(0.01, 1 - smooth(q, 0.2, 0.75)))
    }
    s.lid.position.set(q * 0.6, q * 8 - q * q * 5, -q * 1.5)
    s.lid.rotation.set(q * 5, q, q * 3)
    s.lid.scale.setScalar(Math.max(0.01, 1 - smooth(q, 0.9, 1.7)))
    s.fu.visible = q < 0.06
    const w = s.wd,
      z =
        q < 0.5
          ? 1.16 * (1 - Math.pow(1 - span(q, 0, 0.5), 3))
          : 1 + 0.16 * Math.exp(-(q - 0.5) * 5) * Math.cos((q - 0.5) * 13),
      k = ease(span(q, 0, 0.5))
    w.position.set(mix(s.S.x, s.look.x, k), mix(s.S.y - 0.5, s.wy, k) + Math.sin(t * 1.8) * 0.05, mix(-5.6, -7, k))
    w.scale.setScalar(Math.max(0.001, s.ws * z))
    w.rotation.set(Math.sin(t * 1.3) * 0.05, Math.sin(t * 0.9) * 0.13 + (1 - k) * -1.4, 0.03)
    w.children.forEach((o, i) => {
      const h = Math.max(0, Math.sin(t * 3.4 - i * 0.8)) * 0.018
      o.position.y = o.userData.at.y + h
      o.position.x = o.userData.at.x
    })
    s.ray.position.set(s.look.x, s.wy, -8.2)
    s.ray.scale.setScalar(s.vw * (tl2(s) ? 2.6 : 1.35) * (0.5 + 0.5 * ease(span(q, 0, 0.4))))
    s.ray.material.rotation = t * 0.12
    s.ray.material.opacity = 0.34 * smooth(q, 0, 0.3)
    if (q < 4 && Math.random() < dt * (small ? 18 : 30))
      fling(
        s,
        dA.set(s.look.x + (Math.random() - 0.5) * s.vw * 1.1, s.wy + 3, -6.5 + Math.random() * 3),
        1,
        0.5,
        ['#ffd15a', '#ffe9a0', '#ff4a30', '#ffb020'],
        0.085,
      )
  } else s.ray.material.opacity = 0
  tidy(s, dt, t)
  $('flash').style.opacity =
    e > BANG - 0.05 && e < BANG + 0.7 ? 0.8 * Math.pow(1 - span(e, BANG + 0.02, BANG + 0.42), 2) : 0
  if (e > OVER) bow()
}
const UP3 = V(0, 1, 0),
  tl2 = (s) => s.tl
const fling = (s, p, n, v, cols, k) => {
  for (let i = 0; i < n; i++) {
    if (s.bits.length >= s.PN) s.bits.shift()
    const a = Math.random() * TAU,
      u = Math.random()
    s.bits.push({
      p: p.clone(),
      v: V(Math.cos(a) * v * u, v * (0.2 + Math.random() * 0.6), Math.sin(a) * v * u * 0.7),
      a: Math.random() * 6,
      w: (Math.random() - 0.5) * 14,
      k: k * (0.7 + Math.random() * 0.8),
      t: 2.2 + Math.random() * 2.4,
      c: cols[(Math.random() * cols.length) | 0],
    })
  }
}
const spit = (s, p, n, v) => {
  for (let i = 0; i < n; i++) {
    if (s.sp.length >= s.SN) s.sp.shift()
    const a = Math.random() * TAU,
      z = Math.random() * 2 - 1,
      q = Math.sqrt(1 - z * z) * v * (0.4 + Math.random() * 0.6)
    s.sp.push({
      p: p.clone(),
      v: V(Math.cos(a) * q, z * v * 0.8, Math.sin(a) * q),
      t: 0,
      d: 0.25 + Math.random() * 0.5,
    })
  }
}
const puff = (s, p) => {
  const o = s.sm[(s.si = (s.si ?? -1) + 1) % s.sm.length]
  o.position.copy(p)
  o.position.x += (Math.random() - 0.5) * 0.4
  o.userData = { t: 0 }
}
function blast(s) {
  dA.copy(s.box.position)
  dA.y -= 0.5
  fling(s, dA, small ? 70 : 130, 6.5, ['#ffd15a', '#ffe9a0', '#ff4a30', '#ffb020', '#e62b1a'], 0.1)
  spit(s, dA, small ? 70 : 150, 11)
  for (let i = 0; i < 6; i++) puff(s, dA)
  s.fl.forEach((o, i) => {
    o.position.set(dA.x + (Math.random() - 0.5) * 2, dA.y + (Math.random() - 0.5) * 2, dA.z + 0.3)
    o.userData = { t: -i * 0.03, d: 0.35, k: 5 + Math.random() * 4 }
  })
}
function tidy(s, dt) {
  let n = 0
  s.bits = s.bits.filter((b) => {
    b.t -= dt
    if (b.t < 0 || b.p.y < -0.1) return false
    const f = Math.exp(-dt * 1.6)
    b.v.multiplyScalar(f)
    b.v.y -= 3.1 * dt
    b.p.addScaledVector(b.v, dt)
    b.p.x += Math.sin(b.a * 0.7) * dt * 0.4
    b.a += b.w * dt
    if (n < s.PN) {
      s.pap.setMatrixAt(
        n,
        M.compose(b.p, dQ.setFromEuler(dE.set(b.a, b.a * 0.6, b.a * 0.3)), S.setScalar(b.k * Math.min(1, b.t * 3))),
      )
      s.pap.setColorAt(n++, col.set(b.c))
    }
    return true
  })
  s.pap.count = n
  s.pap.instanceMatrix.needsUpdate = true
  if (s.pap.instanceColor) s.pap.instanceColor.needsUpdate = true
  n = 0
  s.sp = s.sp.filter((b) => {
    b.t += dt
    const q = b.t / b.d
    if (q >= 1) return false
    b.v.multiplyScalar(Math.exp(-dt * 3))
    b.v.y -= 5 * dt
    b.p.addScaledVector(b.v, dt)
    if (n < s.SN) {
      b.p.toArray(s.sP, n * 3)
      const h = 1 - q
      s.sC[n * 3] = 2.2 * h
      s.sC[n * 3 + 1] = 1.35 * h * h
      s.sC[n * 3 + 2] = 0.4 * h * h * h
      n++
    }
    return true
  })
  s.spk.geometry.setDrawRange(0, n)
  s.spk.geometry.attributes.position.needsUpdate = s.spk.geometry.attributes.color.needsUpdate = true
  s.spk.visible = n > 0
  for (const o of s.fl) {
    const u = o.userData
    u.t += dt
    const q = u.t / u.d
    o.material.opacity = q > 0 && q < 1 ? 1 - q : 0
    if (q > 0 && q < 1) o.scale.setScalar(u.k * (0.6 + q * 0.7))
  }
  for (const o of s.sm) {
    const u = o.userData
    u.t += dt
    const q = u.t / 1.7
    o.material.opacity = q < 1 ? 0.22 * (1 - q) * Math.min(1, q * 8) : 0
    o.position.y += dt * 0.55
    o.scale.setScalar(0.7 + q * 2.6)
  }
}
const fA = V(0, 0, 0),
  fB = V(0, 0, 0),
  win2 = (e, a, b) => smooth(e, a, a + 0.5) * (1 - smooth(e, b - 0.5, b))
function filming(t) {
  const s = epic,
    e = s.t,
    tl = s.tl,
    K = s.K,
    g = s.L.G.position
  if (e < IN + 0.35) {
    /* low over the water, poles coming up */ const k = ease(span(e, 0, IN + 0.35))
    q1.set(
      s.P[1].x + mix(tl ? 0.6 : 1.8, tl ? 0 : 0.4, k),
      mix(0.45, 0.8, k),
      s.P[1].z + mix(tl ? 10.5 : 8.2, tl ? 9.4 : 7, k),
    )
    q2.set(s.P[1].x + (tl ? -0.1 : 0), mix(0.8, 1.7, k), s.P[1].z)
  } else if (e < FACE - 0.12) {
    /* stay beside it, and let it be the one that moves */ const d = tl ? 10.2 : 8
    fA.set(g.x, s.gy + (tl ? 1.22 : 1.25) * K + (g.y - s.gy) * 0.3, g.z)
    if (e < IN + 1.2) fA.x = Math.max(fA.x, s.P[0].x - 0.3)
    if (s.fc !== 1) {
      ;(s.fo ??= V(0, 0, 0)).copy(fA)
      s.fc = 1
    }
    s.fo.lerp(fA, 1 - Math.exp(-5 * (s.dt || 0.016)))
    fB.copy(s.fo)
    const k = smooth(e, J1, J3)
    q1.set(
      fB.x + mix(1.2, 2, k),
      fB.y + mix(0.15, -0.35, k),
      fB.z + d - win2(e, J1 + HOP, J2) * 1.3 - win2(e, JB + 0.6, J3) * 1.1,
    )
    q2.set(fB.x + (tl ? 0.12 : 0.4), fB.y - win2(e, J1 + HOP, J2) * 0.18, fB.z)
  } else if (e < DROP - 0.02) {
    /* face to face */ const k = ease(span(e, FACE - 0.12, DROP)),
      an = mix(0.42, 0.62, k),
      d = mix(tl ? 6.5 : 4.9, tl ? 5.8 : 4.3, k)
    s.fc = 0
    fA.copy(s.R[2]).addScaledVector(s.u, 0.6 * K)
    fA.y += 1.2 * K
    q2.copy(fA)
    q2.y += 0.1
    q1.set(fA.x + Math.sin(an) * d * 0.9, fA.y + mix(-0.1, 0.25, k), fA.z + Math.cos(an) * d)
  } else if (e < BANG) {
    /* up with the flame */ const k = ease(span(e, FIRE + 0.2, ENDF)),
      z = mix(tl ? 12.6 : 10.2, tl ? 11.2 : 8.4, k)
    q1.set(s.look.x + mix(-0.9, 0.5, k), s.h[2] + mix(1.2, 1.6, k), -6 + z)
    q2.set(
      mix(s.look.x, s.look.x + (tl ? 0.25 : 0.6), k),
      mix(s.h[2] + (tl ? 2.3 : 1.95), s.h[2] + (tl ? 3.2 : 2.85), k),
      -6,
    )
  } else {
    const k = 1 - Math.pow(1 - span(e, BANG, BANG + 1.4), 3)
    q1.set(
      s.look.x + mix(0.6, 0, k) + Math.sin((e - BANG) * 0.5) * 0.5,
      s.look.y - 0.5,
      -6 + mix(tl ? 11.5 : 8.8, s.D, k) - 0.25 * (e - BANG),
    )
    q2.set(s.look.x, s.look.y + mix(0.4, 0, k), -6)
  }
  if (s.shake > 0.01) {
    q1.x += Math.sin(t * 67) * s.shake * 0.16
    q1.y += Math.cos(t * 59) * s.shake * 0.16
    q2.x += Math.sin(t * 43) * s.shake * 0.16
  }
  cp.copy(q1)
  cl.copy(q2)
}
