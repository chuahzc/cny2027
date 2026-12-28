/* ---------- eight red packet designs, drawn once and used on the tree, in the picker and in the list ---------- */
const PACKETS = [
  { n: 'Fortune', z: '福气', c: '福', a: '#e03d29', b: '#a9190f', k: '#f1c062', ink: '#ffd98a', t: '#fff0cf' },
  { n: 'Gold', z: '旺财', c: '旺', a: '#f9d576', b: '#dc9c33', k: '#b3261a', ink: '#b3261a', t: '#6d140b' },
  { n: 'Blossom', z: '春花', c: '春', a: '#ffd3dc', b: '#f08fa9', k: '#b3264d', ink: '#a81e45', t: '#6e1030' },
  { n: 'Goat', z: '瑞羊', c: '羊', a: '#c9291c', b: '#8c130b', k: '#f1c062', ink: '#ffd98a', t: '#fff0cf' },
  { n: 'Mandarin', z: '大吉', c: '吉', a: '#1f8a72', b: '#0d5548', k: '#f4c763', ink: '#ffe09a', t: '#f3fbe8' },
  { n: 'Koi', z: '年年有余', c: '余', a: '#1c7396', b: '#0c3f60', k: '#f4c763', ink: '#ffe09a', t: '#eaf7fb' },
  { n: 'Fireworks', z: '欢乐', c: '乐', a: '#4a2468', b: '#23103f', k: '#f4c763', ink: '#ffe09a', t: '#fbeeff' },
  { n: 'Cloud', z: '平安', c: '安', a: '#fff6e2', b: '#f0d9ac', k: '#c92a1c', ink: '#c92a1c', t: '#6d140b' },
]
/* blank: leave the middle clear for writing */
function drawPacket(c, w, h, i, blank, lift = 0) {
  const p = PACKETS[i],
    u = w / 248,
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
const designOf = (w) => (w.design >= 0 && w.design < 8 ? w.design : oldDesign(w))
