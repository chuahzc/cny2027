/* ---------- the picture version: for phones and browsers that can't run the 3D, and while the 3D is still loading. Same buttons, same wishes, no settings to change ---------- */
/* where wishes hang and animals sit in the two pictures, as a share of the width and height */
const PICS = {
  wide: {
    src: 'tree.jpg',
    w: 1600,
    h: 1000,
    spots: [
      [0.518, 0.369],
      [0.666, 0.405],
      [0.598, 0.229],
      [0.733, 0.232],
      [0.567, 0.039],
      [0.811, 0.094],
      [0.739, -0.026],
      [0.548, 0.505],
      [0.825, 0.222],
      [0.361, 0.327],
      [0.73, 0.462],
      [0.881, 0.179],
      [0.997, 0.182],
      [0.481, 0.194],
      [0.781, 0.438],
      [0.421, 0.144],
      [0.643, 0.086],
      [0.898, 0.323],
      [0.662, 0.267],
      [0.464, 0.424],
      [0.39, 0.335],
      [0.6, 0.29],
      [0.79, 0.2],
      [0.86, 0.29],
      [0.925, 0.42],
      [0.695, 0.25],
      [0.945, 0.27],
    ],
    zoo: [
      [0.629, 0.767],
      [0.327, 0.763],
      [0.516, 0.244],
      [0.341, 0.204],
      [0.291, 0.504],
      [0.846, 0.444],
      [0.728, 0.9],
      [0.515, 0.756],
      [0.611, 0.217],
      [0.682, 0.163],
      [0.578, 0.833],
      [0.464, 0.826],
    ],
  },
  tall: {
    src: 'tree-tall.jpg',
    w: 900,
    h: 1800,
    spots: [
      [0.135, 0.437],
      [0.496, 0.467],
      [0.11, 0.291],
      [0.669, 0.33],
      [0.848, 0.22],
      [0.197, 0.551],
      [0.906, 0.326],
      [0.526, 0.271],
      [0.682, 0.232],
      [0.709, 0.445],
      [0.353, 0.359],
      [0.602, 0.444],
      [0.797, 0.328],
      [0.493, 0.38],
      [0.244, 0.366],
    ],
    zoo: [
      [0.337, 0.705],
      [0.48, 0.651],
      [0.252, 0.357],
      [0.154, 0.308],
      [0.237, 0.574],
      [0.897, 0.536],
      [0.441, 0.787],
      [0.208, 0.724],
      [0.407, 0.302],
      [0.615, 0.223],
      [0.218, 0.758],
      [0.136, 0.702],
    ],
  },
}
const pic = $('pic')
let shot = null,
  picOn = false
