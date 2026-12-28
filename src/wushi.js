/* ---------- the dancing lion in 3D: the southern lion 南狮 you see at Chinese New Year in Malaysia. Two big furry brows, a fat furry lip, a mirror and red pompoms, sequin cloth with waves of soft fur, and two dancers in matching trousers.
   The fur is drawn the way games do it: the same shape again and again, each a little larger, with only the hairs left in ---------- */
function wushi(T, lite) {
  const O = Math.PI * 2,
    V = (x, y, z) => new T.Vector3(x, y, z),
    LEN = 1.3,
    LL = 0.86,
    R = '#e02a1a',
    G = '#ffc436',
    W = '#fffaf2',
    D = '#15100f',
    FN = lite ? 9 : 16
  let seed = 7
  const rr = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    rnd = (a, b) => a + rr() * (b - a),
    two = (f) => {
      f(1)
      f(-1)
    }
  const paint = (w, h, f) => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    f(c.getContext('2d'), w, h)
    const t = new T.CanvasTexture(c)
    t.colorSpace = T.SRGBColorSpace
    t.anisotropy = 8
    return t
  }
  /* gathers pieces with one colour per corner into a single shape */
  const kit = () => {
    const p = [],
      n = [],
      c = [],
      ix = [],
      cc = new T.Color(),
      k = {}
    k.geo = (g, col, m) => {
      const b = p.length / 3,
        P = g.attributes.position,
        N = g.attributes.normal,
        v = V(0, 0, 0),
        M = m || new T.Matrix4(),
        nm = new T.Matrix3().getNormalMatrix(M)
      cc.set(col)
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(M)
        p.push(v.x, v.y, v.z)
        v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize()
        n.push(v.x, v.y, v.z)
        c.push(cc.r, cc.g, cc.b)
      }
      const I = g.index
      if (I) for (let i = 0; i < I.count; i++) ix.push(b + I.getX(i))
      else for (let i = 0; i < P.count; i++) ix.push(b + i)
      return k
    }
    k.e = (col, at, rad, rx = 0, ry = 0, rz = 0) => {
      const m = Math.max(...rad),
        s = Math.round((m > 0.3 ? 32 : m > 0.12 ? 24 : m > 0.05 ? 16 : 10) * (lite ? 0.8 : 1))
      return k.geo(
        new T.SphereGeometry(1, s, Math.round(s * 0.7)),
        col,
        new T.Matrix4().compose(V(...at), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(...rad)),
      )
    }
    k.tube = (col, pts, r0, r1 = r0, seg = 14, sd = 8) => {
      const cv = new T.CatmullRomCurve3(pts.map((q) => (q.isVector3 ? q : V(...q)))),
        g = new T.TubeGeometry(cv, seg, 1, sd),
        P = g.attributes.position
      for (let i = 0; i <= seg; i++) {
        const o = cv.getPointAt(i / seg),
          r = typeof r0 === 'function' ? r0(i / seg) : r0 + ((r1 - r0) * i) / seg
        for (let j = 0; j <= sd; j++) {
          const q = i * (sd + 1) + j
          P.setXYZ(q, o.x + (P.getX(q) - o.x) * r, o.y + (P.getY(q) - o.y) * r, o.z + (P.getZ(q) - o.z) * r)
        }
      }
      return k.geo(g, col)
    }
    /* one long straight hair of the beard */
    k.hair = (b, d, len, r, col) => {
      const B = p.length / 3,
        S = 3,
        N = 3,
        q = V(0, 0, 0),
        t = V(0, 0, 0),
        a = V(1, 0, 0),
        e = V(0, 0, 0),
        o = V(0, 0, 0)
      cc.set(col)
      for (let i = 0; i <= S; i++) {
        const s = i / S
        o.copy(b).addScaledVector(d, len * s)
        o.y -= 0.12 * s * s * len
        t.copy(d)
        e.crossVectors(t, a).normalize()
        const rad = r * [1, 1, 0.8, 0.1][i]
        for (let j = 0; j < N; j++) {
          const f = (j / N) * O
          q.copy(a).multiplyScalar(Math.cos(f)).addScaledVector(e, Math.sin(f))
          p.push(o.x + q.x * rad, o.y + q.y * rad, o.z + q.z * rad)
          n.push(q.x * 0.5, q.y * 0.5 + 0.2, q.z * 0.5 + 0.6)
          const k2 = 0.72 + 0.28 * s
          c.push(cc.r * k2, cc.g * k2, cc.b * k2)
        }
      }
      for (let i = 0; i < S; i++)
        for (let j = 0; j < N; j++) {
          const x = B + i * N + j,
            y = B + i * N + ((j + 1) % N)
          ix.push(x, y, x + N, y, y + N, x + N)
        }
    }
    k.done = () => {
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
      g.setAttribute('normal', new T.Float32BufferAttribute(n, 3))
      g.setAttribute('color', new T.Float32BufferAttribute(c, 3))
      g.setIndex(ix)
      return g
    }
    return k
  }
  /* fur: soft rolls laid along lines. Each corner knows how long the hair is there, and where it sits on the roll so the hairs are evenly spread */
  const fur = () => {
    const p = [],
      n = [],
      c = [],
      u = [],
      l = [],
      ix = [],
      cc = new T.Color(),
      k = {}
    k.roll = (at, r, len, col, { seg = 30, sd = 9, closed = false, cap = true } = {}) => {
      seg = Math.round(seg * (lite ? 0.7 : 1))
      if (lite) sd = Math.max(6, sd - 2)
      const B = p.length / 3,
        P = [],
        rad = typeof r === 'function' ? r : () => r,
        ln = typeof len === 'function' ? len : () => len
      for (let i = 0; i <= seg; i++) P.push(at(i / seg))
      let s = 0
      const t = V(0, 0, 0),
        a = V(0, 0, 0),
        b = V(0, 0, 0),
        q = V(0, 0, 0),
        ref = V(0, 0, 0)
      cc.set(col)
      for (let i = 0; i <= seg; i++) {
        const e = i / seg,
          o = P[i]
        if (i) s += o.distanceTo(P[i - 1])
        t.copy(P[closed ? (i + 1) % seg : Math.min(seg, i + 1)])
          .sub(P[closed ? (i - 1 + seg) % seg : Math.max(0, i - 1)])
          .normalize()
        if (!i) {
          ref.set(0.31, 0.87, 0.38)
          a.crossVectors(ref, t).normalize()
        } else a.addScaledVector(t, -a.dot(t)).normalize()
        b.crossVectors(t, a)
        const R0 = rad(e) * (cap && !closed ? Math.sqrt(Math.max(0.02, 1 - Math.pow(Math.abs(e * 2 - 1), 7))) : 1)
        for (let j = 0; j <= sd; j++) {
          const f = (j / sd) * O
          q.copy(a).multiplyScalar(Math.cos(f)).addScaledVector(b, Math.sin(f))
          p.push(o.x + q.x * R0, o.y + q.y * R0, o.z + q.z * R0)
          if (cap && !closed)
            q.addScaledVector(t, Math.pow(Math.abs(e * 2 - 1), 7) * Math.sign(e * 2 - 1) * 1.2).normalize()
          n.push(q.x, q.y, q.z)
          c.push(cc.r, cc.g, cc.b)
          u.push(s, (j / sd) * Math.max(0.12, Math.round(rad(e) * O * 8) / 8))
          l.push(ln(e))
        }
      }
      for (let i = 0; i < seg; i++)
        for (let j = 0; j < sd; j++) {
          const x = B + i * (sd + 1) + j
          ix.push(x, x + 1, x + sd + 1, x + 1, x + sd + 2, x + sd + 1)
        }
      return k
    }
    k.ball = (at, r, len, col) => {
      const g = new T.SphereGeometry(1, lite ? 12 : 18, lite ? 8 : 12),
        B = p.length / 3,
        P = g.attributes.position,
        U = g.attributes.uv
      cc.set(col)
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i),
          y = P.getY(i),
          z = P.getZ(i)
        p.push(at[0] + x * r, at[1] + y * r, at[2] + z * r)
        n.push(x, y, z)
        c.push(cc.r, cc.g, cc.b)
        u.push(U.getX(i) * O * r * 1.1, U.getY(i) * Math.PI * r * 1.1)
        l.push(len)
      }
      for (let i = 0; i < g.index.count; i++) ix.push(B + g.index.getX(i))
      return k
    }
    k.done = () => {
      const g = new T.BufferGeometry()
      for (const [m, a, s] of [
        ['position', p, 3],
        ['normal', n, 3],
        ['color', c, 3],
        ['uv', u, 2],
        ['fl', l, 1],
      ])
        g.setAttribute(m, new T.Float32BufferAttribute(a, s))
      g.setIndex(ix)
      return g
    }
    return k
  }
  const line = (pts) => {
      const c = new T.CatmullRomCurve3(pts.map((q) => V(...q)))
      return (t) => c.getPointAt(Math.min(1, Math.max(0, t)))
    },
    loop = (x, y, z, rx, ry, ax = 0, ay = 0) => {
      const e = new T.Euler(ax, ay, 0),
        v = V(x, y, z)
      return (t) =>
        V(Math.cos(t * O) * rx, Math.sin(t * O) * ry, 0)
          .applyEuler(e)
          .add(v)
    }

  /* ---- head. The middle of the skull is the origin ---- */
  const SR = [0.56, 0.52, 0.5],
    skull = new T.SphereGeometry(1, lite ? 34 : 48, lite ? 24 : 34)
  skull.scale(...SR)
  skull.translate(0, 0.1, 0)
  {
    const P = skull.attributes.position,
      U = skull.attributes.uv
    for (let i = 0; i < P.count; i++) U.setXY(i, 0.5 + P.getX(i) / 1.2, 0.5 + (P.getY(i) - 0.1) / 1.12)
  }
  /* red lacquer with painted flames, black outlines and gold */
  const faceT = paint(512, 512, (c, S) => {
    const u = S / 1.2,
      X = (x) => S * (0.5 + x / 1.2),
      Y = (y) => S * (0.5 - (y - 0.1) / 1.12)
    c.fillStyle = '#d8230f'
    c.fillRect(0, 0, S, S)
    c.lineJoin = c.lineCap = 'round'
    const curl = (x, y, r, a, s, col, w) => {
      c.strokeStyle = col
      c.lineWidth = w * u
      c.beginPath()
      for (let i = 0; i <= 34; i++) {
        const q = i / 34,
          t = a + q * 7.5 * s,
          k = r * (1 - q * 0.88)
        c.lineTo(X(x + Math.cos(t) * k), Y(y + Math.sin(t) * k))
      }
      c.stroke()
    }
    for (const s of [1, -1]) {
      for (const [x, y, r, a] of [
        [0.4, -0.06, 0.1, 0],
        [0.5, 0.3, 0.09, 1],
        [0.47, 0.47, 0.08, 2],
        [0.3, 0.58, 0.08, 0.5],
        [0.17, -0.02, 0.06, 1.5],
      ])
        for (const [col, w] of [
          [D, 0.052],
          [G, 0.03],
          ['#fff3c8', 0.01],
        ])
          curl(x * s, y, r, s > 0 ? a : Math.PI - a, s, col, w)
      for (let i = 0; i < 5; i++)
        for (const [col, w] of [
          [D, 0.045],
          [i % 2 ? '#ffe06a' : '#ff7a2a', 0.026],
        ]) {
          c.strokeStyle = col
          c.lineWidth = w * u
          c.beginPath()
          c.moveTo(X(s * (0.24 + i * 0.05)), Y(-0.02 - i * 0.012))
          c.quadraticCurveTo(
            X(s * (0.36 + i * 0.045)),
            Y(-0.1 + i * 0.03),
            X(s * (0.44 + i * 0.05)),
            Y(0.06 + i * 0.04),
          )
          c.stroke()
        }
    }
    for (const [col, k] of [
      [D, 1],
      [G, 0.84],
      ['#d8230f', 0.6],
    ]) {
      c.fillStyle = col
      c.beginPath()
      c.moveTo(X(0), Y(0.66))
      c.bezierCurveTo(X(0.13 * k), Y(0.55), X(0.07 * k), Y(0.35), X(0.1 * k), Y(0.05))
      c.lineTo(X(-0.1 * k), Y(0.05))
      c.bezierCurveTo(X(-0.07 * k), Y(0.35), X(-0.13 * k), Y(0.55), X(0), Y(0.66))
      c.fill()
    }
    c.fillStyle = G
    for (let i = 0; i < 5; i++) {
      c.beginPath()
      c.ellipse(X(0), Y(0.56 - i * 0.075), u * 0.022, u * 0.016, 0, 0, O)
      c.fill()
    }
    c.fillStyle = '#4c0a12'
    c.fillRect(0, Y(-0.17), S, S)
  })
  const eyeT = paint(256, 256, (c, S) => {
    const h = S / 2,
      disc = (r, f, x = 0, y = 0) => {
        c.fillStyle = f
        c.beginPath()
        c.arc(h + x * h, h + y * h, r * h, 0, O)
        c.fill()
      }
    c.fillStyle = '#fff'
    c.fillRect(0, 0, S, S)
    disc(0.93, D)
    disc(0.86, G)
    disc(0.8, D)
    disc(0.755, '#fff')
    disc(0.56, D)
    disc(0.52, '#7a3a10')
    const g = c.createRadialGradient(h, h * 1.3, 4, h, h * 1.1, h * 0.5)
    g.addColorStop(0, '#ffb52e')
    g.addColorStop(1, '#8a3c08')
    c.fillStyle = g
    c.beginPath()
    c.arc(h, h, h * 0.49, 0, O)
    c.fill()
    disc(0.385, D)
    disc(0.15, '#fff', -0.17, -0.2)
    disc(0.07, '#fff', 0.17, 0.16)
  })
  const HV = kit(),
    HF = fur(),
    lipP = line([
      [-0.6, 0.1, 0.0],
      [-0.57, -0.07, 0.22],
      [-0.37, -0.185, 0.47],
      [0, -0.215, 0.6],
      [0.37, -0.185, 0.47],
      [0.57, -0.07, 0.22],
      [0.6, 0.1, 0.0],
    ])
  HV.e(R, [0, -0.03, 0.2], [0.5, 0.12, 0.44]).e('#6b0d18', [0, -0.2, 0.06], [0.46, 0.2, 0.4])
  HF.roll(
    lipP,
    (t) => 0.058 + 0.03 * Math.sin(t * Math.PI),
    (t) => 0.095 + 0.025 * Math.sin(t * Math.PI),
    W,
    { seg: 46, sd: 11 },
  )
  /* the brows: wide furry arches that stand up over the eyes */
  two((s) =>
    HF.roll(
      line([
        [0.155 * s, 0.2, 0.535],
        [0.148 * s, 0.4, 0.53],
        [0.215 * s, 0.59, 0.45],
        [0.385 * s, 0.655, 0.33],
        [0.555 * s, 0.53, 0.25],
        [0.615 * s, 0.32, 0.22],
        [0.585 * s, 0.14, 0.24],
      ]),
      (t) => 0.034 + 0.088 * Math.pow(Math.sin(Math.min(1, t * 1.04 + 0.02) * Math.PI), 1.5),
      (t) => 0.055 + 0.075 * Math.pow(Math.sin(Math.min(1, t * 1.02) * Math.PI), 1.2),
      W,
      { seg: 40, sd: 11 },
    ),
  )
  /* nose: three furry loops, the middle one with a painted plate */
  HV.e(G, [0, -0.02, 0.61], [0.092, 0.105, 0.08])
    .e(R, [0, -0.012, 0.645], [0.068, 0.08, 0.066])
    .e(G, [0, -0.005, 0.69], [0.034, 0.046, 0.03])
  HF.roll(loop(0, -0.02, 0.635, 0.112, 0.124, -0.12), 0.017, 0.04, W, { seg: 20, sd: 7, closed: true })
  two((s) => {
    HV.e(D, [0.215 * s, -0.045, 0.565], [0.082, 0.072, 0.05], 0, 0.35 * s)
      .e(G, [0.217 * s, -0.043, 0.58], [0.066, 0.057, 0.05], 0, 0.35 * s)
      .e(R, [0.22 * s, -0.041, 0.597], [0.044, 0.038, 0.045], 0, 0.35 * s)
    HF.roll(loop(0.217 * s, -0.042, 0.59, 0.09, 0.077, 0, 0.35 * s), 0.015, 0.036, W, { seg: 16, sd: 7, closed: true })
    HF.ball([0.105 * s, 0.135, 0.615], 0.045, 0.04, '#e5241a')
  })
  HV.e(G, [0, 0.31, 0.525], [0.098, 0.098, 0.05], -0.25)
    .e('#f4fbff', [0, 0.314, 0.547], [0.072, 0.072, 0.04], -0.25)
    .e('#a9c6d6', [0.012, 0.3, 0.557], [0.058, 0.056, 0.036], -0.25)
    .e('#ffffff', [-0.026, 0.342, 0.583], [0.018, 0.014, 0.01])
  HF.roll(loop(0, 0.308, 0.53, 0.112, 0.112, -0.25), 0.02, 0.045, '#e5241a', { seg: 18, sd: 7, closed: true })
  /* horn, round-tipped, with a furry collar */
  HV.tube(
    R,
    [
      [0, 0.56, 0.16],
      [0, 0.72, 0.17],
      [0, 0.83, 0.13],
    ],
    (t) => 0.092 - 0.03 * t,
    0,
    12,
    14,
  ).e(R, [0, 0.835, 0.128], [0.066, 0.062, 0.066])
  for (const t of [0.66, 0.75])
    HV.tube(
      G,
      Array.from({ length: 15 }, (_, i) =>
        V(Math.cos((i / 14) * O) * 0.086, t, 0.165 + Math.sin((i / 14) * O) * 0.086),
      ),
      0.012,
      0.012,
      18,
      5,
    )
  HF.roll((t) => V(Math.cos(t * O) * 0.115, 0.6, 0.16 + Math.sin(t * O) * 0.1), 0.034, 0.075, W, {
    seg: 18,
    sd: 8,
    closed: true,
  })
  HF.ball([0, 0.905, 0.12], 0.04, 0.05, '#e5241a')
  /* red rosettes on the cheeks, and a deep collar of fur at the back */
  two((s) => {
    HF.roll(
      (t) => V((0.565 + 0.03 * Math.sin(t * O)) * s, 0.2 + Math.sin(t * O) * 0.1, -0.08 + Math.cos(t * O) * 0.1),
      0.026,
      0.055,
      '#e5241a',
      { seg: 18, sd: 7, closed: true },
    )
    HV.e(G, [0.565 * s, 0.2, -0.08], [0.03, 0.075, 0.075])
  })
  HF.roll(
    (t) => {
      const a = t * O
      return V(Math.cos(a) * 0.5, 0.07 + Math.sin(a) * 0.47, -0.2)
    },
    0.06,
    0.12,
    W,
    { seg: 44, sd: 9, closed: true },
  )
  const JW = kit(),
    JF = fur(),
    low = line([
      [-0.47, 0.06, -0.02],
      [-0.45, -0.0, 0.2],
      [-0.28, -0.03, 0.41],
      [0, -0.035, 0.5],
      [0.28, -0.03, 0.41],
      [0.45, 0, 0.2],
      [0.47, 0.06, -0.02],
    ])
  JW.e('#7a0f1c', [0, 0, 0.18], [0.42, 0.045, 0.32])
    .e(R, [0, -0.055, 0.18], [0.43, 0.07, 0.33])
    .e('#ff6b7a', [0, 0.045, 0.26], [0.18, 0.05, 0.24], -0.08)
    .e('#e84a5f', [0, 0.085, 0.3], [0.016, 0.012, 0.16], -0.08)
  for (let i = 0; i < 9; i++) {
    const a = (i / 8 - 0.5) * 2.1
    JW.e('#fff', [Math.sin(a) * 0.385, 0.055, 0.14 + Math.cos(a) * 0.32], [0.036, 0.035, 0.022], 0, a)
  }
  JF.roll(low, (t) => 0.05 + 0.018 * Math.sin(t * Math.PI), 0.105, W, { seg: 36, sd: 9 })
  {
    const m = lite ? 110 : 230
    for (let i = 0; i < m; i++) {
      const a = (rr() - 0.5) * 1.7,
        q = rr()
      JW.hair(
        V(Math.sin(a) * 0.34 * q, -0.07 - 0.02 * rr(), 0.12 + Math.cos(a) * 0.34 * q),
        V(rnd(-0.1, 0.1) + Math.sin(a) * 0.12, -1, rnd(-0.02, 0.22)).normalize(),
        rnd(0.34, 0.52) * (1 - 0.35 * Math.abs(a)),
        lite ? 0.0125 : 0.0085,
        rr() < 0.7 ? '#fff8ea' : '#f1dfbd',
      )
    }
  }
  /* lids close like shutters, with a gold edge and lashes of fur */
  const LD = kit(),
    LF = fur(),
    EY = [0.315, 0.215, 0.365],
    ER = [0.212, 0.226, 0.18]
  two((s) => {
    LD.geo(
      new T.SphereGeometry(1, 24, 12, 0, O, 0, Math.PI * 0.5),
      '#e8402c',
      new T.Matrix4().compose(
        V(EY[0] * s, 0, 0),
        new T.Quaternion().setFromEuler(new T.Euler(0, 0.3 * s, 0, 'YXZ')),
        V(ER[0] + 0.02, ER[1] + 0.02, ER[2] + 0.03),
      ),
    )
    const ed = (t) => {
      const a = (t - 0.5) * 2.9
      return V(Math.sin(a) * (ER[0] + 0.024), 0, Math.cos(a) * (ER[2] + 0.034))
        .applyEuler(new T.Euler(0, 0.3 * s, 0))
        .add(V(EY[0] * s, 0, 0))
    }
    LD.tube(
      G,
      Array.from({ length: 11 }, (_, i) => ed(i / 10)),
      0.014,
      0.014,
      18,
      6,
    )
    LF.roll(ed, 0.014, 0.06, W, { seg: 16, sd: 6 })
  })
  const EF = fur(),
    EV = kit()
  two((s) => {
    EV.e(D, [0.56 * s, 0.03, 0], [0.075, 0.1, 0.04], 0, 0.5 * s)
      .e(G, [0.562 * s, 0.03, 0.02], [0.055, 0.078, 0.035], 0, 0.5 * s)
      .e(R, [0.564 * s, 0.03, 0.035], [0.032, 0.05, 0.03], 0, 0.5 * s)
    EF.roll(loop(0.56 * s, 0.03, 0.01, 0.095, 0.125, 0, 0.5 * s), 0.032, 0.085, W, { seg: 20, sd: 8, closed: true })
  })

  /* ---- body: drawn straight, then bent along a curve on the graphics card. z runs from the neck to the tail. It is closed underneath, so there is never a gap ---- */
  const prof = (t) =>
      (0.41 + 0.03 * Math.sin(t * Math.PI)) *
      (t < 0.86 ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.86) / 0.14, 2)))),
    ring = (z, a, o = 0) => {
      const t = Math.min(1, Math.max(0, z / LEN)),
        r = prof(t) + o
      return V(Math.sin(a) * r, Math.cos(a) * r * (Math.cos(a) < 0 ? 0.82 : 1), z)
    }
  const shell = (L, nz, na, f) => {
    const p = [],
      n = [],
      u = [],
      ix = [],
      a1 = V(0, 0, 0),
      b1 = V(0, 0, 0)
    for (let i = 0; i <= nz; i++)
      for (let j = 0; j <= na; j++) {
        const z = (i / nz) * L,
          a = (j / na - 0.5) * O,
          q = f(z, a)
        p.push(q.x, q.y, q.z)
        a1.copy(f(z, a + 0.02)).sub(f(z, a - 0.02))
        b1.copy(f(Math.min(L, z + 0.02), a)).sub(f(Math.max(0, z - 0.02), a))
        a1.cross(b1).normalize()
        if (a1.lengthSq() < 0.5) a1.set(0, 0, 1)
        n.push(a1.x, a1.y, a1.z)
        u.push(j / na, z)
      }
    for (let i = 0; i < nz; i++)
      for (let j = 0; j < na; j++) {
        const x = i * (na + 1) + j
        ix.push(x, x + 1, x + na + 1, x + 1, x + na + 2, x + na + 1)
      }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(n, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(u, 2))
    g.setIndex(ix)
    return g
  }
  const bodyG = shell(LEN, lite ? 22 : 34, lite ? 26 : 40, (z, a) => ring(z, a))
  /* sequins */
  const cloth = (w, h, base) =>
      paint(w, h, (c, W0, H0) => {
        c.fillStyle = base
        c.fillRect(0, 0, W0, H0)
        const r = 8
        for (let y = 0; y < H0 / r; y++)
          for (let x = 0; x < W0 / r; x++) {
            const q = rr()
            c.fillStyle = q < 0.16 ? '#ffe08a' : q < 0.4 ? '#ff6a3c' : q < 0.7 ? '#f03a24' : '#c91d10'
            c.beginPath()
            c.arc((x + 0.5 + (y % 2) * 0.5) * r, (y + 0.5) * r, r * 0.46, 0, O)
            c.fill()
            c.fillStyle = '#ffffff66'
            c.beginPath()
            c.arc((x + 0.38 + (y % 2) * 0.5) * r, (y + 0.36) * r, r * 0.13, 0, O)
            c.fill()
          }
      }),
    bodyT = cloth(512, 256, '#a3140a'),
    legT = cloth(256, 256, '#a3140a')
  for (const t of [bodyT, legT]) t.wrapS = t.wrapT = T.RepeatWrapping
  const BF = fur(),
    BP = kit()
  ;[0.12, 0.29, 0.46, 0.63, 0.79].forEach((t, i) => {
    const f = (u) => {
      const a = (u - 0.5) * 2 * 2.75
      return ring(t * LEN + 0.062 * Math.cos(a * 6), a, 0.012)
    }
    BF.roll(f, 0.024, 0.078, W, { seg: lite ? 58 : 72, sd: 7 })
    BP.tube(
      i % 2 ? G : '#ff6a2a',
      Array.from({ length: 35 }, (_, j) => {
        const a = (j / 34 - 0.5) * 2 * 2.7
        return ring(t * LEN + 0.062 * Math.cos(a * 6) + 0.06, a, 0.008)
      }),
      0.012,
      0.012,
      lite ? 46 : 64,
      5,
    )
  })
  BF.roll((u) => ring(0.905 * LEN, (u - 0.5) * O, 0.0), 0.024, 0.08, W, { seg: 40, sd: 7, closed: true })
  BF.roll(
    line([
      [0, 0.22, LEN - 0.06],
      [0, 0.36, LEN + 0.05],
      [0, 0.5, LEN + 0.09],
    ]),
    (t) => 0.045 + 0.045 * t,
    0.09,
    W,
    { seg: 14, sd: 8 },
  )
  BF.ball([0, 0.56, LEN + 0.1], 0.06, 0.08, '#e5241a')
  /* ---- legs: wide trousers in the same cloth and fur, all the way down to the shoes ---- */
  const lr = (t) => 0.16 + 0.035 * Math.sin(t * Math.PI) + 0.015 * t,
    legP = (z, a, o = 0) => {
      const r = lr(z / LL) + o
      return V(Math.sin(a) * r, Math.cos(a) * r, z)
    },
    legG = shell(LL, lite ? 12 : 18, lite ? 14 : 20, (z, a) => legP(z, a)),
    GF = fur()
  ;[0.32, 0.56, 0.8, 0.985].forEach((t, i) =>
    GF.roll(
      (u) => {
        const a = u * O
        return legP(t * LL + 0.028 * Math.cos(a * 4), a, 0.008)
      },
      0.022,
      i === 3 ? 0.04 : 0.066,
      W,
      { seg: lite ? 26 : 34, sd: 7, closed: true },
    ),
  )
  const sh = kit()
      .e('#e9edf2', [0, 0.075, 0.07], [0.1, 0.078, 0.17])
      .e('#fff', [0, 0.028, 0.07], [0.106, 0.028, 0.178])
      .e('#ffffff', [0.03, 0.12, 0.12], [0.02, 0.012, 0.03]),
    SF = fur().ball([0, 0.15, 0.13], 0.04, 0.045, '#ff6a2a')

  /* ---- put together ---- */
  const lampU = { lamp: { value: V(0, 0, 0) }, hot: { value: 0 }, wind: { value: V(0, 0, 0) }, fn: { value: FN } },
    bendU = (L) => ({
      b0: { value: V(0, 1, 0.3) },
      b1: { value: V(0, 1.1, 0) },
      b2: { value: V(0, 1.1, -0.5) },
      b3: { value: V(0, 1, -0.9) },
      bl: { value: L },
      sw: { value: 0 },
      ph: { value: 0 },
      tail: { value: 0 },
    }),
    U = { ...bendU(LEN), ...lampU }
  const mat = (o = {}, bend = null, hairy = false) => {
    const m = new T.MeshLambertMaterial(o)
    m.onBeforeCompile = (q) => {
      Object.assign(q.uniforms, lampU, bend || {})
      let v =
        'varying vec3 wP;uniform vec3 wind;uniform float fn;' +
        (bend ? 'uniform vec3 b0,b1,b2,b3;uniform float bl,sw,ph,tail;' : '') +
        (hairy ? `attribute float fl;varying float hh;varying vec2 fu;` : 'varying vec2 sq;') +
        '\n' +
        q.vertexShader
      const grow = hairy
        ? `float hq=(float(gl_InstanceID)+.5)/fn;hh=hq;fu=uv;vec3 P0=position+normal*fl*hq;P0.y-=fl*.42*hq*hq;`
        : `vec3 P0=position;sq=uv;`
      v = v
        .replace(
          '#include <beginnormal_vertex>',
          grow +
            (bend
              ? `float tt=clamp(P0.z/bl,0.,1.),uu=1.-tt;vec3 cc=uu*uu*uu*b0+3.*uu*uu*tt*b1+3.*uu*tt*tt*b2+tt*tt*tt*b3,tg=normalize(3.*uu*uu*(b1-b0)+6.*uu*tt*(b2-b1)+3.*tt*tt*(b3-b2)),sd=normalize(vec3(1.,0.,0.)-tg*tg.x),upv=cross(sd,tg);vec3 objectNormal=-sd*normal.x+upv*normal.y+tg*normal.z;`
              : 'vec3 objectNormal=normal;'),
        )
        .replace(
          '#include <begin_vertex>',
          (bend
            ? `vec3 transformed=cc+tg*(P0.z-tt*bl)-sd*P0.x+upv*P0.y;transformed+=sd*tail*.3*step(bl*.96,P0.z)*smoothstep(.3,.55,P0.y);`
            : 'vec3 transformed=P0;') +
            (hairy ? `transformed+=(wind+vec3(sin(uv.x*9.+wind.y*3.),cos(uv.y*11.),0.)*.12)*fl*hq*hq;` : ''),
        )
        .replace(
          '#include <fog_vertex>',
          `#include <fog_vertex>
    wP=(modelMatrix*vec4(transformed,1.)).xyz;`,
        )
      q.vertexShader = v
      let f =
        'varying vec3 wP;uniform vec3 lamp;uniform float hot;' +
        (hairy
          ? `varying float hh;varying vec2 fu;vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}`
          : 'varying vec2 sq;') +
        '\n' +
        q.fragmentShader
      if (hairy)
        f = f.replace(
          '#include <color_fragment>',
          `#include <color_fragment>
    {vec2 g=fu*${lite ? '44.' : '58.'};g+=(h2(floor(fu*9.))-.5)*hh*.9;vec2 id=floor(g),r=h2(id);vec2 o=fract(g)-.5-(r-.5)*.5;float L=.55+.45*r.y,k=hh/L;if(k>1.||length(o)>.62*sqrt(1.-k)+.05)discard;diffuseColor.rgb*=mix(.64,1.1,smoothstep(0.,.7,hh))*(.95+.1*r.x);}`,
        )
      else if (o.map && bend)
        f = f.replace(
          '#include <map_fragment>',
          `#include <map_fragment>
    {vec2 c=floor(sq*vec2(${bend.bl.value > 1 ? '64.' : '32.'},32.));float s=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5);diffuseColor.rgb+=vec3(1.,.82,.45)*smoothstep(.86,1.,sin(s*40.+dot(normalize(vViewPosition),vec3(9.,13.,5.))*3.+wP.x*3.))*.75;}`,
        )
      f = f.replace(
        '#include <opaque_fragment>',
        `float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);vec3 LD=lamp-wP;float dd=dot(LD,LD);vec3 lv=normalize((viewMatrix*vec4(LD,0.)).xyz);
    outgoingLight+=diffuseColor.rgb*(vec3(${hairy ? '.30,.285,.265' : '.17,.155,.14'})+vec3(.36,.33,.29)*max(0.,dot(normal,normalize(vViewPosition+vec3(-1.5,2.5,0.))))+rim*vec3(${hairy ? '.12,.13,.15' : '.26,.28,.32'}))+diffuseColor.rgb*vec3(1.,.62,.26)*hot*${hairy ? '.42' : '1.'}*(.35+.65*max(0.,dot(normal,lv)))/(1.+dd*.22);\n#include <opaque_fragment>`,
      )
      q.fragmentShader = f
    }
    m.customProgramCacheKey = () =>
      'wushi2' + (bend ? 1 : 0) + (hairy ? 1 : 0) + (o.map ? (bend?.bl.value > 1 ? 2 : 1) : 0)
    return m
  }
  const vc = mat({ vertexColors: true }),
    G0 = new T.Group(),
    head = new T.Group(),
    mesh = (g, m, p = head, x = 0, y = 0, z = 0) => {
      const o = new T.Mesh(g, m)
      o.position.set(x, y, z)
      o.frustumCulled = false
      p.add(o)
      return o
    },
    hf = mat({ vertexColors: true }, null, true)
  const furry = (k, m, p = head, x = 0, y = 0, z = 0) => {
      const o = new T.InstancedMesh(k.done(), m, FN),
        I = new T.Matrix4()
      for (let i = 0; i < FN; i++) o.setMatrixAt(i, I)
      o.position.set(x, y, z)
      o.frustumCulled = false
      p.add(o)
      o.userData.fur = true
      return o
    },
    pair = (k, f, x, y, z) => {
      const g = new T.Group()
      g.position.set(x, y, z)
      mesh(k.done(), vc, g)
      if (f) furry(f, hf, g)
      head.add(g)
      return g
    }
  mesh(skull, mat({ map: faceT }))
  mesh(HV.done(), vc)
  furry(HF, hf)
  const em = mat({ map: eyeT })
  two((s) => {
    const g = new T.SphereGeometry(1, lite ? 22 : 32, lite ? 16 : 22),
      P = g.attributes.position,
      Q = g.attributes.uv
    for (let i = 0; i < P.count; i++) Q.setXY(i, 0.5 + P.getX(i) * 0.5, 0.5 + P.getY(i) * 0.5)
    const o = mesh(g, em, head, EY[0] * s, EY[1], EY[2])
    o.scale.set(...ER)
    o.rotation.y = 0.3 * s
  })
  const jaw = pair(JW, JF, 0, -0.17, 0.02),
    lid = pair(LD, LF, 0, EY[1], EY[2]),
    ears = pair(EV, EF, 0, 0.42, -0.12),
    poms = new T.Group()
  G0.add(head)
  mesh(bodyG, mat({ map: bodyT, side: T.DoubleSide }, U), G0)
  mesh(BP.done(), mat({ vertexColors: true }, U), G0)
  furry(BF, mat({ vertexColors: true }, U, true), G0)
  const furG = GF.done(),
    lg = [0, 1, 2, 3].map(() => {
      const u = { ...bendU(LL) }
      mesh(legG, mat({ map: legT, side: T.DoubleSide }, u), G0)
      const o = new T.InstancedMesh(furG, mat({ vertexColors: true }, u, true), FN),
        I = new T.Matrix4()
      for (let i = 0; i < FN; i++) o.setMatrixAt(i, I)
      o.frustumCulled = false
      o.userData.fur = true
      G0.add(o)
      const s = new T.Group()
      mesh(sh.done(), vc, s)
      furry(SF, hf, s)
      G0.add(s)
      return { u, s }
    })
  const hip = V(0, 0, 0),
    ft = V(0, 0, 0),
    kn = V(0, 0, 0),
    dv = V(0, 0, 0),
    bx = V(0, 0, 0),
    v = V(0, 0, 0),
    A = 0.4,
    wv = V(0, 0, 0),
    wo = V(0, 0, 0),
    hp = V(0, 0, 0)
  let first = true
  /* s: where everything is, in the lion's own units with its feet at 0. See the scene for how it moves */
  const rest = () => ({
    hx: 0,
    hy: 1.16,
    hz: 0.5,
    yaw: 0,
    pitch: 0,
    roll: 0,
    jaw: 0.12,
    lid: 0,
    ear: 0,
    pom: 0,
    pomz: 0,
    hf: 0.62,
    hb: 0.62,
    zf: 0.24,
    zb: -0.78,
    bow: 0.1,
    tail: 0,
    sway: 0.3,
    f: [
      [0.2, 0, 0.24],
      [-0.2, 0, 0.24],
      [0.2, 0, -0.78],
      [-0.2, 0, -0.78],
    ],
    rear: 0,
    shoe: [0, 0, 0, 0],
  })
  function set(s, t) {
    const r = s.rear,
      mx = (a, b) => a + (b - a) * r
    head.position.set(s.hx, mx(s.hy, s.hy + 0.8), mx(s.hz, s.hz - 0.56))
    head.rotation.set(s.pitch, s.yaw, s.roll, 'YXZ')
    jaw.rotation.x = Math.max(-0.02, s.jaw * 1.15 - 0.1)
    jaw.position.set(0, -0.17 - Math.max(0, s.jaw - 0.08) * 0.42, 0.02 + Math.max(0, s.jaw - 0.08) * 0.05)
    lid.rotation.x = -1.25 + s.lid * 1.8
    lid.visible = s.lid > 0.03
    ears.rotation.x = s.ear
    const hfy = mx(s.hf, 1.2),
      zf = mx(s.zf, -0.46)
    v.set(0, -0.05, -0.16).applyQuaternion(head.quaternion)
    U.b0.value.copy(head.position).add(v)
    U.b3.value.set(s.hx * -0.2 + (s.rx || 0), s.hb + mx(0.3, 0.16), s.zb - mx(0.36, 0.36))
    U.b1.value.set(s.hx * 0.6, mx(Math.max(s.hf + 0.34, s.hy - 0.16) + s.bow * 0.5, hfy + 0.42), mx(s.zf - 0.06, -0.7))
    U.b2.value.set((s.rx || 0) * 0.6, mx(s.hb + 0.36 + s.bow, 1.02), mx(s.zb + 0.36, -1.12))
    U.ph.value = t
    U.tail.value = s.tail
    /* the fur trails a little behind the head as it moves */
    hp.copy(head.position)
    if (first) {
      wo.copy(hp)
      first = false
    }
    wv.lerp(v.copy(wo).sub(hp).multiplyScalar(5), 0.25)
    wo.copy(hp)
    lampU.wind.value.set(
      Math.max(-0.7, Math.min(0.7, wv.x)),
      Math.max(-0.7, Math.min(0.7, wv.y)),
      Math.max(-0.7, Math.min(0.7, wv.z)),
    )
    for (let i = 0; i < 4; i++) {
      const fr = i < 2,
        sx = i % 2 ? -1 : 1,
        F = s.f[i],
        L = lg[i]
      hip.set(0.15 * sx + (fr ? s.hx * 0.4 : (s.rx || 0) * 0.6), (fr ? hfy : s.hb) + 0.14, fr ? zf : s.zb)
      ft.set(
        fr ? F[0] + (0.17 * sx - F[0]) * r : F[0] * (1 + 0.2 * r),
        (fr ? mx(F[1], 0.6) : F[1]) + 0.12,
        fr ? mx(F[2], -0.52) : F[2],
      )
      dv.copy(ft).sub(hip)
      let l = dv.length()
      const m = A * 2.02
      if (l > m) {
        hip.copy(ft).addScaledVector(dv, -m / l)
        l = m
        dv.copy(ft).sub(hip)
      }
      dv.divideScalar(l)
      bx.set(sx * 0.3, 0, 1)
        .addScaledVector(dv, -bx.dot(dv))
        .normalize()
      const h = Math.sqrt(Math.max(0, A * A - (l * l) / 4))
      kn.copy(hip)
        .addScaledVector(dv, l * 0.5)
        .addScaledVector(bx, h * 1.25)
      L.u.b0.value.copy(hip)
      L.u.b3.value.copy(ft)
      L.u.b1.value.copy(hip).lerp(kn, 0.72)
      L.u.b2.value.copy(ft).lerp(kn, 0.72)
      L.s.position.set(ft.x, ft.y - 0.12, ft.z)
      L.s.rotation.set(s.shoe[i], 0.14 * sx, 0)
    }
  }
  set(rest(), 0)
  return {
    G: G0,
    set,
    rest,
    U,
    head,
    layers: (n) => {
      n = Math.max(4, Math.min(FN, Math.round(n)))
      if (n === lampU.fn.value) return n
      lampU.fn.value = n
      G0.traverse((o) => {
        if (o.userData.fur) o.count = n
      })
      return n
    },
    FN,
    mat,
    kit,
    paint,
    vc,
    poms,
    tris: () => {
      let n = 0
      G0.traverse((o) => {
        if (o.isMesh) n += (o.geometry.index.count / 3) * (o.isInstancedMesh ? o.count : 1)
      })
      return n
    },
  }
}
