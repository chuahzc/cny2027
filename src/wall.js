/* ---------- wishes: shared through /api on Cloudflare, or kept on this device in the preview ---------- */
const hosted = document.querySelector('meta[name=river-host]').content === 'on',
  post = (b) =>
    fetch('api', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })
const mem = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d
    } catch {
      return d
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v))
    } catch {}
  },
}
/* the two wishes shown in the preview. On a live site they come from cloudflare/src/settings.js */
const EXAMPLES = [
  ['May everyone I love be healthy, and may we all eat together more often.', 'Wishing Tree', 1],
  ['Good health, good friends, and a little luck when it counts.', 'Wishing Tree', 3],
]
const badWish = (text, name) => {
  const all = text + ' ' + name
  return !text
    ? L('Write a wish first.', '先写下你的心愿。')
    : !name
      ? L('Add your name, so it isn\u2019t anonymous.', '请写上名字，不接受匿名。')
      : /https?:|www\.|[a-z0-9-]\.(com|net|org|xyz|app|shop|biz)\b|[a-z0-9-]\.[a-z]{2,6}\//i.test(all)
        ? L('Leave out links.', '请不要放链接。')
        : /(\d[\s().+-]*){7,}/.test(all)
          ? L('Leave out phone and ID numbers. Everyone can read this.', '请不要写电话或证件号码，大家都看得到。')
          : ''
}
/* mine: wishes sent from this device that are still waiting to be checked. Only this device shows them */
/* cards: red packets that someone sent to this person by link. They hang on this device's tree only, and are never sent anywhere */
const wall = {
  cards: mem.get('cny-cards', []),
  list: [],
  shown: [],
  queue: [],
  mine: mem.get('cny-mine', []),
  codes: mem.get('river-mine', {}),
  key: '',
  mix() {
    const have = new Set(wall.shown.map((w) => w.id)),
      was = wall.mine.length
    wall.mine = wall.mine.filter((w) => !have.has(w.id))
    if (wall.mine.length !== was) mem.set('cny-mine', wall.mine)
    wall.list = [
      ...wall.cards.map((c) => ({
        id: c.id,
        text: c.msg || L('Happy Year of the Goat', '新春快乐 羊年大吉'),
        name: c.from,
        at: c.at,
        design: 3,
        card: c,
      })),
      ...[...wall.mine.map((w) => wall.list.find((x) => x.id === w.id) || { ...w, wait: true }), ...wall.shown].sort(
        (a, b) => b.at - a.at,
      ),
    ]
    drawWall()
    world?.sync(wall.list)
  },
  async load() {
    if (!hosted) {
      wall.shown = [
        ...mem.get('river-local', []),
        ...EXAMPLES.map(([text, name, design], i) => ({ id: 'e' + i, text, name, at: 0, design })),
      ]
      return wall.mix()
    }
    try {
      if (wall.key) {
        const r = await post({ do: 'queue', keeper: wall.key })
        if (!r.ok) throw 0
        const d = await r.json()
        wall.down = false
        wall.queue = d.waiting
        wall.shown = d.wishes
        wall.total = d.total
        wall.v = ''
      } else {
        const r = await fetch(
          'api?v=' + (wall.v || '') + (wall.mine.length ? '&mine=' + wall.mine.map((w) => w.id).join() : ''),
        )
        if (!r.ok) throw 0
        const d = await r.json()
        wall.down = false
        wall.check = !!d.check
        notes()
        if (d.gone?.length)
          ((wall.mine = wall.mine.filter((w) => !d.gone.includes(w.id))), mem.set('cny-mine', wall.mine))
        if (!d.same) {
          wall.shown = d.wishes
          wall.total = d.total
          wall.v = d.version
        }
      }
    } catch {
      wall.down = true
    }
    wall.mix()
  },
  async add(w) {
    if (!hosted) {
      w.id = 'l' + Date.now()
      w.at = Date.now()
      delete w.pending
      const own = mem.get('river-local', [])
      mem.set(
        'river-local',
        [{ id: w.id, text: w.text, name: w.name, at: w.at, design: w.design }, ...own].slice(0, 60),
      )
      wall.shown.unshift(w)
      wall.list.unshift(w)
      drawWall()
      return true
    }
    try {
      const r = await post({ do: 'add', text: w.text, name: w.name, design: w.design }),
        d = await r.json().catch(() => ({}))
      if (!r.ok) {
        const m = d.error || 'The tree is busy. Try again in a minute.'
        return L(m, SERVERZH[m] || m)
      }
      w.id = d.wish.id
      w.at = d.wish.at
      delete w.pending
      w.wait = !!d.waiting
      wall.codes[w.id] = d.token
      mem.set('river-mine', wall.codes)
      if (w.wait) {
        wall.mine.unshift({ id: w.id, text: w.text, name: w.name, at: w.at, design: w.design })
        mem.set('cny-mine', wall.mine)
      } else {
        wall.shown.unshift(w)
        wall.total = (wall.total || 0) + 1
      }
      wall.list.unshift(w)
      drawWall()
      return true
    } catch {
      return L('No connection, so it was not saved.', '没有网络，心愿还没存到。')
    }
  },
  async keep(what, ids) {
    if (!hosted) {
      mem.set(
        'river-local',
        mem.get('river-local', []).filter((w) => !ids.includes(w.id)),
      )
      await wall.load()
      return true
    }
    try {
      const r = await post({ do: what, ids, keeper: wall.key, token: wall.codes[ids[0]] || '' })
      if (!r.ok) return false
    } catch {
      return false
    }
    if (what === 'remove') {
      wall.mine = wall.mine.filter((w) => !ids.includes(w.id))
      mem.set('cny-mine', wall.mine)
      wall.v = ''
    }
    await wall.load()
    return true
  },
}
const ago = (t) => {
  if (!t) return L('first wish', '第一批心愿')
  const m = Math.floor((Date.now() - t) / 6e4)
  return m < 1
    ? L('just now', '刚刚')
    : m < 60
      ? m + L(' min ago', ' 分钟前')
      : m < 1440
        ? Math.floor(m / 60) + L(' h ago', ' 小时前')
        : new Date(t).toLocaleDateString(L('en-MY', 'zh-CN'), { day: 'numeric', month: 'short' })
}
const el = (t, c, x) => {
  const e = document.createElement(t)
  if (c) e.className = c
  if (x != null) e.textContent = x
  return e
}
let shown = []
/* only after signing in: keep a copy, clear the whole tree, or start the animal hunt again on this device */
const toolWords = (sure = '') => {
  for (const [id, a, b] of [
    [
      'kclear',
      L('Delete all wishes', '删除全部心愿'),
      L(
        `Delete all ${wall.list.length - wall.cards.length + wall.queue.length}? Tap again`,
        `删除全部 ${wall.list.length - wall.cards.length + wall.queue.length} 个？再点一次`,
      ),
    ],
    ['kreset', L('Reset the animals here', '重置这里的生肖'), L('Sure? Tap again', '确定？再点一次')],
  ]) {
    const e = $(id)
    e.dataset.sure = sure === id ? 1 : ''
    e.textContent = sure === id ? b : a
  }
}
$('kclear').onclick = async (e) => {
  const b = e.currentTarget
  if (!b.dataset.sure) {
    $('kmsg').textContent = L(
      'You can\u2019t undo this. Save a copy first if you want one.',
      '删除后不能恢复，需要的话先存一份副本。',
    )
    return toolWords('kclear')
  }
  b.disabled = true
  let ok = false
  try {
    ok = (await post({ do: 'clear', keeper: wall.key })).ok
  } catch {}
  b.disabled = false
  if (ok) {
    wall.mine = []
    wall.codes = {}
    mem.set('cny-mine', [])
    mem.set('river-mine', {})
    wall.v = ''
    await wall.load()
  } else toolWords()
  $('kmsg').textContent = ok
    ? L('Done. Only the first wish is left.', '好了，只剩下最初的心愿。')
    : L('That didn\u2019t work. Try again.', '没有成功，再试一次。')
}
$('kreset').onclick = (e) => {
  if (!e.currentTarget.dataset.sure) return toolWords('kreset')
  mem.set('river-found', [])
  location.reload()
}
$('kcopy').onclick = () => {
  const t = (x) =>
      '"' +
      String(x)
        .replace(/^[=+@-]/, "'$&")
        .replace(/"/g, '""') +
      '"',
    a = el('a')
  a.href = URL.createObjectURL(
    new Blob(
      [
        '\ufeff' +
          [
            ['Wish', 'Name', 'When'],
            ...[...wall.queue, ...wall.list.filter((w) => !w.card)].map((w) => [
              w.text,
              w.name,
              new Date(w.at).toLocaleString('en-MY'),
            ]),
          ]
            .map((r) => r.map(t).join(','))
            .join('\r\n'),
      ],
      { type: 'text/csv' },
    ),
  )
  a.download = 'wishes.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
$('kout').onclick = () => {
  try {
    sessionStorage.removeItem('cny-keeper')
  } catch {}
  location.replace(location.pathname + location.search)
}
const row = (w, acts) => {
  const li = el('li'),
    b = el('button', 'go'),
    i = el('span', 'pic'),
    d = el('div')
  i.style.backgroundImage = `url(${thumbs[designOf(w)]})`
  b.dataset.id = w.id
  d.append(
    el('span', '', w.text),
    el(
      'small',
      '',
      w.card
        ? (w.name ? L('From ' + w.name + '. ', w.name + ' 送你的。') : '') + L('Only you can see this', '只有你看得到')
        : (w.name || L('Someone', '有心人')) +
            L(', ', '，') +
            (w.wait ? L('waiting to be checked', '等待审核') : ago(w.at)),
    ),
  )
  b.append(i, d)
  li.append(b)
  if (w.card) li.className = 'card'
  for (const [t, k, c] of acts) {
    const r = el('button', 'rm ' + (c || ''), t)
    r.dataset.act = k
    r.dataset.for = w.id
    r.setAttribute('aria-label', t + ': ' + w.text)
    li.append(r)
  }
  return li
}
function drawWall() {
  const waiting = wall.mine.length,
    n = hosted ? (wall.total || wall.shown.length) + (wall.key ? 0 : waiting) : wall.list.length - wall.cards.length,
    q = $('wfind').value.trim().toLowerCase()
  $('read1').textContent = L(
    n === 1 ? 'Read 1 wish' : n ? `Read ${n} wishes` : 'Read the wishes',
    n ? `看 ${n} 个心愿` : '看心愿',
  )
  shown = q ? wall.list.filter((w) => (w.text + ' ' + w.name).toLowerCase().includes(q)) : wall.list
  $('wcount').textContent = L(
    n === 1 ? '1 red packet, newest first' : n ? n + ' red packets, newest first' : '',
    n ? `${n} 个红包，新的在前` : '',
  )
  $('wfind').hidden = wall.list.length < 9
  $('wempty').textContent = wall.down
    ? L(
        'The wishes can\u2019t load right now. Close this and open it again in a minute.',
        '心愿暂时读不到，关掉后一分钟再打开。',
      )
    : !wall.list.length
      ? L('No wishes yet. Hang the first one.', '还没有心愿，来挂第一个吧。')
      : !shown.length
        ? L('No name or wish matches that.', '找不到这个名字或心愿。')
        : ''
  $('ktools').hidden = !wall.key
  toolWords()
  $('queue').hidden = !wall.key || (!wall.check && !wall.queue.length)
  $('qh').textContent = wall.queue.length
    ? L('Waiting for you: ', '等你审核：') + wall.queue.length
    : L('Nothing is waiting', '没有等待审核的')
  $('qall').hidden = wall.queue.length < 2
  $('qlist').replaceChildren(
    ...wall.queue.map((w) =>
      row(w, [
        [L('Show it', '通过'), 'approve', 'yes'],
        [L('Delete', '删除'), 'remove'],
      ]),
    ),
  )
  $('wlist').replaceChildren(
    ...shown.map((w) =>
      row(
        w,
        w.card
          ? [[L('Remove', '移除'), 'drop']]
          : wall.key
            ? [[L('Delete', '删除'), 'remove']]
            : wall.codes[w.id] || String(w.id)[0] === 'l'
              ? [[L('Remove', '移除'), 'remove']]
              : [],
      ),
    ),
  )
  $('wnote').textContent = hosted
    ? wall.key
      ? L('You\u2019re signed in on this tab, so you can delete any wish.', '你已在这个分页登入，可以删除任何心愿。')
      : (wall.check
          ? L('Each wish is checked before everyone can see it.', '每个心愿审核后，大家才看得到。')
          : L('Everyone with this link can read these.', '有这个链接的人都看得到。')) +
        L(' You can remove your own from this device.', '你可以在这台设备移除自己的心愿。')
    : L(
        'This is the preview, so what you hang stays on this device. On your own site, everyone sees new wishes straight away, and you can delete any of them.',
        '这是预览版，心愿只留在这台设备。放上你的网站后，新心愿大家马上看得到，你也可以删除任何一个。',
      )
}
$('wfind').oninput = drawWall
$('read1').onclick = $('all').onclick = () => {
  world?.blur()
  drawWall()
  $('wall').showModal()
  if (hosted) wall.load()
}
$('wx').onclick = () => $('wall').close()
$('wall').addEventListener('click', (e) => {
  if (e.target === $('wall')) {
    const r = $('wall').getBoundingClientRect()
    if (e.clientX > r.right || e.clientY < r.top) $('wall').close()
  }
})
const listTap = async (e) => {
  const r = e.target.closest('[data-act]'),
    b = e.target.closest('[data-id]')
  if (r) {
    if (r.dataset.act !== 'approve' && !r.dataset.sure) {
      r.dataset.sure = 1
      r.textContent = L('Sure?', '确定？')
      return
    }
    if (r.dataset.act === 'drop') {
      wall.cards = wall.cards.filter((c) => c.id !== r.dataset.for)
      mem.set('cny-cards', wall.cards)
      return wall.mix()
    }
    r.disabled = true
    if (!(await wall.keep(r.dataset.act, [hosted ? +r.dataset.for : r.dataset.for]))) {
      r.disabled = false
      r.textContent = L('Try again', '再试一次')
    }
    return
  }
  if (b && !e.currentTarget.matches('#qlist')) openWish(wall.list.find((w) => String(w.id) === b.dataset.id)?.id)
}
$('wlist').onclick = $('qlist').onclick = listTap
$('qall').onclick = () =>
  wall.keep(
    'approve',
    wall.queue.map((w) => w.id),
  )
let at = -1
function openWish(id) {
  const l = shown.length ? shown : wall.list
  at = l.findIndex((w) => w.id === id)
  const w = l[at] || wall.list.find((w) => w.id === id)
  if (!w) return
  $('wall').close()
  if (w.card) return openCard(w.card.to, w.card.from, w.card.msg, true)
  if (world) world.look(id, w)
  else say(w.text + (w.name ? ' ' + w.name : ''))
}
const stepWish = (d) => {
  const now = (shown.length ? shown : wall.list)[at]?.id,
    l = (shown.length ? shown : wall.list).filter((w) => !w.card)
  at = l.findIndex((w) => w.id === now)
  if (l.length) {
    at = (at + d + l.length) % l.length
    openWish(l[at].id)
  }
}
$('prev').onclick = () => stepWish(-1)
$('next').onclick = () => stepWish(1)
$('done').onclick = () => world?.blur()
addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return
  if (document.body.classList.contains('finding')) {
    if (e.key === 'Escape') world.leave()
    return
  }
  if (document.body.classList.contains('reading')) {
    if (e.key === 'ArrowLeft') stepWish(-1)
    if (e.key === 'ArrowRight') stepWish(1)
    if (e.key === 'Escape') world.blur()
  } else if (e.key === 'Escape' && world?.phase === 'hold') world.drop()
})