function layPic() {
  const W = innerWidth,
    H = innerHeight,
    next = W / H < 0.8 ? PICS.tall : PICS.wide
  if (next !== shot) {
    shot = next
    const i = new Image(),
      is = next
    i.onload = () => {
      if (shot === is) {
        pic.style.backgroundImage = `url(${is.src})`
        pic.classList.add('on')
        picOn = true
      }
    }
    i.src = is.src
  }
  const k = Math.max(W / shot.w, H / shot.h)
  pic.style.width = shot.w * k + 'px'
  pic.style.height = shot.h * k + 'px'
  pic.style.left = (W - shot.w * k) / 2 + 'px'
  pic.style.top = (H - shot.h * k) / 2 + 'px'
}
layPic()
addEventListener('resize', layPic)
function flatWorld(why) {
  const box = $('hangs'),
    cv = $('spark'),
    c = cv.getContext('2d'),
    TAU = Math.PI * 2,
    rnd = (a, b) => a + Math.random() * (b - a)
  let list = [],
    over = false,
    zoomAt = 0,
    seeing = -1,
    dots = [],
    soon = [],
    W,
    H,
    last = 0,
    next = 2,
    k = 1
  const at = (x, y) => [pic.offsetLeft + x * pic.offsetWidth, pic.offsetTop + y * pic.offsetHeight]
  const size = () => {
    W = innerWidth
    H = innerHeight
    k = Math.min(1.5, devicePixelRatio || 1)
    cv.width = W * k
    cv.height = H * k
    hang()
  }
  function hang() {
    const taken = [
        ...document.querySelectorAll(
          '.scroll4,.head h1,#count,#hunt,#go3d,.acts .btn,.by,#music,#sound,#lang,#greetb,#hintb',
        ),
      ].map((e) => e.getBoundingClientRect()),
      w = W < 700 ? 36 : 46,
      h = w * 1.45
    const free = shot.spots
      .map(([x, y]) => at(x, y))
      .filter(
        ([x, y]) =>
          x > w &&
          x < W - w &&
          y > 20 &&
          y + h < H - 20 &&
          !taken.some((r) => x + w / 2 > r.left && x - w / 2 < r.right && y + h > r.top && y < r.bottom),
      )
      .reduce(
        (a, p) => (a.some((q) => Math.abs(q[0] - p[0]) < w * 1.15 && Math.abs(q[1] - p[1]) < h * 1.1) ? a : [...a, p]),
        [],
      )
    box.replaceChildren(
      ...list.slice(0, free.length).map((q, i) => {
        const b = el('button', 'hang'),
          [x, y] = free[i]
        b.style.cssText = `left:${x - pic.offsetLeft}px;top:${y - pic.offsetTop}px;width:${w}px;height:${h}px;background-image:url(${thumbs[designOf(q)]});animation-delay:${-i * 0.7}s`
        b.dataset.id = q.id
        b.setAttribute('aria-label', q.text + (q.name ? ', ' + q.name : ''))
        return b
      }),
    )
  }
  const burst = (x, y, v = 0.4) => {
    const hue = [42, 8, 335, 160, 200, 28][(Math.random() * 6) | 0],
      n = W < 700 ? 46 : 70,
      big = rnd(0.8, 1.25) * Math.min(W, 900) * 0.0022
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU,
        p = rnd(0.55, 1) * big * 60
      dots.push({ x, y, vx: Math.cos(a) * p, vy: Math.sin(a) * p, t: 0, d: rnd(1, 1.7), hue: hue + rnd(-12, 12) })
    }
    sfx.pop(v, hue === 42)
  }
  const petals = still
    ? []
    : Array.from({ length: W < 700 ? 16 : 26 }, () => ({
        x: Math.random(),
        y: Math.random(),
        v: rnd(0.03, 0.07),
        a: rnd(0, 6),
        r: rnd(2.5, 4.5),
      }))
  function loop(now) {
    if (over) return
    requestAnimationFrame(loop)
    if (document.hidden || now - last < 30) return
    const dt = Math.min(0.06, (now - last) / 1000)
    last = now
    c.setTransform(k, 0, 0, k, 0, 0)
    c.clearRect(0, 0, W, H)
    const t = now / 1000
    c.fillStyle = '#ffc3d2'
    for (const p of petals) {
      p.y += p.v * dt
      p.x -= p.v * 0.6 * dt
      if (p.y > 1.02 || p.x < -0.02) {
        p.y = -0.02
        p.x = rnd(0.2, 1.2)
      }
      p.a += dt * 2
      c.globalAlpha = 0.8
      c.beginPath()
      c.ellipse(p.x * W + Math.sin(t + p.r) * 14, p.y * H, p.r, p.r * (0.4 + 0.3 * Math.sin(p.a)), p.a, 0, TAU)
      c.fill()
    }
    if (!still && (next -= dt) < 0 && !document.querySelector('dialog[open]')) {
      next = rnd(7, 12)
      burst(rnd(0.08, 0.6) * W, rnd(0.1, 0.34) * H, 0.3)
    }
    soon = soon.filter((s) => (s.t -= dt) > 0 || (burst(s.x, s.y, 0.5), false))
    c.lineCap = 'round'
    dots = dots.filter((d) => {
      d.t += dt
      const u = d.t / d.d
      if (u >= 1) return false
      const f = Math.exp(-dt * 1.9)
      d.vx *= f
      d.vy = d.vy * f + 34 * dt
      d.x += d.vx * dt
      d.y += d.vy * dt
      c.globalAlpha = (1 - u) ** 1.2
      c.strokeStyle = `hsl(${d.hue} 100% ${78 - u * 20}%)`
      c.lineWidth = 2.4
      c.beginPath()
      c.moveTo(d.x, d.y)
      c.lineTo(d.x - d.vx * 0.06, d.y - d.vy * 0.06)
      c.stroke()
      return true
    })
    c.globalAlpha = 1
  }
  const tap = (e) => {
    const read = document.body.classList.contains('reading')
    /* zoomed in: tap the animal and it hops, tap anywhere else to go back out */ if (
      !read &&
      seeing >= 0 &&
      Math.hypot(e.clientX - W / 2, e.clientY - H * 0.42) < Math.min(W, H) * 0.23
    ) {
      sfx.squeak(seeing)
      if (!still)
        pic.animate(
          [0, -16, 0, -6, 0].map((y) => ({ translate: `0 ${y}px` })),
          { duration: 420, easing: 'ease-out' },
        )
      return
    }
    if (read || document.body.classList.contains('finding')) {
      if (performance.now() - zoomAt > 600) read ? me.blur() : me.leave()
      return
    }
    const b = e.target.closest('.hang')
    if (b) {
      const w = list.find((q) => String(q.id) === b.dataset.id)
      return w && openWish(w.id)
    }
    let best = -1,
      far = W < 700 ? 34 : 44
    shot.zoo.forEach(([x, y], i) => {
      const p = at(x, y),
        d = Math.hypot(p[0] - e.clientX, p[1] - e.clientY)
      if (d < far) {
        far = d
        best = i
      }
    })
    if (best >= 0) return findAnimal(best)
    burst(e.clientX, Math.min(e.clientY, H * 0.6))
  }
  const onsize = () => {
    layPic()
    size()
  }
  const me = {
    flat: true,
    why,
    speed: () => word('Picture version: ', '图片版：') + me.why,
    sync(l) {
      list = l
      hang()
    },
    pick() {},
    drop() {},
    look(id, w) {
      me.leave()
      zoomAt = performance.now()
      openNote(w)
      document.body.classList.add('reading')
    },
    blur() {
      note.hide()
      document.body.classList.remove('reading')
    },
    visit(i) {
      me.blur()
      seeing = i
      zoomAt = performance.now()
      const [x, y] = shot.zoo[i],
        p = at(x, y)
      pic.style.transformOrigin = `${x * 100}% ${y * 100}%`
      pic.style.transform = `translate(${W / 2 - p[0]}px,${H * 0.42 - p[1]}px) scale(2.6)`
      document.body.classList.add('finding')
    },
    leave() {
      seeing = -1
      pic.style.transform = ''
      document.body.classList.remove('finding')
    },
    party(n) {
      for (let i = 0; i < n; i++) soon.push({ t: 0.05 + i * 0.45, x: rnd(0.1, 0.8) * W, y: rnd(0.1, 0.42) * H })
    },
    async hold(w, save) {
      const r = await save()
      if (r !== true) return
      me.sync(wall.list)
      const b = [...box.children].find((e) => e.dataset.id === String(w.id))
      sfx.whoosh()
      if (b && !still) {
        const q = b.getBoundingClientRect()
        b.animate(
          [
            { transform: `translate(${W / 2 - q.left - q.width / 2}px,${H - q.top}px) rotate(-200deg) scale(2)` },
            { transform: `translate(0,-24px) rotate(12deg) scale(1.1)`, offset: 0.8 },
            { transform: 'none' },
          ],
          { duration: 1100, easing: 'cubic-bezier(.2,.7,.3,1)' },
        )
      }
      setTimeout(
        () => {
          sfx.chime()
          me.party(5)
          say(
            w.wait
              ? L('It caught! Everyone sees it once it\u2019s checked.', '挂住了！审核后大家就看得到。')
              : L('It caught! Tap your red packet to see inside.', '挂住了！点一下你的红包，打开看看。'),
            4200,
          )
        },
        still ? 0 : 900,
      )
    },
    end() {
      over = true
      me.blur()
      me.leave()
      box.replaceChildren()
      document.body.classList.remove('flat')
      pic.removeEventListener('click', tap)
      removeEventListener('resize', onsize)
    },
  }
  document.body.classList.remove('throwing', 'holding', 'reading', 'finding', 'epic')
  note.hide()
  document.body.classList.add('flat')
  pic.hidden = false
  pic.addEventListener('click', tap)
  addEventListener('resize', onsize)
  size()
  requestAnimationFrame(loop)
  return me
}
