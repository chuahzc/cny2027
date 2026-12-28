/* ---------- sixteen red packet designs, drawn once and used on the tree, in the picker and in the list ---------- */
const PACKETS = [
  { n: 'Fortune', z: '福气', c: '福', a: '#e03d29', b: '#a9190f', k: '#f1c062', ink: '#ffd98a', t: '#fff0cf' },
  { n: 'Gold', z: '旺财', c: '旺', a: '#f9d576', b: '#dc9c33', k: '#b3261a', ink: '#b3261a', t: '#6d140b' },
  { n: 'Blossom', z: '春花', c: '春', a: '#ffd3dc', b: '#f08fa9', k: '#b3264d', ink: '#a81e45', t: '#6e1030' },
  { n: 'Goat', z: '瑞羊', c: '羊', a: '#c9291c', b: '#8c130b', k: '#f1c062', ink: '#ffd98a', t: '#fff0cf' },
  { n: 'Mandarin', z: '大吉', c: '吉', a: '#1f8a72', b: '#0d5548', k: '#f4c763', ink: '#ffe09a', t: '#f3fbe8' },
  { n: 'Koi', z: '年年有余', c: '余', a: '#1c7396', b: '#0c3f60', k: '#f4c763', ink: '#ffe09a', t: '#eaf7fb' },
  { n: 'Fireworks', z: '欢乐', c: '乐', a: '#4a2468', b: '#23103f', k: '#f4c763', ink: '#ffe09a', t: '#fbeeff' },
  { n: 'Cloud', z: '平安', c: '安', a: '#fff6e2', b: '#f0d9ac', k: '#c92a1c', ink: '#c92a1c', t: '#6d140b' },
  { n: 'Peony', z: '花开富贵', c: '富', a: '#8c1746', b: '#4d0a2b', k: '#f0c26b', ink: '#ffdf9c', t: '#ffeef3' },
  { n: 'Peaches', z: '寿桃长寿', c: '寿', a: '#ffe3bd', b: '#f6a56a', k: '#b3261a', ink: '#b3261a', t: '#6d140b' },
  { n: 'Moon', z: '团团圆圆', c: '圆', a: '#253a7a', b: '#0d1a45', k: '#f3d27a', ink: '#ffe9a8', t: '#f2f1ff' },
  { n: 'Ingots', z: '招财进宝', c: '财', a: '#e8590c', b: '#b3300a', k: '#ffd873', ink: '#fff0b8', t: '#fff6dd' },
  { n: 'Bamboo', z: '健康', c: '康', a: '#dff0c8', b: '#a5cf86', k: '#1d6b3c', ink: '#175a32', t: '#0f4425' },
  { n: 'Magpies', z: '双喜', c: '喜', a: '#d81e4a', b: '#94102f', k: '#ffd98a', ink: '#ffe7b0', t: '#fff0ea' },
  { n: 'Sailing', z: '一帆风顺', c: '顺', a: '#37b3a8', b: '#0f6f78', k: '#ffe08a', ink: '#fff3c4', t: '#f0fffb' },
  { n: 'Firecrackers', z: '喜庆', c: '庆', a: '#ffd65c', b: '#f0921f', k: '#b8200f', ink: '#b8200f', t: '#6d140b' },
]
/* blank: leave the middle clear for writing */
function drawPacket(c, w, h, i, blank, lift = 0) {
  const p = PACKETS[i],
    u = w > h ? h / 380 : w / 248,
    O = Math.PI * 2,
    dot = (x, y, r, f) => {
      c.fillStyle = f
      c.beginPath()
      c.arc(x, y, r, 0, O)
      c.fill()
    },
    g = c.createLinearGradient(0, 0, w * 0.45, h)
  g.addColorStop(0, p.a)
  g.addColorStop(1, p.b)
  c.save()
  c.beginPath()
  c.rect(0, 0, w, h)
  c.clip()
  c.fillStyle = g
  c.fillRect(0, 0, w, h)
  const flower = (x, y, r, a = 0, f = '#fff3f5', m = '#e2577d') => {
    for (let k = 0; k < 5; k++) {
      const t = a + (k * O) / 5
      c.fillStyle = f
      c.beginPath()
      c.ellipse(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62, r * 0.52, r * 0.42, t, 0, O)
      c.fill()
    }
    dot(x, y, r * 0.24, m)
  }
  const cloud = (x, y, r) => {
    c.strokeStyle = p.k
    c.lineWidth = 3.4 * u
    c.lineCap = 'round'
    for (const [dx, s] of [
      [0, 1],
      [r * 1.25, 0.72],
      [-r * 1.2, 0.66],
    ]) {
      c.beginPath()
      for (let k = 0; k <= 26; k++) {
        const t = (k / 26) * O * 1.35 + Math.PI * 0.75,
          q = r * s * (1 - k / 34)
        c.lineTo(x + dx + Math.cos(t) * q, y + (1 - s) * r + Math.sin(t) * q)
      }
      c.stroke()
    }
    c.beginPath()
    c.moveTo(x - r * 2, y + r)
    c.lineTo(x + r * 2.1, y + r)
    c.stroke()
  }
  const orange = (x, y, r) => {
    dot(x, y, r, '#e8670d')
    dot(x - r * 0.2, y - r * 0.2, r * 0.7, '#f98f25')
    c.fillStyle = '#bfe08a'
    c.beginPath()
    c.ellipse(x + r * 0.35, y - r * 1.02, r * 0.5, r * 0.22, -0.5, 0, O)
    c.fill()
  }
  const spark = (x, y, r, f) => {
    c.strokeStyle = f
    c.lineWidth = 2.8 * u
    c.lineCap = 'round'
    for (let k = 0; k < 14; k++) {
      const t = (k * O) / 14
      c.beginPath()
      c.moveTo(x + Math.cos(t) * r * 0.32, y + Math.sin(t) * r * 0.32)
      c.lineTo(x + Math.cos(t) * r * 0.8, y + Math.sin(t) * r * 0.8)
      c.stroke()
      dot(x + Math.cos(t) * r, y + Math.sin(t) * r, 2.8 * u, f)
    }
  }
  const koi = (x, y, r, a, f) => {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    c.fillStyle = f
    c.beginPath()
    c.ellipse(0, 0, r, r * 0.4, 0, 0, O)
    c.fill()
    c.beginPath()
    c.moveTo(-r * 0.8, 0)
    c.quadraticCurveTo(-r * 1.5, -r * 0.7, -r * 1.65, -r * 0.45)
    c.quadraticCurveTo(-r * 1.3, 0, -r * 1.65, r * 0.45)
    c.quadraticCurveTo(-r * 1.5, r * 0.7, -r * 0.8, 0)
    c.fill()
    c.beginPath()
    c.ellipse(r * 0.1, -r * 0.42, r * 0.34, r * 0.18, 0.3, 0, O)
    c.fill()
    c.fillStyle = '#fff4e2'
    c.beginPath()
    c.ellipse(r * 0.1, r * 0.02, r * 0.34, r * 0.27, 0, 0, O)
    c.fill()
    dot(r * 0.7, -r * 0.1, r * 0.07, '#20140f')
    c.restore()
  }
  const B = h - 24 * u
  if (i === 0) {
    c.globalAlpha = 0.16
    c.strokeStyle = p.k
    c.lineWidth = 2.5 * u
    for (let y = 0; y < h + 30 * u; y += 31 * u)
      for (let x = (((y / (31 * u)) | 0) % 2) * 31 * u; x < w + 31 * u; x += 62 * u)
        for (const r of [30, 20, 10]) {
          c.beginPath()
          c.arc(x, y, r * u, Math.PI, 0)
          c.stroke()
        }
    c.globalAlpha = 1
  }
  if (i === 1) {
    c.globalAlpha = 0.3
    c.strokeStyle = '#fff4cf'
    c.lineWidth = 2.5 * u
    for (let k = -h; k < w + h; k += 26 * u) {
      c.beginPath()
      c.moveTo(k, 0)
      c.lineTo(k + h, h)
      c.moveTo(k, h)
      c.lineTo(k + h, 0)
      c.stroke()
    }
    c.globalAlpha = 1
  }
  if (i === 2) {
    c.strokeStyle = '#5b2d2b'
    c.lineCap = 'round'
    c.lineWidth = 7 * u
    c.beginPath()
    c.moveTo(w + 4 * u, B - 8 * u)
    c.quadraticCurveTo(w * 0.7, B - 6 * u, w * 0.42, h - 54 * u)
    c.stroke()
    c.lineWidth = 4 * u
    c.beginPath()
    c.moveTo(w * 0.72, B - 10 * u)
    c.quadraticCurveTo(w * 0.78, h - 72 * u, w * 0.9, h - 92 * u)
    c.stroke()
    flower(w * 0.42, h - 56 * u, 21 * u, 0.2)
    flower(w * 0.62, h - 36 * u, 18 * u, 0.9)
    flower(w * 0.88, h - 92 * u, 22 * u, 0.5)
    flower(w * 0.8, h - 46 * u, 24 * u, 0)
    if (!blank) {
      flower(30 * u, 92 * u, 14 * u, 0.4)
      flower(w - 34 * u, 110 * u, 11 * u, 0.1)
    }
  }
  if (i === 3) {
    const x = w / 2,
      y = h - (50 + lift) * u,
      r = 30 * u
    /* goat: tall horns, forelock, beard */ for (const s of [-1, 1]) {
      c.strokeStyle = '#f1c062'
      c.lineCap = 'round'
      c.lineWidth = 8 * u
      c.beginPath()
      c.moveTo(x + s * r * 0.3, y - r * 0.55)
      c.quadraticCurveTo(x + s * r * 0.42, y - r * 1.5, x + s * r * 1.12, y - r * 1.72)
      c.stroke()
      c.fillStyle = '#ffe9d2'
      c.beginPath()
      c.ellipse(x + s * r * 1.08, y - r * 0.02, r * 0.46, r * 0.17, s * 0.32, 0, O)
      c.fill()
    }
    c.fillStyle = '#fff8ec'
    c.beginPath()
    c.moveTo(x - r * 0.26, y + r * 0.7)
    c.quadraticCurveTo(x, y + r * 1.75, x + r * 0.05, y + r * 1.42)
    c.lineTo(x + r * 0.26, y + r * 0.7)
    c.fill()
    c.fillStyle = '#fff1e0'
    c.beginPath()
    c.ellipse(x, y + r * 0.05, r * 0.72, r * 0.8, 0, 0, O)
    c.fill()
    c.fillStyle = '#e0a868'
    for (const [d, a] of [
      [0, 0],
      [-0.2, 0.35],
      [0.2, -0.35],
    ]) {
      c.beginPath()
      c.ellipse(x + d * r, y - r * 0.56, r * 0.13, r * 0.3, a, 0, O)
      c.fill()
    }
    for (const s of [-1, 1]) {
      dot(x + s * r * 0.32, y + r * 0.02, r * 0.11, '#2a1712')
      dot(x + s * r * 0.5, y + r * 0.3, r * 0.13, '#f59a8c')
    }
    dot(x, y + r * 0.36, r * 0.09, '#a3524a')
  }
  if (i === 4) {
    orange(w * 0.26, h - 44 * u, 25 * u)
    orange(w * 0.72, h - 42 * u, 27 * u)
    orange(w * 0.49, h - 52 * u, 30 * u)
    if (!blank) {
      orange(w - 32 * u, 100 * u, 11 * u)
      orange(30 * u, 112 * u, 9 * u)
    }
  }
  if (i === 5) {
    c.globalAlpha = 0.45
    c.strokeStyle = '#bfe6ee'
    c.lineWidth = 2.6 * u
    for (let k = 0; k < 3; k++) {
      c.beginPath()
      for (let x = 0; x <= w; x += 6 * u) c.lineTo(x, h - (20 + k * 24) * u + Math.sin(x / (17 * u) + k) * 5 * u)
      c.stroke()
    }
    c.globalAlpha = 1
    koi(w * 0.34, h - 62 * u, 36 * u, -0.25, '#ef5a33')
    koi(w * 0.74, h - 42 * u, 27 * u, 0.2, '#f4b43c')
  }
  if (i === 6) {
    spark(w * 0.24, h - 56 * u, 28 * u, '#ffc34d')
    spark(w * 0.76, h - 50 * u, 33 * u, '#ff7f9c')
    spark(w * 0.5, h - 34 * u, 17 * u, '#8fe8c6')
    if (!blank) {
      spark(w - 38 * u, 100 * u, 14 * u, '#ffc34d')
    }
  }
  if (i === 7) {
    cloud(w * 0.33, h - 52 * u, 18 * u)
    cloud(w * 0.76, h - 82 * u, 12 * u)
    if (!blank) {
      cloud(w - 52 * u, 104 * u, 8 * u)
    }
  }
  if (i === 8) {
    const peony = (x, y, r) => {
      for (const [n, q, z, f] of [
        [9, 1, 0.42, '#c93a68'],
        [8, 0.72, 0.38, '#e8648c'],
        [6, 0.44, 0.32, '#f79ab5'],
        [4, 0.2, 0.22, '#ffc9d8'],
      ])
        for (let k = 0; k < n; k++) {
          const t = (k * O) / n + q * 2
          c.fillStyle = f
          c.beginPath()
          c.ellipse(x + Math.cos(t) * r * q * 0.62, y + Math.sin(t) * r * q * 0.56, r * z, r * z * 0.8, t, 0, O)
          c.fill()
          c.strokeStyle = '#8c174633'
          c.lineWidth = 1.4 * u
          c.stroke()
        }
      dot(x, y, r * 0.13, '#ffd98a')
    }
    for (const [x, y, a] of [
      [0.16, 64, -0.5],
      [0.86, 70, 0.6],
      [0.32, 30, -1],
      [0.7, 28, 1],
    ]) {
      c.fillStyle = '#2f7d5b'
      c.beginPath()
      c.ellipse(w * x, h - y * u, 26 * u, 11 * u, a, 0, O)
      c.fill()
    }
    peony(w * 0.3, h - 52 * u, 36 * u)
    peony(w * 0.72, h - 48 * u, 32 * u)
    if (!blank) peony(w - 42 * u, 104 * u, 13 * u)
  }
  if (i === 9) {
    const peach = (x, y, r) => {
      for (const [a, k] of [
        [-0.75, 1],
        [0.7, 1.05],
      ]) {
        c.save()
        c.translate(x, y + r * 0.72)
        c.rotate(a)
        c.fillStyle = k > 1 ? '#3f9553' : '#2f7d4a'
        c.beginPath()
        c.moveTo(0, 0)
        c.quadraticCurveTo(r * 0.55, -r * 0.75, 0, -r * 1.55 * k)
        c.quadraticCurveTo(-r * 0.55, -r * 0.75, 0, 0)
        c.fill()
        c.restore()
      }
      const q = c.createRadialGradient(x - r * 0.25, y + r * 0.2, r * 0.1, x, y, r * 1.15)
      q.addColorStop(0, '#fff0d8')
      q.addColorStop(0.45, '#ffb7a3')
      q.addColorStop(1, '#ee4f63')
      c.fillStyle = q
      c.beginPath()
      c.moveTo(x + r * 0.08, y - r * 1.12)
      c.bezierCurveTo(x + r * 0.5, y - r * 0.8, x + r * 1.12, y - r * 0.45, x + r * 0.98, y + r * 0.25)
      c.bezierCurveTo(x + r * 0.86, y + r * 0.85, x + r * 0.3, y + r * 0.95, x, y + r * 0.9)
      c.bezierCurveTo(x - r * 0.3, y + r * 0.95, x - r * 0.86, y + r * 0.85, x - r * 0.98, y + r * 0.25)
      c.bezierCurveTo(x - r * 1.1, y - r * 0.4, x - r * 0.4, y - r * 0.8, x + r * 0.08, y - r * 1.12)
      c.fill()
      c.strokeStyle = '#d43c55aa'
      c.lineWidth = 2.2 * u
      c.lineCap = 'round'
      c.beginPath()
      c.moveTo(x + r * 0.08, y - r * 1.05)
      c.quadraticCurveTo(x + r * 0.42, y - r * 0.2, x + r * 0.1, y + r * 0.62)
      c.stroke()
    }
    peach(w * 0.24, h - 44 * u, 25 * u)
    peach(w * 0.76, h - 42 * u, 25 * u)
    peach(w * 0.5, h - 52 * u, 32 * u)
  }
  if (i === 10) {
    for (let k = 0; k < 26; k++)
      dot(
        (((k * 73) % 100) / 100) * w,
        (blank ? 0.62 : 0.18) * h + (((k * 41) % 100) / 100) * h * (blank ? 0.34 : 0.76),
        ((k % 3) + 1) * 0.9 * u,
        '#ffeebb',
      )
    dot(w * 0.5, h - 66 * u, 44 * u, '#ffe08a')
    dot(w * 0.5, h - 66 * u, 39 * u, '#ffcf4d')
    dot(w * 0.42, h - 82 * u, 7 * u, '#f7bd35')
    dot(w * 0.57, h - 76 * u, 5 * u, '#f7bd35')
    /* two rabbits looking up */ for (const [x, s] of [
      [0.33, 1],
      [0.67, -1],
    ]) {
      const X = w * x,
        Y = h - 34 * u
      c.fillStyle = '#fff'
      c.beginPath()
      c.ellipse(X, Y, 15 * u, 13 * u, 0, 0, O)
      c.fill()
      c.beginPath()
      c.ellipse(X + s * 7 * u, Y - 16 * u, 10 * u, 9.5 * u, 0, 0, O)
      c.fill()
      for (const a of [-3, 5]) {
        c.beginPath()
        c.ellipse(X + s * (5 + a) * u, Y - 31 * u, 3.4 * u, 11 * u, s * 0.16, 0, O)
        c.fill()
      }
      dot(X + s * 11 * u, Y - 17 * u, 1.8 * u, '#2a1712')
      dot(X - s * 14 * u, Y + 3 * u, 5 * u, '#fff')
    }
    c.strokeStyle = '#8fa4e0'
    c.lineWidth = 3 * u
    for (const [x, y] of [
      [0.14, 58],
      [0.86, 72],
    ]) {
      c.beginPath()
      c.moveTo(w * x - 20 * u, h - y * u)
      c.quadraticCurveTo(w * x, h - (y + 16) * u, w * x + 20 * u, h - y * u)
      c.stroke()
    }
  }
  if (i === 11) {
    const coin = (x, y, r) => {
        dot(x, y, r, '#d99a1c')
        dot(x, y, r * 0.86, '#ffd24a')
        c.fillStyle = '#b3300a'
        c.fillRect(x - r * 0.26, y - r * 0.26, r * 0.52, r * 0.52)
        c.strokeStyle = '#c98612'
        c.lineWidth = 2 * u
        c.strokeRect(x - r * 0.3, y - r * 0.3, r * 0.6, r * 0.6)
      },
      bar = (x, y, r) => {
        c.fillStyle = '#f2b52a'
        c.beginPath()
        c.moveTo(x - r, y - r * 0.36)
        c.quadraticCurveTo(x - r * 0.7, y + r * 0.62, x, y + r * 0.62)
        c.quadraticCurveTo(x + r * 0.7, y + r * 0.62, x + r, y - r * 0.36)
        c.quadraticCurveTo(x, y + r * 0.2, x - r, y - r * 0.36)
        c.fill()
        c.fillStyle = '#ffe07a'
        c.beginPath()
        c.ellipse(x, y - r * 0.1, r * 0.46, r * 0.36, 0, 0, O)
        c.fill()
        c.strokeStyle = '#d98f14'
        c.lineWidth = 2.4 * u
        c.stroke()
      }
    coin(w * 0.16, h - 66 * u, 14 * u)
    coin(w * 0.85, h - 74 * u, 15 * u)
    coin(w * 0.5, h - 96 * u, 12 * u)
    bar(w * 0.28, h - 40 * u, 33 * u)
    bar(w * 0.73, h - 38 * u, 34 * u)
    bar(w * 0.5, h - 58 * u, 36 * u)
    if (!blank) {
      coin(36 * u, 104 * u, 10 * u)
      coin(w - 38 * u, 112 * u, 12 * u)
    }
  }
  if (i === 12) {
    for (const [x, a, z] of [
      [0.13, 0.02, 9],
      [0.24, -0.03, 7],
      [0.8, 0.03, 8],
      [0.9, -0.02, 10],
    ]) {
      const top = blank ? h * 0.6 : h * 0.3
      c.strokeStyle = z > 8 ? '#3f9553' : '#6fb46a'
      c.lineWidth = z * u
      c.lineCap = 'butt'
      for (let y = h; y > top; y -= 34 * u) {
        c.beginPath()
        c.moveTo(w * x + (h - y) * a, y)
        c.lineTo(w * x + (h - y + 30 * u) * a, y - 31 * u)
        c.stroke()
      }
      c.fillStyle = '#2f8248'
      for (let y = h - 30 * u, k = 0; y > top; y -= 42 * u, k++)
        for (const s of k % 2 ? [1] : [-1]) {
          for (const b of [0.35, 0.8]) {
            c.save()
            c.translate(w * x + (h - y) * a, y)
            c.rotate(s > 0 ? b - 0.5 : Math.PI - b + 0.5)
            c.beginPath()
            c.moveTo(0, 0)
            c.quadraticCurveTo(16 * u, -7 * u, 34 * u, 0)
            c.quadraticCurveTo(16 * u, 6 * u, 0, 0)
            c.fill()
            c.restore()
          }
        }
    }
  }
  if (i === 13) {
    c.strokeStyle = '#5b1a20'
    c.lineCap = 'round'
    c.lineWidth = 7 * u
    c.beginPath()
    c.moveTo(0, h - 34 * u)
    c.quadraticCurveTo(w * 0.5, h - 22 * u, w, h - 46 * u)
    c.stroke()
    c.lineWidth = 4 * u
    c.beginPath()
    c.moveTo(w * 0.12, h - 32 * u)
    c.quadraticCurveTo(w * 0.1, h - 70 * u, w * 0.2, h - 88 * u)
    c.moveTo(w * 0.88, h - 42 * u)
    c.quadraticCurveTo(w * 0.93, h - 74 * u, w * 0.84, h - 96 * u)
    c.stroke()
    flower(w * 0.2, h - 86 * u, 13 * u, 0.2, '#ffe3ea', '#ffcf5a')
    flower(w * 0.84, h - 94 * u, 14 * u, 0.7, '#ffe3ea', '#ffcf5a')
    flower(w * 0.08, h - 54 * u, 10 * u, 0.4, '#ffe3ea', '#ffcf5a')
    flower(w * 0.93, h - 64 * u, 10 * u, 0.1, '#ffe3ea', '#ffcf5a')
    for (const [x, s] of [
      [0.35, 1],
      [0.65, -1],
    ]) {
      const X = w * x,
        Y = h - 52 * u
      c.save()
      c.translate(X, Y)
      c.scale(s, 1)
      c.fillStyle = '#1d2b4f'
      c.beginPath()
      c.moveTo(-10 * u, 2 * u)
      c.lineTo(-54 * u, 18 * u)
      c.lineTo(-50 * u, 8 * u)
      c.lineTo(-12 * u, -8 * u)
      c.fill()
      c.beginPath()
      c.ellipse(0, -2 * u, 22 * u, 16 * u, -0.3, 0, O)
      c.fill()
      dot(18 * u, -16 * u, 11 * u, '#1d2b4f')
      c.fillStyle = '#fff'
      c.beginPath()
      c.ellipse(5 * u, 5 * u, 14 * u, 9 * u, -0.3, 0, O)
      c.fill()
      c.fillStyle = '#4a7fd0'
      c.beginPath()
      c.ellipse(-8 * u, -6 * u, 14 * u, 6 * u, -0.1, 0, O)
      c.fill()
      c.fillStyle = '#f4b43c'
      c.beginPath()
      c.moveTo(27 * u, -19 * u)
      c.lineTo(40 * u, -14 * u)
      c.lineTo(27 * u, -11 * u)
      c.fill()
      dot(21 * u, -18 * u, 2.4 * u, '#fff')
      c.restore()
    }
  }
  if (i === 14) {
    dot(w * 0.24, h - 92 * u, 17 * u, '#ffd873')
    for (const [y, f, d] of [
      [34, '#0d5a68', 0],
      [22, '#0a4a5a', 1.6],
    ]) {
      c.fillStyle = f
      c.beginPath()
      c.moveTo(0, h)
      for (let x = 0; x <= w; x += 4 * u) c.lineTo(x, h - y * u - Math.sin(x / (19 * u) + d) * 6 * u)
      c.lineTo(w, h)
      c.fill()
    }
    const x = w * 0.55,
      y = h - 40 * u
    c.fillStyle = '#7a2f16'
    c.beginPath()
    c.moveTo(x - 50 * u, y - 10 * u)
    c.quadraticCurveTo(x, y + 4 * u, x + 54 * u, y - 16 * u)
    c.quadraticCurveTo(x + 38 * u, y + 16 * u, x, y + 16 * u)
    c.quadraticCurveTo(x - 36 * u, y + 16 * u, x - 50 * u, y - 10 * u)
    c.fill()
    c.strokeStyle = '#5a2110'
    c.lineWidth = 3.4 * u
    c.beginPath()
    c.moveTo(x - 2 * u, y)
    c.lineTo(x - 2 * u, y - (blank ? 66 : 82) * u)
    c.stroke()
    const T = blank ? 64 : 80
    c.fillStyle = '#e8402c'
    c.beginPath()
    c.moveTo(x + 1 * u, y - T * u)
    c.quadraticCurveTo(x + 44 * u, y - (T - 10) * u, x + 42 * u, y - 14 * u)
    c.lineTo(x + 1 * u, y - 10 * u)
    c.fill()
    c.fillStyle = '#ffcf5a'
    c.beginPath()
    c.moveTo(x - 6 * u, y - (T - 8) * u)
    c.quadraticCurveTo(x - 36 * u, y - (T - 26) * u, x - 38 * u, y - 14 * u)
    c.lineTo(x - 6 * u, y - 10 * u)
    c.fill()
    c.strokeStyle = '#8c1a0f'
    c.lineWidth = 2 * u
    for (const q of [0.3, 0.58, 0.82]) {
      c.beginPath()
      c.moveTo(x + 2 * u, y - T * u * (1 - q))
      c.lineTo(x + 38 * u, y - T * u * (1 - q) * 0.94)
      c.stroke()
    }
    c.strokeStyle = '#bff0e6'
    c.lineWidth = 2.6 * u
    c.lineCap = 'round'
    c.beginPath()
    for (let q = 0; q <= w; q += 4 * u) c.lineTo(q, h - 26 * u - Math.sin(q / (15 * u) + 0.6) * 4 * u)
    c.stroke()
  }
  if (i === 15) {
    const string = (x, y, n) => {
        c.strokeStyle = '#7a1208'
        c.lineWidth = 2.4 * u
        c.beginPath()
        c.moveTo(x, y - 12 * u)
        c.lineTo(x, y + n * 15 * u)
        c.stroke()
        for (let k = 0; k < n; k++)
          for (const s of [-1, 1]) {
            c.save()
            c.translate(x + s * 9 * u, y + k * 15 * u)
            c.rotate(s * -0.5)
            c.fillStyle = '#d8281a'
            c.fillRect(-5.5 * u, -9 * u, 11 * u, 19 * u)
            c.fillStyle = '#fff0b0'
            c.fillRect(-5.5 * u, -9 * u, 11 * u, 3.4 * u)
            c.fillRect(-5.5 * u, 7 * u, 11 * u, 3 * u)
            c.restore()
          }
        spark(x, y + n * 15 * u + 12 * u, 15 * u, '#d8281a')
      },
      y0 = blank ? h - 104 * u : h * 0.36,
      n = blank ? 4 : Math.floor((h * 0.64 - 64 * u) / (15 * u))
    string(w * 0.15, y0, n)
    string(w * 0.85, y0, n)
    spark(w * 0.5, h - 44 * u, 21 * u, '#d8281a')
    spark(w * 0.34, h - 34 * u, 10 * u, '#fff6d0')
    spark(w * 0.66, h - 36 * u, 11 * u, '#fff6d0')
  }
  c.strokeStyle = p.k
  c.lineWidth = 7 * u
  c.strokeRect(11 * u, 11 * u, w - 22 * u, h - 22 * u)
  c.lineWidth = 5 * u
  c.beginPath()
  c.moveTo(12 * u, 60 * u * (blank ? 0.7 : 1))
  c.quadraticCurveTo(w / 2, 132 * u * (blank ? 0.72 : 1), w - 12 * u, 60 * u * (blank ? 0.7 : 1))
  c.stroke()
  if (!blank) {
    c.fillStyle = p.ink
    c.font = `${(i === 0 || i === 1 || i === 7 ? 172 : 142) * u}px "Ma Shan Zheng","Kaiti SC","Noto Serif SC",serif`
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    if (i === 7) c.font = `${142 * u}px "Ma Shan Zheng","Kaiti SC",serif`
    c.fillText(p.c, w / 2, h * (i < 2 ? 0.62 : 0.5))
  }
  c.restore()
}
const thumbs = []
function packetPics() {
  PACKETS.forEach((_, i) => {
    const v = document.createElement('canvas')
    v.width = 124
    v.height = 180
    drawPacket(v.getContext('2d'), 124, 180, i)
    thumbs[i] = v.toDataURL()
  })
}
const oldDesign = (w) => {
  let h = 2166136261
  for (const c of w.text + w.name) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return (h >>> 0) % 8
}
const designOf = (w) => (w.design >= 0 && w.design < PACKETS.length ? w.design : oldDesign(w))
/* a festive money note, red on warm gold. It is nobody's real money. glass: only its outline, so the packet shows through while someone writes */
function drawBill(c, w, h, i, glass) {
  const ink = glass ? PACKETS[i].ink : '#a5201a',
    O = Math.PI * 2,
    u = Math.min(w / 340, h / 200),
    g = c.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, '#fff6dc')
  g.addColorStop(0.5, '#ffeab8')
  g.addColorStop(1, '#ffdc92')
  if (glass) c.globalAlpha = 0.1
  c.fillStyle = glass ? ink : g
  c.fillRect(0, 0, w, h)
  c.globalAlpha = 1
  const rose = (x, y, R, n, a, lw = 0.8) => {
    c.globalAlpha = a
    c.strokeStyle = ink
    c.lineWidth = lw * u
    for (let k = 0; k < 3; k++) {
      c.beginPath()
      for (let t = 0; t <= 360; t += 2) {
        const q = (t / 360) * O,
          r = R * (0.72 + 0.28 * Math.sin(q * n + (k * O) / 3))
        c.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r)
      }
      c.stroke()
    }
    c.globalAlpha = 1
  }
  if (!glass) for (let k = 1; k < 7; k++) rose(w / 2, h / 2, h * 0.09 * k, 8 + k, 0.13)
  /* woven border */
  c.strokeStyle = ink
  c.lineWidth = 2.2 * u
  c.strokeRect(7 * u, 7 * u, w - 14 * u, h - 14 * u)
  c.lineWidth = 1 * u
  c.strokeRect(19 * u, 19 * u, w - 38 * u, h - 38 * u)
  c.lineWidth = 1.1 * u
  const wave = (x, y, len, up) => {
    const n = Math.round(len / (15 * u)),
      s = len / n
    for (const p of [0, Math.PI]) {
      c.beginPath()
      for (let q = 0; q <= len; q += 1.5 * u) {
        const d = Math.sin(((q / s) * O) / 1 + p) * 4.2 * u
        c.lineTo(up ? x + d : x + q, up ? y + q : y + d)
      }
      c.stroke()
    }
  }
  wave(13 * u, 13 * u, w - 26 * u)
  wave(13 * u, h - 13 * u, w - 26 * u)
  wave(13 * u, 13 * u, h - 26 * u, true)
  wave(w - 13 * u, 13 * u, h - 26 * u, true)
  /* corners: 88 for luck, the sign on the packet, and the goat */
  const R = 17 * u,
    spot = (x, y, t, f) => {
      c.fillStyle = glass ? PACKETS[i].a : '#ffefc4'
      c.beginPath()
      c.arc(x, y, R + 3 * u, 0, O)
      c.fill()
      c.fillStyle = glass ? PACKETS[i].b : ink
      c.beginPath()
      c.arc(x, y, R, 0, O)
      c.fill()
      c.strokeStyle = glass ? ink : '#ffe2a0'
      c.lineWidth = 1.1 * u
      c.beginPath()
      c.arc(x, y, R - 3 * u, 0, O)
      c.stroke()
      c.fillStyle = glass ? ink : '#ffe9b4'
      c.font = f
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(t, x, y + 1 * u)
    },
    han = `${20 * u}px "Ma Shan Zheng","Kaiti SC",serif`,
    num = `700 ${16 * u}px Alegreya,serif`,
    m = 25 * u
  spot(m, m, '88', num)
  spot(w - m, h - m, '88', num)
  spot(w - m, m, PACKETS[i].c, han)
  spot(m, h - m, '羊', han)
  if (!glass) {
    c.fillStyle = ink
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = lang === 'zh' ? `${19 * u}px "Ma Shan Zheng","Kaiti SC",serif` : `700 ${14.5 * u}px Alegreya,serif`
    c.fillText(L('Happy Year of the Goat 2027', '恭喜发财 羊年大吉'), w / 2, 34 * u)
  }
}
