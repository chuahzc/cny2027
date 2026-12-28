/* ---------- the dancing lion in 3D: a southern lion 南狮 the way Malaysia dances it, with a flat wide mouth, a horn with a red ribbon, a mirror, wool on every edge, a short tail and two dancers in matching trousers. Rounder and bigger-eyed than a real one, to sit with the zodiac animals ---------- */
function wushi(T, lite) {
  const O = Math.PI * 2,
    V = (x, y, z) => new T.Vector3(x, y, z),
    LEN = 1.2,
    R = '#ee3322',
    R2 = '#c21c10',
    G = '#ffc436',
    G2 = '#f49b18',
    W = '#fffaf0',
    W2 = '#f6ead4',
    D = '#1d1311',
    J = '#17a884',
    PK = '#ff9fae'
  let seed = 7
  const rr = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    rnd = (a, b) => a + rr() * (b - a),
    d3 = lite ? 0.7 : 1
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
        s = Math.round((m > 0.3 ? 30 : m > 0.12 ? 22 : m > 0.05 ? 14 : 10) * (lite ? 0.8 : 1))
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
    /* one soft lock of wool: fat in the middle, round at the tip, darker at the root */
    k.lock = (b, d, len, r, col, drop = 0.4) => {
      const B = p.length / 3,
        S = lite ? 3 : 4,
        N = lite ? 5 : 6,
        q = V(0, 0, 0),
        t = V(0, 0, 0),
        a = V(0, 0, 0),
        e = V(0, 0, 0),
        o = V(0, 0, 0),
        dark = lite ? 0.72 : 0.66,
        w = rnd(-0.14, 0.14)
      cc.set(col)
      for (let i = 0; i <= S; i++) {
        const s = i / S
        o.copy(b).addScaledVector(d, len * s)
        o.y -= drop * len * s * s
        o.x += w * len * s * s
        t.copy(d)
        t.y -= 2 * drop * s
        t.normalize()
        a.set(t.z + 0.01, 0.3, -t.x).normalize()
        e.crossVectors(t, a).normalize()
        a.crossVectors(e, t)
        const rad = r * [0.7, 1.08, 1, 0.62, 0.08][lite && i === 3 ? 4 : i],
          sh = i === 0 ? dark : i === 1 ? 0.9 : 1
        for (let j = 0; j < N; j++) {
          const f = (j / N) * O
          q.copy(a).multiplyScalar(Math.cos(f)).addScaledVector(e, Math.sin(f))
          p.push(o.x + q.x * rad, o.y + q.y * rad, o.z + q.z * rad)
          q.addScaledVector(t, i === S ? 1.4 : 0.25).normalize()
          n.push(q.x, q.y, q.z)
          c.push(cc.r * sh, cc.g * sh, cc.b * sh)
        }
      }
      for (let i = 0; i < S; i++)
        for (let j = 0; j < N; j++) {
          const x = B + i * N + j,
            y = B + i * N + ((j + 1) % N)
          ix.push(x, y, x + N, y, y + N, x + N)
        }
    }
    k.wool = (at, out, cnt, len, cols, { r = 0.034, spread = 0.27, drop = 0.4, rows = 2, jit = 0.015 } = {}) => {
      const m = Math.max(4, Math.round(cnt * d3)),
        fat = lite ? 1.22 : 1
      for (let i = 0; i < m; i++)
        for (let h = 0; h < rows; h++) {
          const t = (i + (h % 2) * 0.5 + rnd(-0.2, 0.2) + 0.25) / m,
            u = Math.min(1, Math.max(0, t)),
            d = out(u)
              .clone()
              .normalize()
              .add(V(rnd(-spread, spread), rnd(-spread, spread), rnd(-spread, spread)))
              .normalize()
          k.lock(
            at(u)
              .clone()
              .add(V(rnd(-jit, jit), rnd(-jit, jit), rnd(-jit, jit))),
            d,
            len * rnd(0.8, 1.15),
            r * fat * rnd(0.85, 1.2),
            cols[Math.floor(rr() * cols.length)],
            drop,
          )
        }
      return k
    }
    k.pom = (col, at, r, m = 60) => {
      const q = Math.round(m * (lite ? 0.6 : 1)),
        d = V(0, 0, 0)
      k.e(col, at, [r * 0.7, r * 0.7, r * 0.7])
      for (let i = 0; i < q; i++) {
        const y = 1 - (2 * (i + 0.5)) / q,
          a = i * 2.39996,
          s = Math.sqrt(1 - y * y)
        d.set(Math.cos(a) * s, y, Math.sin(a) * s)
        k.lock(V(...at).addScaledVector(d, r * 0.45), d, r * 0.62, r * 0.2 * (lite ? 1.3 : 1), col, 0.05)
      }
      return k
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
  const two = (f) => {
      f(1)
      f(-1)
    },
    wh = [W, W, W2],
    gd = [G, G, G2]

  /* ---- head. The middle of the skull is the origin ---- */
  const skull = new T.SphereGeometry(1, lite ? 34 : 48, lite ? 24 : 34),
    SR = [0.62, 0.55, 0.56]
  skull.scale(...SR)
  skull.translate(0, 0.12, 0)
  {
    const P = skull.attributes.position,
      U = skull.attributes.uv
    for (let i = 0; i < P.count; i++) U.setXY(i, 0.5 + P.getX(i) / 1.32, 0.5 + (P.getY(i) - 0.12) / 1.2)
  }
  /* the painted face: flames round the eyes, rosy cheeks, gold on red */
  const faceT = paint(512, 512, (c, S) => {
    const X = (x) => S * (0.5 + x / 1.32),
      Y = (y) => S * (0.5 - (y - 0.12) / 1.2),
      u = S / 1.32
    c.fillStyle = R
    c.fillRect(0, 0, S, S)
    const g = c.createRadialGradient(X(0), Y(0.5), 0, X(0), Y(0.2), u * 0.7)
    g.addColorStop(0, '#ff5a3a')
    g.addColorStop(1, '#df2415')
    c.fillStyle = g
    c.fillRect(0, 0, S, S)
    c.lineJoin = c.lineCap = 'round'
    for (const s of [1, -1]) {
      const fl = (x, y, r, a, col, w) => {
        c.save()
        c.translate(X(x * s), Y(y))
        c.scale(s, 1)
        c.rotate(a)
        c.fillStyle = col
        c.beginPath()
        c.moveTo(0, 0)
        c.quadraticCurveTo(r * u * 0.55, -w * u, r * u, -r * u * 0.18)
        c.quadraticCurveTo(r * u * 0.6, w * u * 0.4, 0, w * u * 0.7)
        c.fill()
        c.restore()
      }
      for (let i = 0; i < 5; i++)
        fl(0.3 + i * 0.025, 0.43 - i * 0.105, 0.33 - i * 0.012, -0.75 + i * 0.36, i % 2 ? '#fff6e2' : G, 0.06)
      for (let i = 0; i < 4; i++)
        fl(0.34 + i * 0.02, 0.37 - i * 0.105, 0.24, -0.62 + i * 0.36, i % 2 ? J : '#d11a10', 0.036)
      c.fillStyle = '#ff9d92'
      c.beginPath()
      c.ellipse(X(0.41 * s), Y(-0.06), u * 0.1, u * 0.075, 0, 0, O)
      c.fill()
      c.strokeStyle = '#fff6e2'
      c.lineWidth = u * 0.014
      c.beginPath()
      for (let i = 0; i <= 40; i++) {
        const q = i / 40,
          a = q * 8.5,
          r = (1 - q) * 0.07
        c.lineTo(X((0.41 + Math.cos(a) * r) * s), Y(-0.06 + Math.sin(a) * r))
      }
      c.stroke()
    }
    c.fillStyle = '#560c15'
    c.fillRect(0, Y(-0.12), S, S)
    c.fillStyle = G
    c.beginPath()
    c.moveTo(X(-0.05), Y(0.52))
    c.quadraticCurveTo(X(-0.085), Y(0.3), X(-0.05), Y(0.06))
    c.lineTo(X(0.05), Y(0.06))
    c.quadraticCurveTo(X(0.085), Y(0.3), X(0.05), Y(0.52))
    c.fill()
    c.fillStyle = '#fff6e2'
    for (let i = 0; i < 4; i++) {
      c.beginPath()
      c.ellipse(X(0), Y(0.4 - i * 0.09), u * (0.036 - i * 0.003), u * 0.018, 0, 0, O)
      c.fill()
    }
  })
  const HW = kit(),
    lip = (t) => {
      const a = (t - 0.5) * Math.PI * 1.1
      return V(Math.sin(a) * 0.53, -0.115 - 0.04 * Math.cos(a * 1.5) + 0.03, 0.1 + Math.cos(a) * 0.55)
    }
  HW.e(R, [0, -0.05, 0.16], [0.51, 0.13, 0.5])
    .e(R2, [0, -0.12, 0.16], [0.49, 0.06, 0.48])
    .e('#5a0d16', [0, -0.2, 0.02], [0.42, 0.15, 0.34])
  HW.tube(
    G,
    Array.from({ length: 17 }, (_, i) => lip(i / 16).add(V(0, 0.055, 0.01))),
    0.03,
    0.03,
    lite ? 26 : 40,
  )
  HW.wool(
    lip,
    (t) => {
      const p = lip(t)
      return V(p.x, -0.05, p.z - 0.02)
    },
    44,
    0.13,
    wh,
    { r: 0.034, drop: 0.75, rows: 2 },
  )
  two((s) => HW.e('#fff', [0.22 * s, -0.17, 0.56], [0.05, 0.06, 0.035]))
  HW.e(J, [0, 0.03, 0.655], [0.135, 0.1, 0.1])
  two((s) => {
    HW.e(J, [0.115 * s, 0.005, 0.625], [0.07, 0.062, 0.075]).e(D, [0.052 * s, 0.0, 0.742], [0.024, 0.02, 0.014])
  })
  HW.e('#8ff0d0', [-0.04, 0.085, 0.715], [0.04, 0.016, 0.02], -0.5)
  two((s) => {
    const c = [0.265 * s, 0.2, 0.4],
      y = 0.42 * s,
      f = V(Math.sin(y * 0.72), 0, Math.cos(y * 0.72))
    HW.e(G, [c[0], c[1], c[2] - 0.03], [0.232, 0.24, 0.12], 0, y)
      .e('#ffffff', c, [0.203, 0.212, 0.155], 0, y)
      .e(D, [c[0] + f.x * 0.082 - 0.018 * s, c[1] - 0.012, c[2] + f.z * 0.112], [0.138, 0.152, 0.06], 0, y * 0.72)
      .e('#7a3413', [c[0] + f.x * 0.086 - 0.018 * s, c[1] - 0.05, c[2] + f.z * 0.119], [0.1, 0.09, 0.058], 0, y * 0.72)
      .e(D, [c[0] + f.x * 0.09 - 0.018 * s, c[1] - 0.008, c[2] + f.z * 0.125], [0.085, 0.098, 0.056], 0, y * 0.72)
    HW.e('#ffffff', [c[0] + f.x * 0.135 - 0.065, c[1] + 0.06, c[2] + f.z * 0.165], [0.047, 0.052, 0.022]).e(
      '#ffffff',
      [c[0] + f.x * 0.135 + 0.04, c[1] - 0.06, c[2] + f.z * 0.168],
      [0.022, 0.024, 0.012],
    )
    const brow = (t) => V((0.1 + t * 0.4) * s, 0.455 + Math.sin(t * Math.PI) * 0.075 - t * 0.075, 0.42 - t * t * 0.26)
    HW.wool(brow, (t) => V((0.1 + t * 0.6) * s, 1, 0.35), 13, 0.12, [W], {
      r: 0.036,
      drop: 0.15,
      rows: 2,
      spread: 0.16,
    })
  })
  HW.e(G, [0, 0.53, 0.37], [0.098, 0.098, 0.045], -0.72)
    .e('#e6f8ff', [0, 0.541, 0.386], [0.07, 0.07, 0.03], -0.72)
    .e('#ffffff', [-0.022, 0.572, 0.396], [0.018, 0.012, 0.01], -0.72)
  HW.tube(
    G,
    [
      [0, 0.6, -0.02],
      [0, 0.78, 0],
      [0, 0.91, -0.08],
      [0, 0.96, -0.19],
    ],
    (t) => 0.125 * Math.pow(1 - t, 0.7) + 0.03,
    0,
    20,
    14,
  )
  for (const [y, z, r] of [
    [0.71, 0.008, 0.122],
    [0.8, -0.012, 0.1],
    [0.88, -0.055, 0.078],
  ])
    HW.tube(
      G2,
      Array.from({ length: 17 }, (_, i) =>
        V(
          Math.cos((i / 16) * O) * r,
          y + Math.sin((i / 16) * O) * r * 0.3 * (y - 0.62),
          z + Math.sin((i / 16) * O) * r,
        ),
      ),
      0.014,
      0.014,
      22,
      6,
    )
  two((s) => {
    HW.e('#ff2a24', [0.115 * s, 0.675, 0.13], [0.115, 0.066, 0.04], 0, 0, 0.35 * s).tube(
      '#ff2a24',
      [
        [0.02 * s, 0.665, 0.15],
        [0.1 * s, 0.55, 0.27],
        [0.15 * s, 0.44, 0.42],
      ],
      0.03,
      0.02,
      10,
      6,
    )
  })
  HW.e('#cf120c', [0, 0.675, 0.15], [0.045, 0.045, 0.036])
  HW.wool(
    (t) => V(Math.cos(t * O) * 0.14, 0.62, -0.01 + Math.sin(t * O) * 0.14),
    (t) => V(Math.cos(t * O), 0.3, Math.sin(t * O)),
    16,
    0.11,
    wh,
    { r: 0.034 },
  )
  for (const [z, rad, len, cl, m] of [
    [-0.12, 0.58, 0.2, wh, 46],
    [-0.25, 0.56, 0.23, gd, 42],
    [-0.38, 0.46, 0.26, wh, 36],
  ])
    HW.wool(
      (t) => {
        const a = -0.75 + t * (Math.PI + 1.5)
        return V(Math.cos(a) * rad * 1.04, 0.12 + Math.sin(a) * rad * 0.95, z)
      },
      (t) => {
        const a = -0.75 + t * (Math.PI + 1.5)
        return V(Math.cos(a), Math.sin(a), -0.28)
      },
      m,
      len,
      cl,
      { r: 0.05, drop: 0.32, rows: 2, jit: 0.02 },
    )
  /* parts that move by themselves */
  const JW = kit(),
    low = (t) => {
      const a = (t - 0.5) * Math.PI * 1.05
      return V(Math.sin(a) * 0.45, -0.035, 0.26 + Math.cos(a) * 0.45)
    }
  JW.e('#7a0f1c', [0, 0, 0.26], [0.42, 0.05, 0.42])
    .e(R, [0, -0.05, 0.26], [0.44, 0.08, 0.44])
    .e('#ff7383', [0, 0.05, 0.36], [0.2, 0.045, 0.27], -0.1)
    .e('#ef5268', [0, 0.087, 0.42], [0.018, 0.012, 0.17], -0.1)
  JW.tube(
    G,
    Array.from({ length: 17 }, (_, i) => low(i / 16).add(V(0, 0.035, 0))),
    0.026,
    0.026,
    lite ? 24 : 36,
  )
  JW.wool(
    low,
    (t) => {
      const p = low(t)
      return V(p.x, -0.3, p.z - 0.2)
    },
    36,
    0.13,
    wh,
    { r: 0.034, drop: 0.6 },
  )
  JW.wool(
    (t) => V((t - 0.5) * 0.5, -0.09, 0.62 - Math.abs(t - 0.5) * 0.2),
    () => V(0, -1, 0.3),
    13,
    0.27,
    wh,
    { r: 0.042, drop: 0.2, rows: 3, spread: 0.16, jit: 0.03 },
  )
  const LD = kit()
  two((s) => {
    LD.geo(
      new T.SphereGeometry(1, 24, 12, 0, O, 0, Math.PI * 0.5),
      '#ff8a72',
      new T.Matrix4().compose(
        V(0.265 * s, 0, 0),
        new T.Quaternion().setFromEuler(new T.Euler(0, 0.42 * s, 0, 'YXZ')),
        V(0.236, 0.236, 0.232),
      ),
    )
    const ed = (t) => {
      const a = (t - 0.5) * 2.9
      return V(Math.sin(a) * 0.238, 0, Math.cos(a) * 0.218)
        .applyEuler(new T.Euler(0, 0.42 * s, 0))
        .add(V(0.265 * s, 0, 0))
    }
    LD.tube(
      D,
      Array.from({ length: 11 }, (_, i) => ed(i / 10)),
      0.015,
      0.015,
      18,
      6,
    )
    LD.wool(
      ed,
      (t) =>
        ed(t)
          .sub(V(0.265 * s, 0, 0))
          .add(V(0, 0.02, 0)),
      9,
      0.075,
      [D],
      { r: 0.017, drop: 0.1, rows: 1, spread: 0.08, jit: 0.004 },
    )
  })
  const earG = (() => {
    const parts = []
    two((s) => {
      seed = 99 + s
      const e = kit()
      e.e(R, [0, 0.14, 0], [0.14, 0.22, 0.06]).e(PK, [0, 0.13, 0.045], [0.088, 0.155, 0.03])
      e.wool(
        (t) => {
          const a = (t - 0.5) * 4.4
          return V(Math.sin(a) * 0.14, 0.14 + Math.cos(a) * 0.22, 0)
        },
        (t) => {
          const a = (t - 0.5) * 4.4
          return V(Math.sin(a), Math.cos(a), 0)
        },
        15,
        0.1,
        wh,
        { r: 0.034, drop: 0.1 },
      )
      const g = e.done()
      g.applyMatrix4(
        new T.Matrix4().compose(
          V(0.52 * s, -0.03, 0),
          new T.Quaternion().setFromEuler(new T.Euler(0.15, 0.3 * s, -0.85 * s)),
          V(1, 1, 1),
        ),
      )
      parts.push(g)
    })
    return join(parts)
  })()
  function join(gs) {
    const g = new T.BufferGeometry(),
      a = { position: [], normal: [], color: [] },
      ix = []
    let b = 0
    for (const h of gs) {
      for (const k in a) for (const v of h.attributes[k].array) a[k].push(v)
      for (const v of h.index.array) ix.push(v + b)
      b += h.attributes.position.count
    }
    for (const k in a) g.setAttribute(k, new T.Float32BufferAttribute(a[k], 3))
    g.setIndex(ix)
    return g
  }
  const PM = kit()
  two((s) => {
    PM.tube(
      '#f6d27a',
      [
        [0, 0, 0],
        [0.05 * s, 0.14, 0.05],
        [0.09 * s, 0.26, 0.12],
      ].map((q) => [q[0] + 0.15 * s, q[1], q[2]]),
      0.012,
      0.012,
      8,
      5,
    )
    PM.pom(s > 0 ? J : G2, [0.245 * s, 0.29, 0.13], 0.085, 44)
  })
  const NP = kit()
  NP.pom(G, [0, 0.17, 0.63], 0.06, 30)
  two((s) => NP.pom(s > 0 ? '#ff5a48' : '#ff5a48', [0.19 * s, 0.075, 0.64], 0.045, 24))

  /* ---- body: drawn straight, then bent along a curve on the graphics card. z runs from the neck to the tail ---- */
  const BR = 0.37,
    HANG = 0.3,
    edge = 1.45,
    ring = (z, a, o = 0) => {
      const f = Math.max(-edge, Math.min(edge, a)),
        ex = Math.max(0, Math.abs(a) - edge),
        tp = (1 - (0.16 * z) / LEN) * (z > LEN * 0.9 ? 1 - (z - LEN * 0.9) * 1.2 : 1)
      return V(Math.sin(f) * (BR * tp + o) + Math.sign(a) * ex * 0.05, Math.cos(f) * (BR * tp + o) - ex * HANG, z)
    }
  const nA = lite ? 30 : 44,
    nZ = lite ? 22 : 32,
    AM = 2.45,
    cl = new T.BufferGeometry()
  {
    const p = [],
      n = [],
      u = [],
      ix = []
    for (let i = 0; i <= nZ; i++)
      for (let j = 0; j <= nA; j++) {
        const z = (i / nZ) * LEN,
          a = (j / nA - 0.5) * 2 * AM,
          q = ring(z, a),
          f = Math.max(-edge, Math.min(edge, a))
        p.push(q.x, q.y, q.z)
        n.push(Math.sin(f), Math.cos(f), 0)
        u.push(j / nA, i / nZ)
      }
    for (let i = 0; i < nZ; i++)
      for (let j = 0; j < nA; j++) {
        const x = i * (nA + 1) + j
        ix.push(x, x + nA + 1, x + 1, x + 1, x + nA + 1, x + nA + 2)
      }
    cl.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    cl.setAttribute('normal', new T.Float32BufferAttribute(n, 3))
    cl.setAttribute('uv', new T.Float32BufferAttribute(u, 2))
    cl.setIndex(ix)
  }
  const clothT = paint(1024, 512, (c, w, h) => {
    c.fillStyle = '#d9200f'
    c.fillRect(0, 0, w, h)
    const r = 26
    for (let y = -1; y < h / r + 1; y++)
      for (let x = -1; x < w / (r * 1.7) + 1; x++) {
        const X = (x + (y % 2) * 0.5) * r * 1.7,
          Y = h - y * r
        c.beginPath()
        c.arc(X, Y, r * 0.98, 0, O)
        c.fillStyle = y % 6 < 3 ? '#ff5a34' : '#ffb12e'
        c.fill()
        c.lineWidth = 3.5
        c.strokeStyle = y % 6 < 3 ? '#ffd15a' : '#d9200f'
        c.stroke()
        c.beginPath()
        c.arc(X, Y, r * 0.5, 0, O)
        c.fillStyle = y % 6 < 3 ? '#ffd15a' : '#fff1c2'
        c.fill()
      }
    for (const s of [0, 1]) {
      c.fillStyle = '#17a884'
      c.fillRect(s ? w - 74 : 0, 0, 74, h)
      c.fillStyle = '#ffc436'
      c.fillRect(s ? w - 86 : 74, 0, 12, h)
      for (let y = 0; y < h; y += 42) {
        c.beginPath()
        c.arc(s ? w - 37 : 37, y + 21, 14, 0, O)
        c.fillStyle = '#ffc436'
        c.fill()
        c.beginPath()
        c.arc(s ? w - 37 : 37, y + 21, 7, 0, O)
        c.fillStyle = '#ee3322'
        c.fill()
      }
    }
  })
  const BW = kit()
  ;[0.14, 0.42, 0.7, 0.96].forEach((t, i) =>
    BW.wool(
      (u) => ring(t * LEN, (u - 0.5) * 2 * AM, 0.0),
      (u) => {
        const a = Math.max(-edge, Math.min(edge, (u - 0.5) * 2 * AM))
        return V(Math.sin(a) * 0.8, Math.cos(a) * 0.8, 0.75)
      },
      30,
      0.13,
      i % 2 ? gd : wh,
      { r: 0.045, drop: 0.12, rows: 2, spread: 0.14 },
    ),
  )
  two((s) =>
    BW.wool(
      (t) => ring(LEN * (0.03 + t * 0.94), AM * s),
      () => V(0.12 * s, -1, 0),
      24,
      0.15,
      wh,
      { r: 0.046, drop: 0.05, rows: 2, spread: 0.12 },
    ),
  )
  BW.tube(
    R,
    [
      [0, 0.24, LEN - 0.02],
      [0, 0.33, LEN + 0.1],
      [0, 0.47, LEN + 0.15],
    ],
    0.07,
    0.05,
    10,
  ).pom(W, [0, 0.57, LEN + 0.17], 0.17, 80)
  /* ---- legs: puffy trousers with wool, and shoes ---- */
  const LL = 0.35,
    up = kit().e(R, [0, -0.08, 0], [0.155, 0.19, 0.165]).e(R, [0, -0.26, 0], [0.135, 0.14, 0.14]),
    dn = kit().e(R, [0, -0.08, 0], [0.142, 0.16, 0.145]).e(R, [0, -0.22, 0], [0.115, 0.14, 0.12])
  up.wool(
    (t) => V(Math.cos(t * O) * 0.14, -0.3, Math.sin(t * O) * 0.14),
    (t) => V(Math.cos(t * O), -0.45, Math.sin(t * O)),
    13,
    0.1,
    gd,
    { r: 0.042, drop: 0.2, rows: 1 },
  )
  dn.wool(
    (t) => V(Math.cos(t * O) * 0.12, -0.13, Math.sin(t * O) * 0.12),
    (t) => V(Math.cos(t * O), -0.5, Math.sin(t * O)),
    12,
    0.1,
    wh,
    { r: 0.042, drop: 0.2, rows: 1 },
  ).wool(
    (t) => V(Math.cos(t * O) * 0.1, -0.27, Math.sin(t * O) * 0.1),
    (t) => V(Math.cos(t * O), -0.5, Math.sin(t * O)),
    12,
    0.1,
    gd,
    { r: 0.04, drop: 0.2, rows: 1 },
  )
  const sh = kit()
    .e(G, [0, 0.075, 0.05], [0.1, 0.08, 0.16])
    .e('#fff', [0, 0.03, 0.05], [0.105, 0.03, 0.168])
    .e(R, [0, 0.1, 0.15], [0.04, 0.04, 0.04])

  /* ---- put together ---- */
  const U = {
    b0: { value: V(0, 1, 0.3) },
    b1: { value: V(0, 1.1, 0) },
    b2: { value: V(0, 1.1, -0.5) },
    b3: { value: V(0, 1, -0.9) },
    sw: { value: 0 },
    ph: { value: 0 },
    lamp: { value: V(0, 0, 0) },
    hot: { value: 0 },
    tail: { value: 0 },
  }
  const mat = (o = {}, bend) => {
    const m = new T.MeshLambertMaterial(o)
    m.onBeforeCompile = (q) => {
      Object.assign(q.uniforms, U)
      q.vertexShader =
        'varying vec3 wP;' + (bend ? `uniform vec3 b0,b1,b2,b3;uniform float sw,ph,tail;` : '') + '\n' + q.vertexShader
      if (bend)
        q.vertexShader = q.vertexShader
          .replace(
            '#include <beginnormal_vertex>',
            `float tt=clamp(position.z/${LEN.toFixed(3)},0.,1.),uu=1.-tt;vec3 cc=uu*uu*uu*b0+3.*uu*uu*tt*b1+3.*uu*tt*tt*b2+tt*tt*tt*b3,tg=normalize(3.*uu*uu*(b1-b0)+6.*uu*tt*(b2-b1)+3.*tt*tt*(b3-b2)),sd=normalize(vec3(1.,0.,0.)-tg*tg.x),upv=cross(sd,tg);
    vec3 objectNormal=-sd*normal.x+upv*normal.y+tg*normal.z;`,
          )
          .replace(
            '#include <begin_vertex>',
            `float ex=max(0.,position.z-${LEN.toFixed(3)}),lo=max(0.,-position.y+.05);vec3 transformed=cc+tg*(position.z-tt*${LEN.toFixed(3)})-sd*position.x+upv*position.y;transformed+=sd*(sin(ph*7.+position.z*5.)*sw*lo*.35+tail*.3*step(1.04,position.z)*smoothstep(.36,.48,position.y))+tg*sw*lo*.22*sin(ph*5.+position.x*4.);`,
          )
      q.vertexShader = q.vertexShader.replace(
        '#include <fog_vertex>',
        `#include <fog_vertex>
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    wP=(modelMatrix*wq).xyz;`,
      )
      q.fragmentShader =
        'varying vec3 wP;uniform vec3 lamp;uniform float hot;\n' +
        q.fragmentShader.replace(
          '#include <opaque_fragment>',
          `float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);vec3 LD=lamp-wP;float dd=dot(LD,LD);vec3 lv=normalize((viewMatrix*vec4(LD,0.)).xyz);
    outgoingLight+=diffuseColor.rgb*(vec3(.16,.14,.12)+vec3(.40,.36,.31)*max(0.,dot(normal,normalize(vViewPosition+vec3(-1.5,2.5,0.))))+rim*vec3(.30,.32,.36))+diffuseColor.rgb*vec3(1.,.62,.26)*hot*(.35+.65*max(0.,dot(normal,lv)))/(1.+dd*.22);\n#include <opaque_fragment>`,
        )
    }
    m.customProgramCacheKey = () => 'wushi' + (bend ? 1 : 0) + (o.map ? 1 : 0)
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
    }
  mesh(skull, mat({ map: faceT }))
  mesh(HW.done(), vc)
  mesh(NP.done(), vc)
  const jaw = mesh(JW.done(), vc, head, 0, -0.2, -0.08),
    lid = mesh(LD.done(), vc, head, 0, 0.2, 0.4),
    ears = mesh(earG, vc, head, 0, 0.45, -0.06),
    poms = mesh(PM.done(), vc, head, 0, 0.6, 0.14)
  G0.add(head)
  const bc = mat({ map: clothT, side: T.DoubleSide }, true),
    bw = mat({ vertexColors: true }, true)
  mesh(cl, bc, G0)
  mesh(BW.done(), bw, G0)
  const inst = (g) => {
      const o = new T.InstancedMesh(g.done(), vc, 4)
      o.frustumCulled = false
      G0.add(o)
      return o
    },
    iu = inst(up),
    idn = inst(dn),
    is = inst(sh)
  const hip = V(0, 0, 0),
    ft = V(0, 0, 0),
    kn = V(0, 0, 0),
    dv = V(0, 0, 0),
    bx = V(0, 0, 0),
    q = new T.Quaternion(),
    M = new T.Matrix4(),
    one = V(1, 1, 1),
    DN = V(0, -1, 0),
    X = V(1, 0, 0),
    eu = new T.Euler(),
    v = V(0, 0, 0)
  /* s: where everything is, in the lion's own units with its feet at 0. See the scene for how it moves */
  const rest = () => ({
    hx: 0,
    hy: 1.2,
    hz: 0.56,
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
      [0.16, 0, 0.24],
      [-0.16, 0, 0.24],
      [0.16, 0, -0.78],
      [-0.16, 0, -0.78],
    ],
    rear: 0,
    shoe: [0, 0, 0, 0],
  })
  function set(s, t) {
    const r = s.rear,
      mx = (a, b) => a + (b - a) * r
    head.position.set(s.hx, mx(s.hy, s.hy + 0.86), mx(s.hz, s.hz - 0.6))
    head.rotation.set(s.pitch, s.yaw, s.roll, 'YXZ')
    jaw.rotation.x = s.jaw
    lid.rotation.x = -1.5 + s.lid * 2.05
    lid.visible = s.lid > 0.03
    ears.rotation.x = s.ear
    poms.rotation.set(s.pom, 0, s.pomz)
    const hf = mx(s.hf, 1.3),
      zf = mx(s.zf, -0.44)
    v.set(0, -0.06, -0.22).applyQuaternion(head.quaternion)
    U.b0.value.copy(head.position).add(v)
    U.b3.value.set(s.hx * -0.2, s.hb + mx(0.38, 0.12), s.zb - mx(0.26, 0.3))
    U.b1.value.set(s.hx * 0.6, mx(Math.max(s.hf + 0.42, s.hy - 0.08) + s.bow * 0.5, hf + 0.55), mx(s.zf - 0.02, -0.74))
    U.b2.value.set(0, mx(s.hb + 0.42 + s.bow, 1.18), mx(s.zb + 0.4, -1.2))
    U.sw.value = s.sway
    U.ph.value = t
    U.tail.value = s.tail
    for (let i = 0; i < 4; i++) {
      const fr = i < 2,
        sx = i % 2 ? -1 : 1,
        F = s.f[i]
      hip.set(0.13 * sx + s.hx * (fr ? 0.4 : 0), fr ? hf : s.hb, fr ? zf : s.zb)
      ft.set(
        fr ? F[0] + (0.17 * sx - F[0]) * r : F[0] * (1 + 0.25 * r),
        (fr ? mx(F[1], 0.66) : F[1]) + 0.1,
        fr ? mx(F[2], -0.56) : F[2],
      )
      dv.copy(ft).sub(hip)
      let L = dv.length()
      const mxL = LL * 1.98
      if (L > mxL) {
        hip.copy(ft).addScaledVector(dv, -mxL / L)
        L = mxL
        dv.copy(ft).sub(hip)
      }
      dv.divideScalar(L)
      bx.set(sx * 0.25, 0, 1)
        .addScaledVector(dv, -bx.dot(dv))
        .normalize()
      const h = Math.sqrt(Math.max(0, LL * LL - (L * L) / 4))
      kn.copy(hip)
        .addScaledVector(dv, L / 2)
        .addScaledVector(bx, h)
      v.copy(kn).sub(hip).normalize()
      iu.setMatrixAt(i, M.compose(hip, q.setFromUnitVectors(DN, v), one))
      v.copy(ft).sub(kn).normalize()
      idn.setMatrixAt(i, M.compose(kn, q.setFromUnitVectors(DN, v), one))
      ft.y -= 0.1
      is.setMatrixAt(i, M.compose(ft, q.setFromEuler(eu.set(s.shoe[i], 0.12 * sx, 0)), one))
    }
    for (const o of [iu, idn, is]) o.instanceMatrix.needsUpdate = true
  }
  set(rest(), 0)
  return {
    G: G0,
    set,
    rest,
    U,
    head,
    mat,
    kit,
    paint,
    vc,
    tris: () => {
      let n = 0
      G0.traverse((o) => {
        if (o.isMesh) n += (o.geometry.index.count / 3) * (o.isInstancedMesh ? 4 : 1)
      })
      return n
    },
  }
}