/* write, pick up, flick */
$('wname').value = mem.get('river-name', '')
function notes() {
  $('wwarn').textContent = !hosted
    ? L('Preview: this stays on your device for now.', '预览版：暂时只留在你的设备。')
    : wall.check
      ? L(
          'Your wish and name are checked first, then everyone with this link can see them.',
          '心愿和名字审核后，有这个链接的人都看得到。',
        )
      : L(
          'Public: everyone with this link can see your wish and name.',
          '公开：有这个链接的人，都看得到你的心愿和名字。',
        )
}
notes()
/* the text box is only as tall as its text, so it always sits in the middle of the packet */
const fitWish = () => {
  const t = $('wtext')
  const room = t.parentNode.clientHeight * 0.62
  for (const s of [24, 21, 19, 17, 15, 13.5]) {
    t.style.fontSize = s + 'px'
    t.style.height = '0'
    const h = t.scrollHeight
    t.style.height = h + 'px'
    if (h <= room) break
  }
  /* the ideas step aside once they have words of their own */ const own =
    t.value.trim() && ![...$('ideas').children].some((b) => b.textContent === t.value.trim())
  $('ideas').classList.toggle('off', !!own)
}
$('wtext').addEventListener('input', fitWish)
document.fonts?.addEventListener?.('loadingdone', fitWish)
document.querySelector('.packet').onclick = () => $('wtext').focus()
$('ideas').onclick = (e) => {
  const b = e.target.closest('button')
  if (b) {
    $('wtext').value = b.textContent
    $('wtext').removeAttribute('aria-invalid')
    $('werr').textContent = ''
    fitWish()
  }
}
/* no words yet: bring the note back into view and give it a nudge */
const nudge = () => {
  const p = document.querySelector('.packet')
  p.scrollIntoView({ block: 'nearest' })
  if (!still)
    p.animate(
      [0, -7, 7, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
      { duration: 380 },
    )
}
const writeWish = () => {
  $('wish').showModal()
  fitWish()
  ask('wtext')
}
$('toss').onclick = () => {
  $('wtext').value = ''
  $('werr').textContent = ''
  writeWish()
}
$('wclose').onclick = () => $('wish').close()
$('wform').oninput = () => {
  $('werr').textContent = ''
}
$('wtext').onkeydown = (e) => {
  if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault()
    $('wform').requestSubmit()
  }
}
$('wform').onsubmit = async (e) => {
  e.preventDefault()
  const text = $('wtext').value.replace(/\s+/g, ' ').trim(),
    name = $('wname').value.replace(/\s+/g, ' ').trim(),
    bad = badWish(text, name)
  $('werr').textContent = bad
  if (bad) {
    if (!text) nudge()
    ask(text && !name ? 'wname' : 'wtext', true)
    return
  }
  mem.set('river-name', name)
  $('wish').close()
  const w = { text, name, design: picked, pending: true, id: 'new' }
  const save = async () => {
    const r = await wall.add(w)
    if (r !== true) {
      delete w.pending
      $('werr').textContent = r
      setTimeout(() => {
        world?.drop()
        writeWish()
      }, 1400)
    }
    return r
  }
  if (world) world.hold(w, save)
  else if ((await save()) === true) say(L('Your wish is on the tree.', '你的心愿在树上了。'))
}
$('forme').onclick = () => world?.flick((Math.random() - 0.5) * 1.1, 1.2 + Math.random() * 1.1)
$('back').onclick = () => world?.drop()

