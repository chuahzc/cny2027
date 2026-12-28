/* ---------- the zodiac animals, the long dragon and the three goats: rounded toys with painted faces, facing +z ---------- */
const FACES = 16,
  PINK = '#ff9d9d'
/* faces are painted in head units: -1 to 1 across the front of the head, y downwards */
function paintFaces(c, cell) {
  const O = Math.PI * 2,
    el = (x, y, rx, ry, f, a = 1, r = 0) => {
      c.globalAlpha = a
      c.fillStyle = f
      c.beginPath()
      c.ellipse(x, y, rx, ry, r, 0, O)
      c.fill()
      c.globalAlpha = 1
    },
    line = (pts, w, s) => {
      c.strokeStyle = s
      c.lineWidth = w
      c.lineCap = c.lineJoin = 'round'
      c.beginPath()
      c.moveTo(...pts[0])
      pts.length === 3 ? c.quadraticCurveTo(...pts[1], ...pts[2]) : c.lineTo(...pts[1])
      c.stroke()
    }
  const D = '#3a201b',
    eye = (x, y, r = 1, g = '#8a4b2e') => {
      el(x, y, 0.118 * r, 0.15 * r, D)
      el(x, y + 0.062 * r, 0.08 * r, 0.066 * r, g, 0.85)
      el(x - 0.038 * r, y - 0.06 * r, 0.05 * r, 0.056 * r, '#fff')
      el(x + 0.044 * r, y + 0.05 * r, 0.023 * r, 0.025 * r, '#fff')
    }
  const eyes = (x = 0.41, y = -0.02, g, r) => {
      eye(-x, y, r, g)
      eye(x, y, r, g)
    },
    joy = (x = 0.41, y = 0, w = 0.12) => {
      for (const s of [-1, 1])
        line(
          [
            [s * x - w, y + 0.045],
            [s * x, y - 0.125],
            [s * x + w, y + 0.045],
          ],
          0.052,
          D,
        )
    }
  const blush = (x = 0.63, y = 0.2) => {
      for (const s of [-1, 1]) el(s * x, y, 0.14, 0.09, '#ff7f86', 0.55)
    },
    smile = (y = 0.2, w = 0.075) => {
      line(
        [
          [-w * 2, y - 0.01],
          [-w, y + w * 1.5],
          [0, y],
        ],
        0.036,
        D,
      )
      line(
        [
          [0, y],
          [w, y + w * 1.5],
          [w * 2, y - 0.01],
        ],
        0.036,
        D,
      )
    }
  const laugh = (y = 0.19, w = 0.15, h = 0.2) => {
      c.fillStyle = '#8f2832'
      c.beginPath()
      c.moveTo(-w, y)
      c.quadraticCurveTo(0, y + 0.035, w, y)
      c.quadraticCurveTo(w * 0.85, y + h, 0, y + h)
      c.quadraticCurveTo(-w * 0.85, y + h, -w, y)
      c.fill()
      c.save()
      c.clip()
      el(0, y + h, w * 0.7, h * 0.45, '#ff8b8b')
      c.restore()
    },
    nose = (y, rx, ry, f) => {
      el(0, y, rx, ry, f)
      el(-rx * 0.3, y - ry * 0.35, rx * 0.3, ry * 0.25, '#fff', 0.6)
    }
  const whisk = (f) => {
    for (const s of [-1, 1]) {
      line(
        [
          [s * 0.62, 0.08],
          [s * 0.9, 0.03],
        ],
        0.022,
        f,
      )
      line(
        [
          [s * 0.62, 0.2],
          [s * 0.9, 0.23],
        ],
        0.022,
        f,
      )
    }
  }
  const F = [
    () => {
      el(0, 0.3, 0.42, 0.28, '#f3effa')
      eyes()
      blush()
      nose(0.12, 0.06, 0.045, '#ff7d95')
      smile(0.2)
      c.fillStyle = '#fff'
      c.fillRect(-0.055, 0.27, 0.11, 0.1)
      line(
        [
          [0, 0.27],
          [0, 0.37],
        ],
        0.012,
        '#c9c3d8',
      )
      whisk('#fff')
    },
    () => {
      el(0, -0.55, 0.16, 0.26, '#fff1dc')
      el(0, 0.32, 0.47, 0.27, '#ffdcc4')
      eyes(0.44, -0.08)
      blush(0.68, 0.13)
      for (const s of [-1, 1]) el(s * 0.17, 0.22, 0.045, 0.035, '#b56a55')
      smile(0.33, 0.085)
    },
    () => {
      for (const s of [-1, 1]) {
        el(s * 0.4, -0.36, 0.12, 0.07, '#fff6e4', 1, s * 0.2)
        line(
          [
            [s * 0.74, -0.2],
            [s * 0.95, -0.26],
          ],
          0.07,
          D,
        )
        line(
          [
            [s * 0.78, -0.02],
            [s * 0.98, -0.03],
          ],
          0.07,
          D,
        )
      }
      el(-0.13, 0.28, 0.21, 0.18, '#fff6e4')
      el(0.13, 0.28, 0.21, 0.18, '#fff6e4')
      line(
        [
          [-0.15, -0.74],
          [0.15, -0.74],
        ],
        0.06,
        D,
      )
      line(
        [
          [-0.11, -0.6],
          [0.11, -0.6],
        ],
        0.055,
        D,
      )
      line(
        [
          [-0.15, -0.46],
          [0.15, -0.46],
        ],
        0.06,
        D,
      )
      line(
        [
          [0, -0.74],
          [0, -0.46],
        ],
        0.055,
        D,
      )
      eyes(0.42, -0.02, '#c2762a')
      blush(0.66, 0.22)
      nose(0.14, 0.075, 0.05, '#ff7a76')
      laugh(0.23, 0.12, 0.16)
    },
    () => {
      joy()
      blush(0.6, 0.18)
      nose(0.12, 0.05, 0.036, '#ff86a0')
      smile(0.18, 0.07)
      c.fillStyle = '#fff'
      c.fillRect(-0.05, 0.25, 0.1, 0.095)
      line(
        [
          [0, 0.25],
          [0, 0.34],
        ],
        0.012,
        '#e3cfd4',
      )
    },
    () => {
      /* dragon */ el(0, 0.32, 0.55, 0.3, '#fff0c4')
      for (const s of [-1, 1]) {
        el(s * 0.17, 0.17, 0.055, 0.042, '#d9742b')
        line(
          [
            [s * 0.24, -0.36],
            [s * 0.45, -0.47],
            [s * 0.66, -0.33],
          ],
          0.085,
          '#e5402c',
        )
      }
      eyes(0.45, -0.06, '#2f8f7a', 1.08)
      blush(0.72, 0.17)
      laugh(0.3, 0.2, 0.2)
      for (const s of [-1, 1]) {
        c.fillStyle = '#fff'
        c.beginPath()
        c.moveTo(s * 0.16, 0.3)
        c.lineTo(s * 0.08, 0.31)
        c.lineTo(s * 0.12, 0.385)
        c.fill()
      }
    },
    () => {
      eyes(0.43, -0.02, '#3f8f3a')
      blush(0.64, 0.2)
      for (const s of [-1, 1]) el(s * 0.05, 0.1, 0.014, 0.018, '#4f8a35')
      line(
        [
          [-0.17, 0.17],
          [0, 0.31],
          [0.17, 0.17],
        ],
        0.036,
        D,
      )
      line(
        [
          [0, 0.25],
          [0, 0.42],
        ],
        0.05,
        '#ff5a68',
      )
      line(
        [
          [0, 0.42],
          [-0.05, 0.48],
        ],
        0.03,
        '#ff5a68',
      )
      line(
        [
          [0, 0.42],
          [0.05, 0.48],
        ],
        0.03,
        '#ff5a68',
      )
      for (const [x, y] of [
        [-0.3, -0.6],
        [0, -0.68],
        [0.3, -0.6],
      ])
        el(x, y, 0.09, 0.065, '#d9f59a')
    },
    () => {
      el(0, -0.4, 0.13, 0.44, '#fffaf0')
      el(0, 0.34, 0.42, 0.27, '#ffe6cb')
      eyes(0.44, -0.06)
      blush(0.68, 0.16)
      for (const s of [-1, 1]) el(s * 0.14, 0.24, 0.04, 0.032, '#b9805c')
      laugh(0.33, 0.12, 0.15)
    },
    () => {
      joy(0.4, 0.02)
      blush(0.62, 0.22)
      nose(0.14, 0.05, 0.036, '#ef8b84')
      smile(0.2, 0.07)
    },
    () => {
      el(-0.27, -0.1, 0.36, 0.36, '#ffe3c4')
      el(0.27, -0.1, 0.36, 0.36, '#ffe3c4')
      el(0, 0.24, 0.52, 0.36, '#ffe3c4')
      eyes(0.33, -0.06)
      blush(0.57, 0.2)
      for (const s of [-1, 1]) el(s * 0.035, 0.11, 0.016, 0.014, '#a8694a')
      laugh(0.21, 0.17, 0.2)
    },
    () => {
      eyes(0.42, -0.04, '#8a4b2e')
      blush(0.62, 0.18)
    },
    () => {
      el(0.42, -0.05, 0.27, 0.32, '#c98a52')
      el(0, 0.28, 0.34, 0.25, '#fffaf0')
      eyes()
      blush(0.68, 0.22)
      nose(0.12, 0.09, 0.065, D)
      smile(0.21, 0.075)
      el(0, 0.39, 0.075, 0.1, '#ff8b8b')
      line(
        [
          [0, 0.33],
          [0, 0.42],
        ],
        0.014,
        '#e0656a',
      )
    },
    () => {
      joy(0.46, -0.02)
      blush(0.68, 0.2)
      smile(0.38, 0.06)
    },
    () => {
      joy(0.42, -0.02, 0.13)
      blush(0.66, 0.22)
      nose(0.12, 0.06, 0.042, '#f08a86')
      laugh(0.21, 0.15, 0.19)
    },
    () => {
      eyes(0.42, -0.04)
      blush(0.66, 0.22)
      nose(0.12, 0.06, 0.042, '#e9857f')
      smile(0.2, 0.08)
    },
    () => {
      eye(-0.42, -0.04)
      line(
        [
          [0.3, 0.02],
          [0.42, -0.13],
          [0.54, 0.02],
        ],
        0.052,
        D,
      )
      blush(0.66, 0.22)
      nose(0.12, 0.06, 0.042, '#e9857f')
      laugh(0.21, 0.13, 0.16)
    },
  ]
  F.forEach((f, i) => {
    c.save()
    c.translate(((i % 4) + 0.5) * cell, (Math.floor(i / 4) + 0.5) * cell)
    c.beginPath()
    c.rect(-cell / 2, -cell / 2, cell, cell)
    c.clip()
    c.scale(cell / 2, cell / 2)
    f()
    c.restore()
  })
}
function toys(T, merge, lite) {
  const N8 = lite ? 7 : 9,
    O = Math.PI * 2,
    col = new T.Color(),
    V = (a) => new T.Vector3(...a)
  const kit = () => {
    const parts = [],
      faces = [],
      k = { parts, faces }
    k.tint = (g, c) => {
      g = g.index ? g.toNonIndexed() : g
      g.deleteAttribute('uv')
      const n = g.attributes.position.count,
        a = new Float32Array(n * 3)
      col.set(c)
      for (let i = 0; i < n; i++) a.set([col.r, col.g, col.b], i * 3)
      g.setAttribute('color', new T.BufferAttribute(a, 3))
      parts.push(g)
    }
    k.e = (c, p, r, z = 0, x = 0) => {
      const m = Math.max(...r),
        s = m > 0.28 ? [26, 18] : m > 0.15 ? [18, 12] : m > 0.07 ? [12, 8] : [8, 6],
        f = lite ? 0.8 : 1,
        g = new T.SphereGeometry(1, Math.round(s[0] * f), Math.round(s[1] * f))
      g.scale(...r)
      g.rotateX(x)
      g.rotateZ(z)
      g.translate(...p)
      k.tint(g, c)
    }
    k.cone = (c, p, r, h, x = 0, z = 0) => {
      const g = new T.ConeGeometry(r, h, 10)
      g.rotateX(x)
      g.rotateZ(z)
      g.translate(...p)
      k.tint(g, c)
    }
    k.tube = (c, pts, r0, r1, seg = 14, mid) => {
      if (lite) seg = Math.max(5, Math.round(seg * 0.7))
      const cv = new T.CatmullRomCurve3(pts.map(V)),
        g = new T.TubeGeometry(cv, seg, 1, N8, false),
        p = g.attributes.position,
        q = new T.Vector3()
      for (let i = 0; i <= seg; i++) {
        const t = i / seg,
          o = cv.getPointAt(t),
          r = mid ? mid(t) : r0 + (r1 - r0) * t
        for (let j = 0; j <= N8; j++) {
          const n = i * (N8 + 1) + j
          q.fromBufferAttribute(p, n).sub(o).multiplyScalar(r).add(o)
          p.setXYZ(n, q.x, q.y, q.z)
        }
      }
      g.computeVertexNormals()
      k.tint(g, c)
      if (!mid) {
        const a = pts[0],
          b = pts[pts.length - 1]
        k.e(c, b, [r1, r1, r1])
        k.e(c, a, [r0, r0, r0])
      }
    }
    k.ring = (c, p, R, r, x = Math.PI / 2, sq = 1) => {
      const g = new T.TorusGeometry(R, r, 7, 24)
      g.scale(1, sq, 1)
      g.rotateX(x)
      g.translate(...p)
      k.tint(g, c)
    }
    k.two = (f) => {
      f(1)
      f(-1)
    }
    /* the painted face: the front of the head, a hair larger, with the picture laid on from the front */
    k.face = (i, p, r) => {
      const g = new T.SphereGeometry(1, lite ? 20 : 28, lite ? 14 : 20).toNonIndexed(),
        a = g.attributes.position,
        pos = [],
        uv = [],
        nor = [],
        q = 0.985
      for (let t = 0; t < a.count; t += 3) {
        let ok = true
        for (let j = 0; j < 3; j++) if (a.getZ(t + j) < 0.12) ok = false
        if (!ok) continue
        for (let j = 0; j < 3; j++) {
          const x = a.getX(t + j),
            y = a.getY(t + j),
            z = a.getZ(t + j)
          pos.push(p[0] + x * r[0] * 1.008, p[1] + y * r[1] * 1.008, p[2] + z * r[2] * 1.008)
          const n = V([x / r[0], y / r[1], z / r[2]]).normalize()
          nor.push(n.x, n.y, n.z)
          uv.push(((i % 4) + 0.5 + (x * q) / 2) / 4, 1 - (Math.floor(i / 4) + 0.5 - (y * q) / 2) / 4)
        }
      }
      const f = new T.BufferGeometry()
      f.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      f.setAttribute('normal', new T.Float32BufferAttribute(nor, 3))
      f.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
      faces.push(f)
    }
    k.done = () => ({ body: merge(parts), face: merge(faces) })
    return k
  }
  const GOLD = '#ffcb4a',
    HP = [0, 0.63, 0.01],
    HR = [0.41, 0.355, 0.335]
  /* a small one in a new year jacket. A = fur, J = jacket, up = arms in the air */
  const little = (k, i, A, J, { up = 0, ears, foot } = {}) => {
    const { e, ring, two } = k
    e(A, HP, HR)
    two((s) => e(A, [0.19 * s, 0.53, 0.07], [0.2, 0.17, 0.215]))
    k.face(i, HP, HR)
    e(J, [0, 0.21, 0], [0.215, 0.225, 0.18])
    ring(GOLD, [0, 0.075, 0], 0.176, 0.017, Math.PI / 2, 0.84)
    ring(GOLD, [0, 0.345, 0.01], 0.135, 0.026, Math.PI / 2, 0.9)
    for (const y of [0.27, 0.2, 0.13]) e(GOLD, [0, y, 0.177 + (0.21 - Math.abs(y - 0.2)) * 0.02], [0.019, 0.019, 0.014])
    two((s) => {
      const h = up === 2 || (up === 1 && s > 0)
      e(foot || A, [0.105 * s, 0.035, 0.05], [0.082, 0.05, 0.1])
      e(J, [0.215 * s, h ? 0.33 : 0.2, 0.05], [0.068, 0.115, 0.07], (h ? -0.95 : 0.55) * s, h ? 0 : -0.4)
      e('#fff7e8', [(h ? 0.3 : 0.262) * s, h ? 0.405 : 0.125, 0.09], [0.05, 0.05, 0.05])
      e(A, [(h ? 0.335 : 0.265) * s, h ? 0.45 : 0.1, 0.105], [0.05, 0.05, 0.05])
    })
  }
  const ingot = (k, x, y, z, s = 1) => {
    k.e('#ffd45c', [x, y, z], [0.105 * s, 0.045 * s, 0.06 * s])
    k.e('#ffe58f', [x, y + 0.035 * s, z], [0.05 * s, 0.045 * s, 0.042 * s])
    k.two((d) => k.e('#ffd45c', [x + d * 0.09 * s, y + 0.035 * s, z], [0.03 * s, 0.04 * s, 0.035 * s], -0.4 * d))
  }
  const packet = (k, x, y, z) => {
    const g = new T.BoxGeometry(0.13, 0.18, 0.02)
    g.rotateZ(0.12)
    g.translate(x, y, z)
    k.tint(g, '#ff4a36')
    k.e(GOLD, [x, y, z + 0.012], [0.032, 0.032, 0.008])
  }
  const orange = (k, x, y, z, r) => {
    k.e('#ff9422', [x, y, z], [r, r * 0.86, r])
    k.e('#6cc04a', [x + r * 0.35, y + r * 0.9, z], [r * 0.5, r * 0.12, r * 0.28], 0.3)
  }
  const flower = (k, x, y, z, r, c = '#ff8fb0') => {
    for (let i = 0; i < 5; i++) {
      const a = (i * O) / 5 + 0.3
      k.e(c, [x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, z], [r * 0.5, r * 0.5, r * 0.24])
    }
    k.e(GOLD, [x, y, z + r * 0.16], [r * 0.32, r * 0.32, r * 0.2])
  }
  const out = [
    (k) => {
      const { e, two, tube } = k,
        A = '#bdb8dd'
      little(k, 0, A, '#e8402f')
      two((s) => {
        e(A, [0.31 * s, 0.93, -0.04], [0.185, 0.185, 0.06])
        e('#ffb7c4', [0.31 * s, 0.925, 0.006], [0.135, 0.135, 0.045])
      })
      tube(
        '#ffb7c4',
        [
          [0, 0.08, -0.15],
          [0.24, 0.05, -0.24],
          [0.4, 0.18, -0.18],
          [0.36, 0.33, -0.12],
        ],
        0.026,
        0.014,
      )
      ingot(k, 0, 0.14, 0.235)
    },
    (k) => {
      const { e, two, tube } = k,
        A = '#d1935f'
      little(k, 1, A, '#22a38c', { up: 1, foot: '#7a4a30' })
      two((s) => {
        e(A, [0.43 * s, 0.72, -0.03], [0.14, 0.07, 0.06], -0.35 * s)
        e('#ffc2b0', [0.435 * s, 0.715, 0.01], [0.09, 0.04, 0.04], -0.35 * s)
        tube(
          '#fff3d2',
          [
            [0.2 * s, 0.9, 0],
            [0.31 * s, 0.97, 0],
            [0.32 * s, 1.09, 0.02],
          ],
          0.055,
          0.022,
          8,
        )
      })
      e('#9a6038', [0, 0.95, 0.1], [0.13, 0.075, 0.12])
      e('#9a6038', [0.07, 0.92, 0.17], [0.07, 0.06, 0.07])
    },
    (k) => {
      const { e, two, tube } = k,
        A = '#ffb04a',
        K = '#5a2d1c'
      little(k, 2, A, '#e8402f', { up: 2 })
      two((s) => {
        e(A, [0.28 * s, 0.93, -0.02], [0.12, 0.12, 0.06])
        e('#fff0d4', [0.28 * s, 0.925, 0.02], [0.075, 0.075, 0.045])
      })
      tube(
        A,
        [
          [0, 0.09, -0.15],
          [0.26, 0.06, -0.24],
          [0.42, 0.24, -0.18],
          [0.36, 0.42, -0.14],
        ],
        0.045,
        0.042,
      )
      e(K, [0.41, 0.22, -0.185], [0.05, 0.028, 0.05])
      e(K, [0.36, 0.42, -0.14], [0.05, 0.055, 0.05])
    },
    (k) => {
      const { e, two, tube } = k,
        A = '#fff2f3'
      little(k, 3, A, '#ff6f8d')
      two((s) => {
        e(A, [0.155 * s, 1.11, -0.03], [0.09, 0.25, 0.06], -0.14 * s)
        e('#ffb3c4', [0.158 * s, 1.1, 0.012], [0.053, 0.18, 0.036], -0.14 * s)
      })
      e('#ffffff', [0, 0.12, -0.2], [0.1, 0.1, 0.09])
      orange(k, 0, 0.15, 0.24, 0.085)
      flower(k, 0.27, 0.9, 0.17, 0.07)
    },
    null,
    (k) => {
      const { e, two, tube, ring } = k,
        A = '#a5df6e',
        B = '#e4f8a8',
        P = []
      for (let i = 0; i <= 20; i++) {
        const t = i / 20,
          a = t * O * 1.9 + 0.5,
          r = 0.32 - 0.14 * t
        P.push([Math.cos(a) * r, 0.105 + 0.26 * t, Math.sin(a) * r])
      }
      P.push([0.03, 0.44, 0.03], [0, 0.5, 0.03])
      tube(A, P, 0.07, 0.125, 64)
      for (let i = 0; i < 10; i++) {
        const a = i * 0.62 + 0.3,
          t = (a - 0.5) / (O * 1.9),
          r = 0.32 - 0.14 * t
        e(
          B,
          [Math.cos(a) * (r + 0.082), 0.115 + 0.26 * Math.max(0, t), Math.sin(a) * (r + 0.082)],
          [0.038, 0.05, 0.038],
        )
      }
      const H = [0, 0.72, 0.03],
        R = [0.37, 0.31, 0.31]
      e(A, H, R)
      two((s) => e(A, [0.17 * s, 0.63, 0.08], [0.18, 0.15, 0.19]))
      k.face(5, H, R)
      ring('#e8402f', [0, 0.455, 0.035], 0.14, 0.042, Math.PI / 2)
      two((s) => e('#e8402f', [0.085 * s, 0.425, 0.2], [0.075, 0.05, 0.03], 0.35 * s))
      e(GOLD, [0, 0.42, 0.215], [0.035, 0.035, 0.03])
      flower(k, -0.24, 0.96, 0.12, 0.075, '#ff7f9f')
    },
    (k) => {
      const { e, two, tube, cone } = k,
        A = '#e8a466',
        M = '#8a4f34'
      little(k, 6, A, '#3a7fd0', { up: 1, foot: '#7a4a30' })
      two((s) => {
        e(A, [0.21 * s, 0.99, -0.02], [0.07, 0.13, 0.05], -0.2 * s)
        e('#ffd2b8', [0.21 * s, 0.98, 0.02], [0.04, 0.085, 0.035], -0.2 * s)
      })
      for (const [x, y, z, r] of [
        [0, 0.99, 0.03, 0.12],
        [0.09, 0.95, 0.14, 0.1],
        [-0.05, 0.95, 0.17, 0.09],
        [0, 0.93, -0.13, 0.15],
        [0, 0.76, -0.27, 0.15],
        [0, 0.58, -0.28, 0.13],
      ])
        e(M, [x, y, z], [r, r * 0.86, r])
      tube(
        M,
        [
          [0, 0.14, -0.15],
          [0.14, 0.24, -0.28],
          [0.24, 0.05, -0.32],
        ],
        0.06,
        0.035,
        8,
      )
      packet(k, -0.03, 0.17, 0.22)
    },
    (k) => {
      const { e, two, tube, cone } = k,
        A = '#fff4e4',
        W = '#d9a066'
      little(k, 7, A, '#e8402f', {
        foot: '#6d4a38',
      }) /* a goat (山羊): horns up and back, ears out, a forelock and a beard */
      for (const [x, y, z, a] of [
        [0, 0.97, 0.17, 0],
        [0.07, 0.96, 0.15, -0.5],
        [-0.07, 0.96, 0.15, 0.5],
      ])
        e(W, [x, y, z], [0.05, 0.1, 0.05], a)
      two((s) => {
        e(A, [0.47 * s, 0.66, 0.0], [0.16, 0.062, 0.045], -0.42 * s)
        e('#ffb9b0', [0.475 * s, 0.655, 0.028], [0.11, 0.036, 0.03], -0.42 * s)
        tube(
          '#b98a55',
          [
            [0.13 * s, 0.93, 0.04],
            [0.19 * s, 1.12, 0.0],
            [0.25 * s, 1.27, -0.1],
            [0.29 * s, 1.33, -0.24],
          ],
          0.062,
          0.016,
          12,
        )
      })
      cone(W, [0, 0.235, 0.29], 0.075, 0.2, Math.PI - 0.22)
      e(W, [0, 0.32, 0.27], [0.085, 0.05, 0.07])
      ingot(k, 0, 0.08, 0.26)
    },
    (k) => {
      const { e, two, tube } = k,
        A = '#c08455',
        S = '#ffe3c4'
      little(k, 8, A, '#ffb52e', { up: 2 })
      two((s) => {
        e(A, [0.42 * s, 0.66, -0.02], [0.125, 0.13, 0.055])
        e(S, [0.425 * s, 0.66, 0.02], [0.08, 0.088, 0.04])
      })
      e(A, [0, 1, 0.02], [0.05, 0.08, 0.05], 0.3)
      e(A, [0.05, 0.99, 0.02], [0.04, 0.07, 0.04], -0.5)
      tube(
        A,
        [
          [0, 0.1, -0.15],
          [0.26, 0.05, -0.24],
          [0.44, 0.22, -0.2],
          [0.4, 0.42, -0.16],
          [0.29, 0.38, -0.16],
        ],
        0.036,
        0.028,
        16,
      )
    },
    (k) => {
      const { e, two, tube, cone } = k,
        R = '#ff4a3d'
      little(k, 9, '#fffaf0', '#e8402f', { foot: '#ffae2e' })
      cone('#ffae2e', [0, 0.575, 0.375], 0.075, 0.13, Math.PI / 2)
      e('#ff9320', [0, 0.535, 0.345], [0.05, 0.03, 0.05])
      e(R, [0.035, 0.48, 0.325], [0.035, 0.05, 0.03])
      e(R, [-0.035, 0.48, 0.325], [0.035, 0.05, 0.03])
      for (const [y, z, r] of [
        [0.985, 0.13, 0.07],
        [1.03, 0.01, 0.095],
        [0.98, -0.12, 0.08],
      ])
        e(R, [0, y, z], [0.045, r, r])
      ;[
        ['#2aa5a0', 0, 0.58],
        [R, 0.1, 0.5],
        ['#ffc53d', -0.1, 0.5],
        ['#4d8fe0', 0.18, 0.38],
        ['#2aa5a0', -0.18, 0.38],
      ].forEach(([c, x, h]) =>
        tube(
          c,
          [
            [x * 0.4, 0.16, -0.14],
            [x, 0.2 + h * 0.45, -0.3],
            [x * 1.7, h, -0.36],
            [x * 2.1, h - 0.13, -0.46],
          ],
          0.05,
          0.036,
          9,
        ),
      )
    },
    (k) => {
      const { e, two, tube } = k,
        A = '#fbd296',
        B = '#c98a52'
      little(k, 10, A, '#22a38c', { up: 1 })
      two((s) => e(B, [0.4 * s, 0.66, 0.02], [0.085, 0.2, 0.12], 0.3 * s))
      tube(
        A,
        [
          [0, 0.12, -0.15],
          [0.13, 0.2, -0.26],
          [0.12, 0.36, -0.25],
        ],
        0.045,
        0.036,
        8,
      )
      packet(k, -0.03, 0.17, 0.22)
    },
    (k) => {
      const { e, two, tube } = k,
        A = '#ffc1cd',
        N = '#ff93a8'
      little(k, 11, A, '#e8402f', { up: 2, foot: N })
      e(N, [0, 0.585, 0.335], [0.115, 0.085, 0.055])
      two((s) => {
        e('#d9546f', [0.042 * s, 0.59, 0.384], [0.018, 0.03, 0.01])
        e(N, [0.27 * s, 0.925, 0.03], [0.115, 0.12, 0.045], -0.5 * s, 0.35)
      })
      k.ring('#b32a1d', [0, -0.005, 0], 0.4, 0.055)
      const g = new T.LatheGeometry(
        [
          [0.0, -0.14],
          [0.24, -0.13],
          [0.4, -0.02],
          [0.45, 0.0],
        ].map((p) => new T.Vector2(...p)),
        26,
      )
      k.tint(g, '#c93524')
      k.ring(GOLD, [0, 0.03, 0], 0.42, 0.018)
    },
  ].map((f) => {
    if (!f) return null
    const k = kit()
    f(k)
    return k.done()
  })

  /* 龙: the long body lies along +x and is bent into waves on the graphics card */
  out[4] = (() => {
    const k = kit(),
      { e, two, tube, cone } = k,
      A = '#ffc23c',
      R = '#f0452f',
      C = '#fff0c4',
      L = 5.4,
      H = [0, 0.55, 0.12],
      HR = [0.47, 0.4, 0.39],
      r = (t) => 0.235 * (1 - Math.pow(t, 2.2) * 0.8) * (0.86 + 0.14 * Math.min(1, t * 6))
    const P = []
    for (let i = 0; i <= 30; i++) P.push([0.15 + (i / 30) * L, 0.45, 0])
    tube(A, P, 0, 0, lite ? 64 : 90, r)
    const B = []
    for (let i = 0; i <= 30; i++) {
      const t = i / 30
      B.push([0.2 + t * L * 0.95, 0.45 - r(t) * 0.42, r(t) * 0.26])
    }
    tube(C, B, 0, 0, lite ? 44 : 60, (t) => r(t) * 0.8)
    for (let i = 0; i < 24; i++) {
      const t = (i + 0.6) / 25,
        q = r(t)
      cone(R, [0.2 + t * L, 0.45 + q * 1.12, 0], q * 0.52, q * 1.15, 0, -0.45)
    }
    for (let i = 0; i < 20; i++) {
      const t = (i + 1) / 22,
        q = r(t)
      e('#ffdc7a', [0.25 + t * L, 0.45 + q * 0.42, q * 0.86], [q * 0.3, q * 0.24, q * 0.12])
      e('#ffb01f', [0.36 + t * L, 0.45 + q * 0.05, q * 0.95], [q * 0.26, q * 0.2, q * 0.1])
    }
    for (const x of [1.25, 3.15])
      for (const s of [1, -1]) {
        const z = 0.17 * s
        tube(
          A,
          [
            [x, 0.36, z],
            [x + 0.08, 0.18, z * 1.7],
            [x - 0.06, 0.06, z * 1.9],
          ],
          0.095,
          0.06,
          7,
        )
        for (const d of [-0.07, 0, 0.07]) e(C, [x - 0.12 + Math.abs(d) * 0.3, 0.03, z * 1.9 + d], [0.055, 0.032, 0.03])
        e(R, [x + 0.17, 0.27, z * 1.5], [0.1, 0.06, 0.05], 0.5)
      }
    for (const [a, l] of [
      [-0.75, 0.5],
      [-0.25, 0.66],
      [0.25, 0.66],
      [0.75, 0.5],
    ])
      e(R, [0.15 + L + l * 0.4 * Math.cos(a), 0.45 + Math.sin(a) * l * 0.5, 0], [l * 0.5, 0.085, 0.07], a)
    /* head */
    for (let i = 0; i < 13; i++) {
      const a = -0.95 + (i * (O * 0.5 + 1.9)) / 12
      e(i % 2 ? '#ff7a3c' : R, [Math.cos(a) * 0.47, 0.55 + Math.sin(a) * 0.42, -0.09], [0.2, 0.105, 0.13], a)
    }
    e(A, H, HR)
    two((s) => {
      e(A, [0.23 * s, 0.44, 0.2], [0.23, 0.19, 0.24])
      e(A, [0.48 * s, 0.63, -0.02], [0.15, 0.065, 0.06], 0.55 * s)
      e('#ffb7a0', [0.485 * s, 0.63, 0.03], [0.095, 0.038, 0.04], 0.55 * s)
    })
    k.face(4, H, HR)
    two((s) => {
      const G = '#c9803a'
      tube(
        G,
        [
          [0.17 * s, 0.88, 0.08],
          [0.24 * s, 1.06, 0.02],
          [0.21 * s, 1.24, -0.02],
          [0.3 * s, 1.38, -0.04],
        ],
        0.05,
        0.026,
        12,
      )
      tube(
        G,
        [
          [0.235 * s, 1.08, 0.01],
          [0.37 * s, 1.15, 0.02],
          [0.42 * s, 1.26, 0.02],
        ],
        0.034,
        0.02,
        8,
      )
      tube(
        G,
        [
          [0.215 * s, 1.2, -0.01],
          [0.11 * s, 1.29, 0],
        ],
        0.028,
        0.018,
        5,
      )
      tube(
        '#ffe28a',
        [
          [0.25 * s, 0.46, 0.5],
          [0.48 * s, 0.4, 0.56],
          [0.64 * s, 0.5, 0.5],
          [0.8 * s, 0.44, 0.44],
          [0.9 * s, 0.56, 0.4],
        ],
        0.024,
        0.007,
        20,
      )
    })
    for (const [x, h] of [
      [-0.09, 0.13],
      [0, 0.19],
      [0.09, 0.13],
    ])
      e('#ff7a3c', [x, 0.2 - h * 0.3, 0.36], [0.05, h, 0.05])
    e('#ff7a3c', [0, 0.95, 0.12], [0.09, 0.13, 0.1])
    e(R, [0.07, 0.93, 0.1], [0.07, 0.11, 0.08], -0.5)
    e(R, [-0.07, 0.93, 0.1], [0.07, 0.11, 0.08], 0.5)
    return k.done()
  })()

  /* three fire goats for 丁未. Goats, not sheep: folklorists lean to 山羊 for the zodiac 羊. Plump smooth cream bodies, tall horns, a beard, and a brocade cloth on the back in the colours of fire: red, orange, gold */
  const sheep = [
    [12, '#e2382a', '#ffcb4a', '#ff7a3c'],
    [13, '#f2761c', '#ffe08a', '#ffb03c'],
    [14, '#f7b62c', '#e2382a', '#ffd86a'],
  ].map(([f, C, TR, SK]) => {
    const k = kit(),
      { e, two, tube, ring } = k,
      A = '#fff1dc',
      A2 = '#ffe3c4',
      GD = '#ffd257'
    /* one smooth shape from the rump, along the back, up into the neck */
    const sp = new T.CatmullRomCurve3(
        [
          [0, 0.55, -0.64],
          [0, 0.565, -0.4],
          [0, 0.575, -0.12],
          [0, 0.6, 0.12],
          [0, 0.72, 0.27],
          [0, 0.9, 0.33],
        ].map(V),
      ),
      rad = (t) => {
        const s = Math.min(1, t / 0.17)
        return (
          0.345 *
          Math.sqrt(Math.max(0, 1 - (1 - s) * (1 - s))) *
          (1 - 0.42 * Math.pow(Math.max(0, (t - 0.5) / 0.5), 1.25))
        )
      }
    const loft = (c, t0, t1, a0, a1, nt, na, grow = 0) => {
      const pos = [],
        nor = [],
        idx = [],
        p = new T.Vector3(),
        q = new T.Vector3(),
        at = (t, a, o) => {
          sp.getPointAt(Math.min(1, Math.max(0, t)), p)
          sp.getTangentAt(Math.min(1, Math.max(0, t)), q)
          const r = rad(t) + grow,
            l = Math.hypot(q.y, q.z) || 1,
            uy = q.z / l,
            uz = -q.y / l
          return o.set(p.x + Math.sin(a) * r * 0.95, p.y + Math.cos(a) * r * uy, p.z + Math.cos(a) * r * uz)
        },
        u = new T.Vector3(),
        v = new T.Vector3(),
        w = new T.Vector3()
      for (let i = 0; i <= nt; i++)
        for (let j = 0; j <= na; j++) {
          const t = t0 + ((t1 - t0) * i) / nt,
            a = a0 + ((a1 - a0) * j) / na
          at(t, a, u)
          pos.push(u.x, u.y, u.z)
          const h = 0.012
          at(t + h, a, v).sub(at(t - h, a, w))
          const du = v.clone()
          at(t, a + 0.05, v).sub(at(t, a - 0.05, w))
          const n = v.cross(du)
          if (n.lengthSq() < 1e-9) n.set(0, 0, -1)
          n.normalize()
          sp.getPointAt(Math.min(1, Math.max(0, t)), p)
          if (n.dot(w.copy(u).sub(p)) < 0) n.negate()
          nor.push(n.x, n.y, n.z)
          if (i < nt && j < na) {
            const b = i * (na + 1) + j
            idx.push(b, b + na + 1, b + 1, b + 1, b + na + 1, b + na + 2)
          }
        }
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3))
      g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2))
      g.setIndex(idx)
      k.tint(g, c)
      return at
    }
    const at = loft(A, 0, 1, 0, O, lite ? 22 : 32, lite ? 18 : 28)
    /* the cloth, its gold edge, and a round gold patch on each side */
    const t0 = 0.235,
      t1 = 0.56,
      w = 1.92
    loft(C, t0, t1, -w, w, 12, lite ? 18 : 26, 0.016)
    const P = new T.Vector3(),
      edge = (n, fn) => {
        const pts = []
        for (let i = 0; i <= n; i++) {
          const [t, a] = fn(i / n)
          at(t, a, P)
          const c = sp.getPointAt(t),
            d = P.clone().sub(c).normalize().multiplyScalar(0.022)
          pts.push([P.x + d.x, P.y + d.y, P.z + d.z])
        }
        tube(TR, pts, 0.017, 0.017, n)
      }
    edge(18, (u) => [t0, -w + 2 * w * u])
    edge(18, (u) => [t1, -w + 2 * w * u])
    for (const s of [-1, 1]) {
      edge(8, (u) => [t0 + (t1 - t0) * u, s * w])
      const m = (t0 + t1) / 2
      at(m, s * 1.28, P)
      const c = sp.getPointAt(m),
        d = P.clone().sub(c).normalize()
      e(TR, [P.x + d.x * 0.02, P.y + d.y * 0.02, P.z], [0.03, 0.082, 0.082], Math.atan2(d.y, d.x))
      e(C, [P.x + d.x * 0.032, P.y + d.y * 0.032, P.z], [0.03, 0.05, 0.05], Math.atan2(d.y, d.x))
      for (let q = 0; q < 4; q++) {
        const t = t0 + (t1 - t0) * (0.14 + q * 0.24)
        at(t, s * w, P)
        e(TR, [P.x * 1.03, P.y - 0.045, P.z], [0.017, 0.042, 0.017])
      }
    }
    /* legs in coloured socks, split hooves, a little flame of a tail */
    two((s) => {
      for (const x of [0.13, -0.4]) {
        tube(
          A,
          [
            [0.165 * s, 0.4, x],
            [0.175 * s, 0.24, x + 0.01],
          ],
          0.092,
          0.074,
          5,
        )
        tube(
          SK,
          [
            [0.175 * s, 0.235, x + 0.01],
            [0.175 * s, 0.095, x],
          ],
          0.077,
          0.07,
          4,
        )
        for (const h of [-1, 1]) e('#6a2f1e', [(0.175 + h * 0.034) * s, 0.045, x + 0.022], [0.038, 0.048, 0.07])
      }
    })
    e(SK, [0, 0.72, -0.68], [0.075, 0.13, 0.08], 0, -0.45)
    e(TR, [0, 0.8, -0.74], [0.042, 0.08, 0.045], 0, -0.55)
    /* head */
    const H = [0, 0.95, 0.38],
      R = [0.285, 0.272, 0.24]
    e(A, H, R)
    two((s) => e(A, [0.12 * s, 0.87, 0.43], [0.135, 0.115, 0.14]))
    k.face(f, H, R)
    two((s) => {
      e(A, [0.355 * s, 0.985, 0.32], [0.14, 0.062, 0.045], -0.34 * s)
      e(PINK, [0.36 * s, 0.98, 0.35], [0.09, 0.034, 0.024], -0.34 * s)
      const h = [
        [0.1 * s, 1.15, 0.33],
        [0.14 * s, 1.3, 0.29],
        [0.19 * s, 1.43, 0.18],
        [0.23 * s, 1.5, 0.02],
        [0.255 * s, 1.5, -0.12],
      ]
      tube('#a8683a', h, 0.056, 0.018, 16)
      for (let c = 0; c < 4; c++) {
        const u = 0.12 + c * 0.17,
          i0 = Math.floor(u * 4),
          t = u * 4 - i0,
          a = h[i0],
          b = h[i0 + 1],
          m = a.map((v, q) => v + (b[q] - v) * t)
        ring(GD, m, 0.05 * (1 - u * 0.58), 0.011, Math.PI / 2 - 0.35 - u * 1.1)
      }
    })
    /* soft curls on the brow */
    e(SK, [0, 1.2, 0.44], [0.068, 0.088, 0.062], 0.0, 0.35)
    e(SK, [0.075, 1.185, 0.42], [0.052, 0.07, 0.052], -0.55, 0.3)
    e(SK, [-0.075, 1.185, 0.42], [0.052, 0.07, 0.052], 0.55, 0.3)
    /* a small white beard, hanging straight from the chin */
    for (const [x, L, w] of [
      [0, 0.27, 0.062],
      [0.045, 0.19, 0.045],
      [-0.045, 0.19, 0.045],
    ]) {
      const g = new T.LatheGeometry(
        [
          [0, -0.05],
          [0.75, 0.02],
          [1, 0.16],
          [0.86, 0.45],
          [0.45, 0.78],
          [0, 1],
        ].map(([a, b]) => new T.Vector2(a * w, b * L)),
        12,
      )
      g.rotateX(Math.PI - 0.22)
      g.rotateZ(-x * 3)
      g.translate(x, 0.775, 0.585)
      k.tint(g, '#ffffff')
    }
    return k.done()
  })

  /* the Nian, built only when it is needed: a hunched beast of black ink. Bone claws, one broken horn, teeth in rows, a jaw that opens, four eyes that light up. Head to +z */
  const nian = () => {
    let sd = 7
    const r = (a = 0, b = 1) => {
      sd = (sd * 16807) % 2147483647
      return a + ((b - a) * sd) / 2147483647
    }
    const K1 = kit(),
      J = kit(),
      Y = kit(),
      { e, cone, tube, two } = K1,
      I = '#23262f',
      I2 = '#30343f',
      BN = '#d8d2bd',
      BD = '#8d8874',
      FL = '#4a0f1a'
    /* hump, chest, belly, hips */
    e(I, [0, 0.8, -0.38], [0.5, 0.44, 0.52], 0, 0.25)
    e(I2, [0, 0.6, -0.05], [0.4, 0.4, 0.36])
    e(I, [0, 0.52, -0.86], [0.3, 0.27, 0.44])
    e(I, [0, 0.5, -1.18], [0.35, 0.34, 0.34])
    e(I, [0, 0.93, -0.02], [0.3, 0.28, 0.34])
    /* long front arms, bent out, with four hooked claws */
    two((s) => {
      tube(
        I,
        [
          [0.36 * s, 0.88, -0.2],
          [0.66 * s, 0.72, -0.12],
          [0.7 * s, 0.4, 0.06],
          [0.56 * s, 0.1, 0.26],
        ],
        0.21,
        0.115,
        14,
      )
      e(I2, [0.69 * s, 0.56, -0.02], [0.15, 0.17, 0.16])
      e(I, [0.56 * s, 0.08, 0.34], [0.17, 0.09, 0.2])
      for (let c = 0; c < 4; c++) {
        const x = 0.56 * s + (c - 1.5) * 0.095
        tube(
          BN,
          [
            [x, 0.09, 0.46],
            [x + (c - 1.5) * 0.025, 0.13, 0.6],
            [x + (c - 1.5) * 0.04, 0.02, 0.72],
          ],
          0.036,
          0.004,
          7,
        )
      }
      cone(BD, [0.8 * s, 0.62, -0.08], 0.05, 0.26, -0.4, -1.2 * s)
      tube(
        I,
        [
          [0.3 * s, 0.58, -1.12],
          [0.5 * s, 0.48, -0.98],
          [0.44 * s, 0.26, -1.26],
          [0.42 * s, 0.07, -1.08],
        ],
        0.2,
        0.1,
        12,
      )
      e(I, [0.42 * s, 0.07, -1.02], [0.14, 0.08, 0.2])
      for (let c = 0; c < 3; c++)
        tube(
          BN,
          [
            [0.42 * s + (c - 1) * 0.09, 0.08, -0.88],
            [0.42 * s + (c - 1) * 0.1, 0.02, -0.72],
          ],
          0.03,
          0.004,
          4,
        )
    })
    /* skull: low brow, sunken cheeks, long upper jaw */
    e(I, [0, 1.04, 0.34], [0.34, 0.25, 0.35])
    e(I2, [0, 0.97, 0.68], [0.235, 0.135, 0.32])
    e(I, [0, 1.06, 0.8], [0.12, 0.07, 0.17], 0, 0.35)
    two((s) => {
      e(I2, [0.19 * s, 1.155, 0.6], [0.21, 0.062, 0.12], 0.5 * s, 0.1)
      e(I, [0.31 * s, 0.94, 0.46], [0.09, 0.1, 0.24])
      e('#07080b', [0.165 * s, 1.055, 0.635], [0.115, 0.075, 0.07], 0.42 * s)
      e('#07080b', [0.055 * s, 1.03, 0.965], [0.034, 0.022, 0.03], 0.6 * s)
      for (let c = 0; c < 3; c++)
        cone(BD, [(0.2 + c * 0.075) * s, 1.2 + c * 0.035, 0.5 - c * 0.05], 0.026, 0.13 - c * 0.02, -0.5, -0.35 * s)
    })
    for (const [x, y, q, w] of [
      [0.12, 0.99, 0.86, 0.035],
      [-0.17, 1.0, 0.78, 0.045],
      [0.08, 1.24, 0.5, 0.04],
      [-0.24, 1.13, 0.36, 0.05],
    ])
      e(I2, [x, y, q], [w, w, w])
    /* upper teeth: uneven, too many, two long fangs */
    for (let t = 0; t < 17; t++) {
      const a = (t / 16 - 0.5) * 2.7,
        big = t === 4 || t === 12,
        h = big ? 0.3 : r(0.07, 0.15)
      cone(
        r() < 0.25 ? BD : BN,
        [0.205 * Math.sin(a) + r(-0.008, 0.008), 0.885 - h * 0.42, 0.665 + 0.285 * Math.cos(a)],
        big ? 0.036 : r(0.018, 0.027),
        h,
        Math.PI + r(-0.12, 0.12),
        r(-0.16, 0.16),
      )
    }
    /* horns: one long and ridged, one snapped off */
    tube(
      BD,
      [
        [0.22 * 1, 1.2, 0.22],
        [0.46, 1.42, 0.1],
        [0.74, 1.54, 0.1],
        [0.92, 1.44, 0.34],
        [0.9, 1.3, 0.56],
      ],
      0.115,
      0.012,
      22,
    )
    for (let c = 0; c < 7; c++) {
      const u = c / 7,
        cv = [
          [0.3, 1.28, 0.18],
          [0.42, 1.39, 0.11],
          [0.56, 1.47, 0.09],
          [0.7, 1.525, 0.09],
          [0.81, 1.51, 0.17],
          [0.88, 1.46, 0.28],
          [0.92, 1.41, 0.39],
        ][c]
      K1.ring('#6d6346', cv, 0.105 * (1 - u * 0.75), 0.016, 0.3)
    }
    tube(
      BD,
      [
        [-0.22, 1.2, 0.22],
        [-0.43, 1.4, 0.1],
        [-0.6, 1.49, 0.08],
      ],
      0.115,
      0.085,
      10,
    )
    for (const [x, y, q, a] of [
      [-0.68, 1.55, 0.08, 0.9],
      [-0.66, 1.49, 0.13, 1.3],
      [-0.67, 1.5, 0.02, 0.6],
    ])
      cone(BD, [x, y, q], 0.045, 0.17, 0, a)
    cone(BD, [0, 1.36, 0.48], 0.05, 0.34, 0.35)
    cone(BD, [0.03, 1.31, 0.3], 0.045, 0.24, 0.1)
    /* matted mane, blown back */
    for (let t = 0; t < (lite ? 54 : 84); t++) {
      const a = r(-2.5, 2.5),
        q = r(-0.34, 0.24),
        R = r(0.26, 0.42),
        h = r(0.26, 0.62),
        x = Math.sin(a),
        y = Math.cos(a)
      const g = new T.ConeGeometry(r(0.03, 0.07), h, 5)
      g.translate(0, h * 0.42, 0)
      g.rotateX(-r(0.7, 1.25))
      g.rotateZ(-a + r(-0.25, 0.25))
      g.translate(x * R, 0.98 + y * R * 0.82, q)
      K1.tint(g, r() < 0.3 ? '#3a4250' : '#14161c')
    }
    /* wet fur in clumps, hanging down and back */
    {
      const up = new T.Vector3(0, 1, 0),
        d = new T.Vector3(),
        n = new T.Vector3(),
        q4 = new T.Quaternion()
      for (const [c, R, m] of [
        [[0, 0.8, -0.38], [0.5, 0.44, 0.52], 46],
        [[0, 0.6, -0.05], [0.4, 0.4, 0.36], 44],
        [[0, 0.52, -0.86], [0.3, 0.27, 0.44], 20],
        [[0, 0.5, -1.18], [0.35, 0.34, 0.34], 22],
        [[0.6, 0.72, -0.12], [0.17, 0.22, 0.18], 22],
        [[-0.6, 0.72, -0.12], [0.17, 0.22, 0.18], 22],
        [[0.67, 0.42, 0.04], [0.15, 0.2, 0.15], 18],
        [[-0.67, 0.42, 0.04], [0.15, 0.2, 0.15], 18],
        [[0, 0.99, 0.28], [0.33, 0.24, 0.28], 26],
      ])
        for (let t = 0; t < (lite ? m * 0.6 : m); t++) {
          const y = r(-0.85, 0.95),
            a = r(0, O),
            k = Math.sqrt(1 - y * y)
          n.set(Math.cos(a) * k, y, Math.sin(a) * k)
          const h = r(0.1, 0.27),
            g = new T.ConeGeometry(r(0.022, 0.05), h, 4)
          g.translate(0, h * 0.34, 0)
          d.set(n.x * 0.55 + r(-0.18, 0.18), n.y * 0.35 - 0.75, n.z * 0.55 - 0.25 + r(-0.15, 0.15)).normalize()
          g.applyQuaternion(q4.setFromUnitVectors(up, d))
          g.translate(c[0] + n.x * R[0] * 0.97, c[1] + n.y * R[1] * 0.97, c[2] + n.z * R[2] * 0.97)
          K1.tint(g, ['#101218', '#1b1e27', '#2c313c', '#454c59'][Math.floor(r(0, 4))])
        }
    }
    /* bony ridge and a spiked tail */
    for (let t = 0; t < 11; t++) {
      const u = t / 10,
        h = (0.34 - 0.2 * u) * r(0.75, 1.2)
      cone(
        BD,
        [r(-0.03, 0.03), 1.26 - u * 0.52 - (u > 0.6 ? 0.05 : 0), -0.28 - u * 1.12],
        0.055 - u * 0.02,
        h,
        -0.55 - u * 0.4,
        r(-0.12, 0.12),
      )
    }
    tube(
      I,
      [
        [0, 0.62, -1.4],
        [0.08, 0.62, -1.75],
        [0.26, 0.92, -2.0],
        [0.22, 1.3, -1.95],
      ],
      0.13,
      0.05,
      16,
    )
    for (let t = 0; t < 9; t++) {
      const a = t * 2.4
      cone(
        BN,
        [0.22 + Math.cos(a) * 0.06, 1.24 + t * 0.018, -1.95 + Math.sin(a) * 0.06],
        0.03,
        0.24,
        Math.sin(a) * 1.1,
        -Math.cos(a) * 1.1,
      )
    }
    /* lower jaw, around its hinge */
    J.e(I2, [0, -0.045, 0.28], [0.205, 0.065, 0.34])
    J.e(FL, [0, -0.005, 0.27], [0.165, 0.045, 0.29])
    J.two((s) => {
      J.e(I, [0.2 * s, 0.02, 0.06], [0.07, 0.1, 0.13])
      J.tube(
        BN,
        [
          [0.165 * s, 0.0, 0.47],
          [0.215 * s, 0.13, 0.53],
          [0.185 * s, 0.29, 0.5],
        ],
        0.04,
        0.005,
        8,
      )
    })
    for (let t = 0; t < 13; t++) {
      const a = (t / 12 - 0.5) * 2.5,
        h = r(0.06, 0.13)
      J.cone(
        r() < 0.25 ? BD : BN,
        [0.175 * Math.sin(a), h * 0.4, 0.29 + 0.28 * Math.cos(a)],
        r(0.016, 0.025),
        h,
        r(-0.12, 0.12),
        r(-0.16, 0.16),
      )
    }
    J.tube(
      '#7a1626',
      [
        [0, 0.03, 0.1],
        [0.01, 0.07, 0.34],
        [-0.02, 0.01, 0.62],
        [0.05, -0.14, 0.74],
      ],
      0.07,
      0.026,
      14,
    )
    for (let t = 0; t < 5; t++)
      J.cone('#14161c', [r(-0.13, 0.13), -0.17, 0.36 + r(-0.1, 0.2)], 0.028, r(0.16, 0.3), Math.PI - 0.25)
    /* eyes: two and two more */
    Y.two((s) => {
      Y.e('#ffffff', [0.168 * s, 1.052, 0.69], [0.075, 0.03, 0.03], 0.45 * s)
      Y.e('#ffffff', [0.285 * s, 1.115, 0.575], [0.032, 0.016, 0.02], 0.6 * s)
    })
    return { body: merge(K1.parts), jaw: merge(J.parts), eyes: merge(Y.parts) }
  }
  return { animals: out, sheep, nian }
}
