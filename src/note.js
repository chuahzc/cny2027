/* ---------- opening a red packet: the flap lifts, a note slides out, and the wish is written on it ---------- */
function packetBox(root) {
  const e = el('div', 'env'),
    bk = el('i', 'bk'),
    up = el('i', 'up'),
    bill = el('div', 'bill'),
    bc = el('canvas'),
    tx = el('div', 'tx'),
    msg = el('p'),
    by = el('b'),
    pocket = el('canvas', 'pk'),
    flap = el('canvas', 'fl'),
    front = el('div', 'fr'),
    f1 = el('p'),
    f2 = el('p')
  bc.ariaHidden = pocket.ariaHidden = flap.ariaHidden = 'true'
  tx.append(msg, by)
  bill.append(bc, tx)
  front.append(f1, f2)
  e.append(bk, up, bill, pocket, flap, front)
  root.append(e)
  let runs = [],
    wait = 0,
    G = null,
    now = null
  const size = () => {
    const W = root.clientWidth,
      H = root.clientHeight,
      side = H < 420 && W > H * 1.5
    let BW, BH, E, EH
    if (side) {
      BH = Math.min(H - 14, 226, W * 0.62 * 0.6)
      BW = BH / 0.6
      EH = (H - 14) / 1.3
      E = EH / 1.427
    } else {
      BW = Math.min(400, W - 24)
      BH = BW * 0.6
      E = Math.min(260, W * 0.62, (H - 0.62 * BH - 8) / 1.427)
      EH = E * 1.427
    }
    const s = (E * 0.76) / BH,
      T = side ? E + BW - 26 : EH + 0.62 * BH
    return {
      BW,
      BH,
      E,
      EH,
      s,
      ex: side ? -T / 2 + E / 2 : 0,
      ey: side ? EH * 0.13 : T / 2 - EH / 2,
      bx: side ? T / 2 - BW / 2 : 0,
      by: side ? 0 : -T / 2 + BH / 2,
    }
  }
  const paint = () => {
    if (!now) return
    const { design: i, text, name, to, from } = now,
      { BW, BH, E, EH } = G,
      k = Math.min(2.5, Math.max(2, devicePixelRatio || 1)),
      p = PACKETS[i],
      P = (e, x, y) => {
        e.style.width = x + 'px'
        e.style.height = y + 'px'
      }
    P(e, E, EH)
    for (const v of [pocket, flap]) {
      v.width = E * k
      v.height = EH * k
      drawPacket(v.getContext('2d'), v.width, v.height, i, !!to, to ? 16 : 0)
    }
    const m = to ? [0.7, 0.72] : [1, 1],
      edge = []
    for (let q = 0; q <= 16; q++) {
      const t = q / 16,
        y = ((1 - t) ** 2 + t * t) * 60 * m[0] + 2 * t * (1 - t) * 132 * m[1]
      edge.push([t * 100, (y + 2) / 3.54])
    }
    const pt = (l) => l.map((a) => a[0].toFixed(2) + '% ' + a[1].toFixed(2) + '%').join()
    flap.style.clipPath = `polygon(0 0,100% 0,${pt([...edge].reverse())})`
    pocket.style.clipPath = `polygon(${pt(edge)},100% 100%,0 100%)`
    up.style.clipPath = `polygon(0 100%,100% 100%,${pt(edge.map((a) => [a[0], 100 - a[1]]).reverse())})`
    bk.style.background = `linear-gradient(#0006,#0000 40%),${p.b}`
    up.style.background = `linear-gradient(#0000 60%,#0004),${p.b}`
    P(bill, BW, BH)
    bc.width = BW * k
    bc.height = BH * k
    drawBill(bc.getContext('2d'), bc.width, bc.height, i)
    bill.style.marginLeft = -BW / 2 + 'px'
    bill.style.marginTop = -BH / 2 + 'px'
    msg.textContent = text
    by.textContent = name || ''
    const u = BW / 340
    tx.style.padding = `${44 * u}px ${30 * u}px ${25 * u}px`
    by.style.fontSize = Math.max(14, 16 * u) + 'px'
    const room = BH - 69 * u
    for (const z of [27, 25, 23, 21, 19.5, 18, 16.5, 15, 13.5]) {
      msg.style.fontSize = z * Math.min(u, 1.15) + 'px'
      if (msg.offsetHeight + (name ? by.offsetHeight + 4 : 0) <= room) break
    }
    front.hidden = !to
    front.style.color = p.t
    f1.textContent = to ? L('For ' + to, to) : ''
    f2.textContent = to && from ? L('From ' + from, from + ' 敬贺') : ''
  }
  const stop = () => {
    clearTimeout(wait)
    runs.forEach((a) => a.cancel())
    runs = []
  }
  const A = (x, k, o) => {
    const a = x.animate(k, { fill: 'both', ...o, ...(still ? { duration: 1, delay: 0 } : {}) })
    runs.push(a)
    return a
  }
  const tuck = () => `translate(0,${G.EH / 2 - (G.BW * G.s) / 2 - 7}px) rotate(-90deg) scale(${G.s})`
  const me = {
    /* closed, ready to open */
    show(o) {
      stop()
      now = o
      G = size()
      paint()
      root.classList.add('on')
      bill.style.transform = tuck()
      bill.style.zIndex = 2
      const d = o.delay || 0
      A(
        e,
        [
          { opacity: 0, transform: 'translateY(16px) scale(.72)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 320, delay: d, easing: 'cubic-bezier(.2,1.3,.4,1)' },
      )
      if (o.open) wait = setTimeout(me.open, still ? 0 : d + 420)
    },
    open() {
      if (!now) return
      const { EH, BW, s, ex, ey, bx, by: y } = G,
        out = -0.3 * EH - (BW * s) / 2
      sfx.whoosh()
      A(front, [{ opacity: 1 }, { opacity: 0 }], { duration: 160 })
      A(flap, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 150, easing: 'ease-in' })
      A(up, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 170, delay: 150, easing: 'ease-out' })
      A(
        e,
        [
          { transform: 'none', opacity: 1 },
          { transform: `translate(${ex}px,${ey}px)`, opacity: 1 },
        ],
        { duration: 560, delay: 260, easing: 'ease-in-out' },
      )
      A(
        bill,
        [
          { transform: tuck(), zIndex: 2 },
          {
            transform: `translate(0,${out}px) rotate(-90deg) scale(${s})`,
            zIndex: 2,
            offset: 0.48,
            easing: 'cubic-bezier(.3,.1,.3,1)',
          },
          {
            transform: `translate(0,${out}px) rotate(-90deg) scale(${s})`,
            zIndex: 6,
            offset: 0.481,
            easing: 'cubic-bezier(.2,.8,.3,1)',
          },
          { transform: `translate(${bx - ex}px,${y - ey}px)`, zIndex: 6 },
        ],
        { duration: 980, delay: 260, easing: 'cubic-bezier(.4,0,.6,1)' },
      )
      wait = setTimeout(() => sfx.chime(), still ? 0 : 700)
    },
    hide() {
      now = null
      clearTimeout(wait)
      root.classList.remove('on')
    },
    /* the screen turned, or the letters arrived late */
    again() {
      if (!now) return
      const was = now,
        opened = runs.length > 2
      me.show({ ...was, delay: 0, open: false })
      if (opened) me.open()
      for (const a of runs) a.finish()
      clearTimeout(wait)
    },
  }
  let W0 = 0,
    H0 = 0
  new ResizeObserver(() => {
    const W = root.clientWidth,
      H = root.clientHeight
    if (W === W0 && H === H0) return
    const first = !W0
    W0 = W
    H0 = H
    if (!first && W) me.again()
  }).observe(root)
  return me
}
const note = packetBox($('bigw')),
  openNote = (w, delay = 0) => {
    noteAt = performance.now() + delay
    note.show({ design: designOf(w), text: w.text, name: w.name, delay, open: true })
  }
/* tapping the red packet or its note puts it back, once it has had a moment to open */
let noteAt = 0
$('bigw').addEventListener('click', () => {
  if (performance.now() - noteAt > 900) world?.blur()
})