/* the packet picker */
let picked = mem.get('cny-design', 0)
function choose(i) {
  picked = i
  mem.set('cny-design', i)
  const v = $('pcan'),
    n = $('ncan'),
    p = v.parentNode
  v.width = 680
  v.height = 540
  drawPacket(v.getContext('2d'), 680, 540, i, true)
  n.width = 600
  n.height = 320
  const c = n.getContext('2d')
  c.clearRect(0, 0, 600, 320)
  drawBill(c, 600, 320, i, true)
  p.style.color = PACKETS[i].t
  ;[...$('picks').children].forEach((b, j) => {
    b.setAttribute('aria-checked', j === i)
    b.tabIndex = j === i ? 0 : -1
  })
}
$('picks').onclick = (e) => {
  const b = e.target.closest('button')
  if (!b) return
  choose([...$('picks').children].indexOf(b))
  /* people often pick the packet first, so go straight back to the empty note */ if (!$('wtext').value.trim()) {
    if (touch()) nudge()
    else if (e.detail) $('wtext').focus()
  }
}
$('picks').onkeydown = (e) => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
  if (d) {
    e.preventDefault()
    const n = PACKETS.length
    choose((picked + d + n) % n)
    $('picks').children[picked].focus()
  }
}
function pics() {
  packetPics()
  $('picks').replaceChildren(
    ...PACKETS.map((p, i) => {
      const b = el('button')
      b.type = 'button'
      b.setAttribute('role', 'radio')
      b.setAttribute('aria-label', L(p.n, p.z))
      b.style.backgroundImage = `url(${thumbs[i]})`
      return b
    }),
  )
  choose(clamp8(picked))
  drawWall()
}
const clamp8 = (i) => (Number.isInteger(i) && i >= 0 && i < PACKETS.length ? i : 0)
pics()
document.fonts?.load?.('80px "Ma Shan Zheng"', PACKETS.map((p) => p.c).join('')).then(pics, () => {})

