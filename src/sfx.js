const sfx = (() => {
  let ac,
    out,
    tuneOut,
    skyOut,
    timer,
    on = false,
    beat = 0,
    when = 0
  const bank = {}
  /* how loud each part is, from 0 to 1 */
  const LOUD = { music: 0.5, fireworks: 0.75, rest: 1 }
  const tune = [
    76, 79, 81, 79, 76, 74, 72, 0, 74, 76, 79, 76, 74, 0, 0, 0, 81, 84, 81, 79, 76, 79, 81, 0, 79, 76, 74, 76, 72, 0, 0,
    0, 67, 72, 74, 76, 79, 0, 76, 74, 72, 74, 76, 79, 81, 0, 0, 0, 84, 81, 79, 81, 76, 0, 79, 76, 74, 72, 74, 76, 72, 0,
    0, 0,
  ]
  const bass = [48, 55, 45, 52, 53, 48, 55, 43]
  function boot() {
    if (ac) return true
    const C = self.AudioContext || self.webkitAudioContext
    if (!C) return false
    ac = new C()
    const len = ac.sampleRate * 1.8,
      ir = ac.createBuffer(2, len, ac.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2)
    }
    /* each part has its own echo and limiter, with its volume after them, so half volume really is half */
    const part = (v) => {
      const g = ac.createGain(),
        rv = ac.createConvolver(),
        wet = ac.createGain(),
        cap = ac.createDynamicsCompressor(),
        vol = ac.createGain()
      g.gain.value = 0.55
      rv.buffer = ir
      wet.gain.value = 0.22
      cap.threshold.value = -14
      cap.ratio.value = 8
      vol.gain.value = v
      g.connect(cap)
      g.connect(rv)
      rv.connect(wet)
      wet.connect(cap)
      cap.connect(vol)
      vol.connect(ac.destination)
      g.vol = vol.gain
      g.dry = cap
      return g
    }
    out = part(LOUD.rest)
    tuneOut = part(LOUD.music)
    skyOut = part(LOUD.fireworks)
    load()
    return true
  }
  function string(m) {
    if (bank[m]) return bank[m]
    const sr = ac.sampleRate,
      f = 440 * 2 ** ((m - 69) / 12),
      N = Math.round(sr / f),
      n = Math.floor(sr * 2.2),
      b = ac.createBuffer(1, n, sr),
      d = b.getChannelData(0)
    let s = 0
    for (let i = 0; i < N; i++) {
      s += (Math.random() * 2 - 1 - s) * 0.55
      d[i] = s
    }
    const k = m < 60 ? 0.4985 : 0.4972
    for (let i = N; i < n; i++) d[i] = (d[i - N] + d[i - N + 1 < i ? i - N + 1 : i - N]) * k
    for (let i = 0; i < n; i++) d[i] *= Math.min(1, (n - i) / 4000)
    return (bank[m] = b)
  }
  function pluck(m, t, v, to = out) {
    const s = ac.createBufferSource(),
      g = ac.createGain()
    s.buffer = string(m)
    g.gain.value = v
    s.connect(g)
    g.connect(to)
    s.start(t)
  }
  /* one stretch of noise, made once and reused */
  let hiss
  function noise(t, dur, fq, v, type = 'lowpass', q = 0.7, to) {
    if (!hiss) {
      hiss = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate)
      const d = hiss.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    }
    const s = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      g = ac.createGain()
    s.buffer = hiss
    s.loop = true
    b.type = type
    b.Q.value = q
    b.frequency.setValueAtTime(fq, t)
    if (to) b.frequency.exponentialRampToValueAtTime(to, t + dur)
    g.gain.setValueAtTime(v, t)
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    s.connect(b)
    b.connect(g)
    g.connect(out)
    s.start(t, Math.random() * 1.5)
    s.stop(t + dur + 0.02)
  }
  function tone(t, a, b, dur, v, type = 'sine') {
    const o = ac.createOscillator(),
      g = ac.createGain()
    o.type = type
    o.frequency.setValueAtTime(a, t)
    o.frequency.exponentialRampToValueAtTime(b, t + dur)
    g.gain.setValueAtTime(0.0008, t)
    g.gain.linearRampToValueAtTime(v, t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    o.connect(g)
    g.connect(out)
    o.start(t)
    o.stop(t + dur + 0.02)
  }
  /* A firework is a burst of air, not a note: a sharp crack, a wide roar that darkens as it fades, the same roar coming back off the hills, then sparks. No pitch anywhere, or it turns into a drum. Each one is drawn once into a buffer, so a burst costs one player */
  function shell(sr, sparks, len = 3) {
    const n = Math.floor(sr * len),
      L = new Float32Array(n),
      R = new Float32Array(n),
      rnd = () => Math.random() * 2 - 1,
      pole = (f) => 1 - Math.exp((-6.2832 * f) / sr)
    for (const d of [L, R]) {
      for (const [at, amp, top, end, fade] of [
        [0, 1, 5200, 420, 0.34],
        [0.05 + Math.random() * 0.03, 0.5, 2600, 300, 0.5],
        [0.24 + Math.random() * 0.06, 0.3, 1300, 240, 0.6],
        [0.5 + Math.random() * 0.1, 0.18, 900, 200, 0.8],
      ]) {
        let a = 0,
          b = 0,
          h = 0,
          rough = 1,
          goal = 1,
          q = 1
        const dq = Math.exp(-1 / fade / sr)
        const s0 = Math.floor(at * sr),
          hp = pole(110)
        for (let i = s0, k = 0; i < n; i++, k++) {
          const t = k / sr,
            e = q * Math.min(1, t / 0.0025)
          q *= dq
          if (q < 0.0006) break
          if (k % 64 === 0) {
            const p = pole(end + (top - end) * Math.exp(-t / 0.13))
            shell.p = p
          }
          if (k % 420 === 0) goal = 0.45 + Math.random() * 1.1
          rough += (goal - rough) * 0.006
          a += (rnd() - a) * shell.p
          b += (a - b) * shell.p
          h += (b - h) * hp
          d[i] += (b - h) * e * amp * rough * (1.6 + 2.6 * (1 - shell.p))
        }
      }
      for (let i = 0, m = Math.floor(sr * 0.03), x = 0; i < m; i++) {
        const w = rnd()
        d[i] += (w - x) * 0.42 * Math.exp(-i / sr / 0.007)
        x = w
      }
    }
    for (let c = 0; c < sparks; c++) {
      const at = 0.28 + Math.pow(Math.random(), 1.35) * 1.9,
        p = Math.random(),
        v = (0.1 + Math.random() * Math.random() * 0.85) * (1 - (at - 0.28) / 2.5),
        f = 0.0012 + Math.random() * 0.0035,
        m = Math.floor(sr * f * 6),
        s0 = Math.floor(at * sr)
      let x = 0
      for (let i = 0; i < m && s0 + i < n; i++) {
        const w = rnd(),
          y = (w - x * 0.75) * v * Math.exp(-i / sr / f)
        x = w
        L[s0 + i] += y * (1 - p * 0.75)
        R[s0 + i] += y * (0.25 + p * 0.75)
      }
    }
    let top = 0
    for (const d of [L, R]) for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(d[i]))
    for (const d of [L, R]) for (let i = 0; i < n; i++) d[i] = (d[i] / top) * Math.min(1, (n - i) / 4000)
    return [L, R]
  }
  const RATE = 32000,
    raw = [],
    shells = []
  const draw = (k) => raw[k] || (raw[k] = shell(RATE, [22, 60, 14, 210][k]))
  /* Real fireworks and firecrackers, all in one small file. If it can't load, the drawn ones above are used instead */
  const CUT = {
    f0: [0.12, 2],
    f1: [2.24, 2.2],
    f2: [4.56, 2.5],
    f3: [7.18, 2.6],
    f4: [9.9, 1.8],
    string: [11.82, 3.6],
    c0: [15.54, 0.42],
    c1: [16.08, 0.42],
    c2: [16.62, 0.42],
    c3: [17.16, 0.42],
  }
  let real = null,
    shift = 0,
    file = null
  const getFile = () =>
    file ||
    (file = fetch('bang.mp3?1')
      .then((r) => {
        if (!r.ok) throw 0
        return r.arrayBuffer()
      })
      .catch(() => {
        ;[0, 1, 2, 3].forEach((k) => setTimeout(draw, k * 450, k))
        return null
      }))
  setTimeout(getFile, 2500)
  const load = () =>
    getFile()
      .then(
        (b) =>
          b &&
          ac.decodeAudioData(
            b.slice(0),
            (d) => {
              /* some browsers add a little silence in front */ const x = d.getChannelData(0)
              let i = 0
              while (i < x.length && Math.abs(x[i]) < 0.12) i++
              shift = Math.max(0, Math.min(0.12, i / d.sampleRate - CUT.f0[0]))
              real = d
            },
            () => {},
          ),
      )
      .catch(() => {})
  function cut(k, t, v, to, speed = 1) {
    const s = ac.createBufferSource(),
      g = ac.createGain(),
      [at, len] = CUT[k]
    s.buffer = real
    s.playbackRate.value = speed
    g.gain.value = v
    s.connect(g)
    g.connect(to.dry)
    s.start(t, at + shift - 0.004, len)
    return [s, g]
  }
  /* the string keeps crackling for as long as crackers keep going off, then dies away at once */
  let str = null
  function crackle(t, v) {
    if (!str || t > str.end) {
      const [at, len] = CUT.string,
        s = ac.createBufferSource(),
        g = ac.createGain()
      s.buffer = real
      s.loop = true
      s.loopStart = at + shift
      s.loopEnd = at + shift + len - 0.05
      s.connect(g)
      g.connect(skyOut.dry)
      s.start(t, at + shift)
      str = { s, g }
    }
    str.end = t + 0.5
    const p = str.g.gain
    p.cancelScheduledValues(t)
    p.setValueAtTime(0.62, t)
    p.setTargetAtTime(0, t + 0.16, 0.035)
    str.s.stop(t + 0.6)
    if (Math.random() < 0.3) cut('c' + ((Math.random() * 4) | 0), t, v * 0.55, skyOut, 0.9 + Math.random() * 0.4)
  }
  function pick(k) {
    if (!shells[k]) {
      const [l, r] = draw(k),
        b = ac.createBuffer(2, l.length, RATE)
      b.getChannelData(0).set(l)
      b.getChannelData(1).set(r)
      shells[k] = b
    }
    return shells[k]
  }
  function burstAt(t, v, gold, to = out) {
    if (real) {
      cut(
        gold ? 'f3' : ['f0', 'f1', 'f2', 'f4'][(Math.random() * 4) | 0],
        t,
        v * (to === out ? 0.5 : 0.9),
        to,
        0.88 + Math.random() * 0.26,
      )
      return
    }
    const s = ac.createBufferSource(),
      g = ac.createGain()
    s.buffer = pick(gold ? 3 : raw[1] && raw[2] ? Math.floor(Math.random() * 3) : 0)
    s.playbackRate.value = 0.86 + Math.random() * 0.3
    g.gain.value = v * 1.5
    s.connect(g)
    g.connect(to)
    s.start(t)
  }
  /* noise that grows instead of fading */
  function swell(t, dur, f0, f1, v0, v1, type, q) {
    noise(t, 0.001, 400, 0.0009)
    const s = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      g = ac.createGain()
    s.buffer = hiss
    s.loop = true
    b.type = type
    b.Q.value = q
    b.frequency.setValueAtTime(f0, t)
    b.frequency.exponentialRampToValueAtTime(f1, t + dur)
    g.gain.setValueAtTime(v0, t)
    g.gain.linearRampToValueAtTime(v1, t + dur * 0.94)
    g.gain.linearRampToValueAtTime(0, t + dur)
    s.connect(b)
    b.connect(g)
    g.connect(out)
    s.start(t, Math.random())
    s.stop(t + dur + 0.02)
  }
  function tick() {
    if (when < ac.currentTime) when = ac.currentTime + 0.08
    while (when < ac.currentTime + 0.5) {
      const m = tune[beat % tune.length]
      if (m) pluck(m, when + Math.random() * 0.012, 0.5, tuneOut)
      if (m && beat % 8 === 4) pluck(m - 12, when + 0.02, 0.2, tuneOut)
      if (beat % 8 === 0) pluck(bass[(beat / 8) % bass.length], when, 0.5, tuneOut)
      if (beat % 8 === 4) pluck(bass[Math.floor(beat / 8) % bass.length] + 7, when, 0.22, tuneOut)
      beat++
      when += 0.33
    }
  }
  /* two switches: music starts off, sound effects start on. A browser allows sound only after the first tap */
  let music = mem.get('cny-music', false) === true,
    fx = mem.get('cny-fx', true) !== false,
    woke = false
  const run = () => {
    clearInterval(timer)
    if (music && woke && !document.hidden) {
      when = 0
      timer = setInterval(tick, 150)
      tick()
    }
  }
  function show() {
    for (const [id, is, a, b] of [
      ['music', music, L('Music', '音乐'), L('music', '音乐')],
      ['sound', fx, L('Sound effects', '音效'), L('sound effects', '音效')],
    ]) {
      const e = $(id)
      e.setAttribute('aria-pressed', is)
      e.setAttribute('aria-label', a)
      e.title = L(`Turn ${is ? 'off' : 'on'} ${b}`, (is ? '关掉' : '打开') + b)
    }
  }
  function wakeUp() {
    if (!music && !fx) return
    if (!boot()) return
    if (ac.state !== 'running') ac.resume()
    if (!woke) {
      woke = true
      on = fx
      run()
    }
  }
  for (const e of ['pointerup', 'touchend', 'click', 'keydown'])
    addEventListener(e, wakeUp, { passive: true, capture: true })
  function changed() {
    show()
    if (music || fx) wakeUp()
    on = fx && woke
    if (ac) {
      tuneOut.vol.setTargetAtTime(music ? LOUD.music : 0, ac.currentTime, 0.06)
      for (const p of [out, skyOut])
        p.vol.setTargetAtTime(fx ? (p === out ? LOUD.rest : LOUD.fireworks) : 0, ac.currentTime, 0.04)
      music || fx
        ? ac.resume()
        : setTimeout(() => {
            if (!music && !fx) ac.suspend()
          }, 350)
    }
    run()
  }
  document.addEventListener('visibilitychange', () => {
    if (!ac) return
    if (document.hidden) {
      clearInterval(timer)
      ac.suspend()
    } else if (music || fx) {
      ac.resume()
      run()
    }
  })
  show()
  if (mem.get('cny-music', null) === null) $('music').classList.add('ask')
  const live =
    (f) =>
    (...a) => {
      if (on && ac) f(ac.currentTime + 0.01, ...a)
    }
  return {
    show,
    flipMusic() {
      music = !music
      mem.set('cny-music', music)
      $('music').classList.remove('ask')
      changed()
      say(music ? L('Music on.', '音乐已打开。') : L('Music off.', '音乐已关掉。'), 1600)
    },
    flipSound() {
      fx = !fx
      mem.set('cny-fx', fx)
      changed()
      if (fx) this.chime()
      say(fx ? L('Sound effects on.', '音效已打开。') : L('Sound effects off.', '音效已关掉。'), 1600)
    },
    chime: live((t) => [72, 76, 79, 84].forEach((m, i) => pluck(m, t + i * 0.06, 0.3))),
    whoosh: live((t) => noise(t, 0.45, 900, 0.22, 'bandpass')),
    squeak: live((t, i) => {
      const p = [980, 170, 250, 1150, 210, 520, 400, 620, 760, 900, 340, 290][i] || 500
      ;[0, 0.17].forEach((d, k) => {
        const o = ac.createOscillator(),
          g = ac.createGain()
        o.type = p < 350 ? 'triangle' : 'sine'
        o.frequency.setValueAtTime(p * (k ? 1.1 : 0.9), t + d)
        o.frequency.exponentialRampToValueAtTime(p * (k ? 1.45 : 1.3), t + d + 0.07)
        o.frequency.exponentialRampToValueAtTime(p * 0.95, t + d + 0.14)
        g.gain.setValueAtTime(0, t + d)
        g.gain.linearRampToValueAtTime(0.3, t + d + 0.02)
        g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.15)
        o.connect(g)
        g.connect(out)
        o.start(t + d)
        o.stop(t + d + 0.17)
      })
    }),
    rise: live((t, v = 0.4) => {
      noise(t, 0.11, 420, v * 0.42)
      noise(t, 0.9, 1400, v * 0.1, 'bandpass', 2, 3600)
    }),
    pop: live((t, v = 0.4, gold) => burstAt(t, v, gold, skyOut)),
    boom: live((t) => {
      noise(t, 0.7, 260, 0.55)
      noise(t + 0.12, 0.9, 5200, 0.05, 'highpass')
    }),
    gong: live((t) => {
      for (const [f, v, d] of [
        [98, 0.34, 3.2],
        [147, 0.16, 2.6],
        [233, 0.12, 2],
        [311, 0.07, 1.5],
      ])
        tone(t, f * 1.02, f, d, v)
      noise(t, 0.5, 700, 0.14)
    }),
    growl: live((t) => {
      const o = ac.createOscillator(),
        l = ac.createOscillator(),
        lg = ac.createGain(),
        b = ac.createBiquadFilter(),
        g = ac.createGain()
      o.type = 'sawtooth'
      o.frequency.setValueAtTime(41, t)
      o.frequency.linearRampToValueAtTime(52, t + 1.9)
      l.type = 'square'
      l.frequency.value = 19
      lg.gain.value = 0.16
      l.connect(lg)
      lg.connect(g.gain)
      b.type = 'lowpass'
      b.frequency.setValueAtTime(260, t)
      b.frequency.linearRampToValueAtTime(620, t + 1.9)
      g.gain.setValueAtTime(0.001, t)
      g.gain.linearRampToValueAtTime(0.34, t + 1.2)
      g.gain.linearRampToValueAtTime(0.0, t + 2)
      o.connect(b)
      b.connect(g)
      g.connect(out)
      o.start(t)
      l.start(t)
      o.stop(t + 2.05)
      l.stop(t + 2)
    }),
    thunder: live((t) => {
      burstAt(t, 1, false)
      noise(t, 2.6, 420, 0.8, 'lowpass', 0.6, 60)
      noise(t + 0.22, 2, 260, 0.7, 'lowpass', 0.6, 50)
      noise(t, 0.12, 4200, 0.4, 'highpass')
    }),
    roar: live((t, k = 1) => {
      const f = ac.createBiquadFilter(),
        g = ac.createGain(),
        l = ac.createOscillator(),
        lg = ac.createGain()
      f.type = 'lowpass'
      f.frequency.setValueAtTime(300 * k, t)
      f.frequency.linearRampToValueAtTime(1300 * k, t + 0.35)
      f.frequency.exponentialRampToValueAtTime(300 * k, t + 1.8)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.62, t + 0.12)
      g.gain.setValueAtTime(0.55, t + 0.8)
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.9)
      l.frequency.value = 27
      lg.gain.value = 22
      l.connect(lg)
      for (const a of [88, 93.5, 131]) {
        const o = ac.createOscillator()
        o.type = 'sawtooth'
        o.frequency.setValueAtTime(a * k, t)
        o.frequency.linearRampToValueAtTime(a * 1.35 * k, t + 0.3)
        o.frequency.exponentialRampToValueAtTime(a * 0.5 * k, t + 1.85)
        lg.connect(o.frequency)
        o.connect(f)
        o.start(t)
        o.stop(t + 1.95)
      }
      l.start(t)
      l.stop(t + 1.95)
      f.connect(g)
      g.connect(out)
      noise(t, 1.7, 1500 * k, 0.42, 'bandpass', 1.1, 320)
    }),
    charge: live((t) => {
      swell(t + 0.5, 2.7, 240, 2600, 0.02, 0.32, 'bandpass', 2.2)
      swell(t + 0.5, 2.7, 90, 500, 0.02, 0.4, 'lowpass', 0.7)
      const o = ac.createOscillator(),
        g = ac.createGain()
      o.type = 'triangle'
      o.frequency.setValueAtTime(110, t + 0.5)
      o.frequency.exponentialRampToValueAtTime(660, t + 3.2)
      g.gain.setValueAtTime(0.001, t + 0.5)
      g.gain.exponentialRampToValueAtTime(0.16, t + 3)
      g.gain.linearRampToValueAtTime(0, t + 3.2)
      o.connect(g)
      g.connect(out)
      o.start(t + 0.5)
      o.stop(t + 3.25)
    }),
    beam: live((t) => {
      burstAt(t, 0.6)
      swell(t, 3, 1500, 3400, 0.3, 0.4, 'lowpass', 0.8)
      swell(t, 3, 380, 900, 0.3, 0.42, 'bandpass', 0.8)
      tone(t, 150, 62, 3, 0.3, 'sawtooth')
    }),
    blast: live((t) => {
      burstAt(t, 1.2)
      burstAt(t + 0.12, 0.9, true)
      burstAt(t + 0.4, 0.6)
      tone(t, 120, 30, 1.2, 0.6)
      const o = ac.createOscillator(),
        g = ac.createGain()
      o.frequency.setValueAtTime(500, t + 0.15)
      o.frequency.exponentialRampToValueAtTime(2600, t + 1.45)
      g.gain.setValueAtTime(0.09, t + 0.15)
      g.gain.exponentialRampToValueAtTime(0.002, t + 1.5)
      o.connect(g)
      g.connect(out)
      o.start(t + 0.15)
      o.stop(t + 1.55)
    }),
    /* the lion dance: a big drum, cymbals, and one firecracker on the string */
    drum: live((t, v = 1) => {
      tone(t, 150, 58, 0.3, 0.62 * v)
      tone(t, 92, 50, 0.42, 0.34 * v)
      noise(t, 0.05, 900, 0.4 * v)
    }),
    cymbal: live((t, v = 1, d = 0) => {
      t += d
      noise(t, 0.42, 7200, 0.17 * v, 'highpass')
      noise(t, 0.2, 4300, 0.15 * v, 'bandpass', 2.4)
      for (const f of [2630, 3410, 4870]) tone(t, f, f * 0.985, 0.3, 0.013 * v, 'square')
    }),
    cracker: live((t, v = 1) => {
      if (real) return crackle(t, v)
      t += Math.random() * 0.03
      noise(t, 0.03, 2600 + Math.random() * 3000, 0.62 * v, 'highpass')
      noise(t, 0.085, 1500 + Math.random() * 900, 0.55 * v, 'bandpass', 0.8, 420)
    }),
    crack: live((t, i) => noise(t + i, 0.09, 2600, 0.35, 'bandpass')),
    plop: live((t) => {
      const o = ac.createOscillator(),
        g = ac.createGain()
      o.frequency.setValueAtTime(190, t)
      o.frequency.exponentialRampToValueAtTime(620, t + 0.16)
      g.gain.setValueAtTime(0.4, t)
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.24)
      o.connect(g)
      g.connect(out)
      o.start(t)
      o.stop(t + 0.3)
      noise(t, 0.5, 1500, 0.3)
    }),
    goat: live((t) => {
      const o = ac.createOscillator(),
        l = ac.createOscillator(),
        lg = ac.createGain(),
        g = ac.createGain(),
        q = ac.createBiquadFilter()
      o.type = 'sawtooth'
      o.frequency.setValueAtTime(420, t)
      o.frequency.linearRampToValueAtTime(340, t + 0.6)
      l.frequency.value = 11
      lg.gain.value = 26
      l.connect(lg)
      lg.connect(o.frequency)
      q.type = 'bandpass'
      q.frequency.value = 1100
      q.Q.value = 1.4
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.16, t + 0.05)
      g.gain.linearRampToValueAtTime(0, t + 0.62)
      o.connect(q)
      q.connect(g)
      g.connect(out)
      o.start(t)
      l.start(t)
      o.stop(t + 0.7)
      l.stop(t + 0.7)
    }),
  }
})()