/* the keeper deletes bad wishes: open the page with #keeper at the end of the address */
const keeperOpen = () => {
  if (!hosted || location.hash !== '#keeper') return
  $('kform').hidden = !!wall.key
  drawWall()
  if (!$('wall').open) $('wall').showModal()
  if (!wall.key) $('kkey').focus()
}
let locked = false
async function signIn(k) {
  try {
    const r = await post({ do: 'keeper', keeper: k })
    locked = r.status === 429
    if (!r.ok) throw 0
    wall.key = k
    try {
      sessionStorage.setItem('cny-keeper', k)
    } catch {}
    $('kform').hidden = true
    await wall.load()
    return true
  } catch {
    return false
  }
}
$('kform').onsubmit = async (e) => {
  e.preventDefault()
  if (!(await signIn($('kkey').value.trim()))) {
    $('kkey').value = ''
    $('kkey').placeholder = locked
      ? L('Too many tries, wait an hour', '试太多次了，一小时后再试')
      : L('Wrong password, try again', '密码不对，再试一次')
  }
}
addEventListener('hashchange', keeperOpen)
if (hosted && location.hash === '#keeper') {
  let k = ''
  try {
    k = sessionStorage.getItem('cny-keeper') || ''
  } catch {}
  ;(k ? signIn(k) : Promise.resolve()).then(keeperOpen)
}
if (hosted)
  setInterval(() => {
    if (!document.hidden && !world?.phase) wall.load()
  }, 45000)
