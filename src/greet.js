/* ---------- personal greetings: the names and the message travel after the # of the link, so they never reach the server. Once opened, the red packet stays on that person's own tree ---------- */
const plain = (s, n = 24) =>
  (s || '')
    .replace(/[\p{Cc}\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, n)
    .trim()
let cardFor = null,
  cheer = false,
  trying = false,
  fresh = false
const hasLink = (s) => /https?:|www\.|[a-z0-9-]\.(com|net|org|xyz|app|shop|biz)\b|[a-z0-9-]\.[a-z]{2,6}\//i.test(s)
const cardBox = packetBox($('hcard'))
let opened = false
const cardWord = () => {
  $('hbtn').textContent = !opened
    ? L('Open it', '打开')
    : fresh
      ? L('Hang it on my tree', '挂在我的树上')
      : L('Done', '完成')
}
function openCard(to, from, msg, again) {
  to = plain(to)
  from = plain(from)
  msg = plain(msg, 120)
  if (hasLink(msg)) msg = ''
  if (!to || badWish(to, from || '-')) return false
  cardFor = { to, from, msg }
  for (const d of document.querySelectorAll('dialog[open]')) d.close()
  opened = !!again
  openAt = performance.now()
  $('hello').setAttribute('aria-label', L('A red packet for ' + to, '给' + to + '的红包'))
  $('hello').showModal()
  cardWord()
  const o = {
    design: 3,
    to,
    from,
    text: msg || L('Happy Year of the Goat', '新春快乐 羊年大吉'),
    name: from,
    open: opened,
  }
  cardBox.show(o)
  document.fonts?.ready?.then(() => {
    if (!opened) cardBox.again()
  })
  return true
}
/* keep it for them, on this device only */
function keepCard() {
  const { to, from, msg } = cardFor,
    had = wall.cards.find((c) => c.to === to && c.from === from && c.msg === msg)
  if (had) return
  fresh = true
  wall.cards = [{ id: 'c' + Date.now(), to, from, msg, at: Date.now() }, ...wall.cards].slice(0, 20)
  mem.set('cny-cards', wall.cards)
  wall.mix()
}
function readCard() {
  const h = location.hash
  if (!/^#to=/.test(h)) return
  const q = new URLSearchParams(h.slice(1))
  if (openCard(q.get('to'), q.get('from'), q.get('msg'))) keepCard()
}
/* fireworks when the card opens. If the scene is still loading, they wait for it */
const celebrate = () => {
  if (!world) {
    cheer = true
    return
  }
  cheer = false
  world.party(still ? 2 : 6)
}
let openAt = 0 /* a tap anywhere opens it, and the next one puts it away */
$('hello').addEventListener('click', (e) => {
  if (e.target.closest('button')) return
  if (!opened) $('hform').requestSubmit()
  else if (performance.now() - openAt > 900) $('hello').close()
})
$('hform').onsubmit = (e) => {
  e.preventDefault()
  if (opened) return $('hello').close()
  opened = true
  openAt = performance.now()
  cardBox.open()
  cardWord()
}
$('hello').addEventListener('close', () => {
  cardFor = null
  cardBox.hide()
  if (/^#to=/.test(location.hash))
    try {
      history.replaceState(null, '', location.pathname + location.search)
    } catch {}
  celebrate()
  if (fresh) {
    fresh = false
    setTimeout(
      () =>
        say(
          L(
            'It\u2019s on your tree now. Only you can see it. Tap it to open it again.',
            '已经挂在你的树上了，只有你看得到。点一下就能再打开。',
          ),
          6500,
        ),
      still ? 0 : 1800,
    )
  }
  if (trying) {
    trying = false
    $('greet').showModal()
  }
})
addEventListener('hashchange', readCard)

/* making one */
const canLink = self === top && /^http/.test(location.protocol)
const part = (s) =>
  encodeURIComponent(s)
    .replace(/[!'()*.~]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())
    .replace(/%20/g, '+')
const cardLink = () => {
  const v = (k, id, n) => {
    const t = plain($(id).value, n)
    return t ? `&${k}=` + part(t) : ''
  }
  return (
    location.origin +
    location.pathname +
    (lang === 'zh' ? '?lang=zh' : '') +
    '#' +
    (v('to', 'gto') + v('msg', 'gmsg', 120) + v('from', 'gfrom')).slice(1)
  )
}
const cardOk = () => {
  const to = plain($('gto').value),
    from = plain($('gfrom').value),
    bad = !to ? L('Write their name first.', '先写对方的名字。') : badWish(to, from || '-'),
    link = !bad && hasLink(plain($('gmsg').value, 120)) ? L('Leave out links.', '请不要放链接。') : ''
  $('gerr').textContent = bad || link
  if (bad || link) ask(bad ? 'gto' : 'gmsg', true)
  else if (from) mem.set('river-name', from)
  return !bad && !link
}
function greetWords() {
  $('gcopy').textContent = L('Copy link', '复制链接')
  $('gnote').textContent = canLink
    ? L(
        'Private: only someone with the link can open it, and nothing is saved online. Once opened, it hangs on their own tree, so they can read it again on that device.',
        '私人红包：有链接的人才打得开，内容不会存到网上。打开后会挂在对方自己的树上，在同一台设备随时可以再看。',
      )
    : L(
        'This is the preview, so you can only look at the card. On your own site you can copy the link too.',
        '这是预览版，只能看卡片。放上你的网站后，就可以复制链接。',
      )
}
$('greetb').onclick = () => {
  $('gerr').textContent = ''
  $('gfrom').value ||= mem.get('river-name', '')
  $('glink').hidden = true
  greetWords()
  $('gto').removeAttribute('aria-invalid')
  $('greet').showModal()
  if (!touch()) {
    $('gto').focus()
    $('gto').select()
  }
}
$('gcopy').hidden = !canLink
$('gshare').hidden = !canLink || !navigator.share || !matchMedia('(pointer:coarse)').matches
$('greet').oninput = () => {
  $('gerr').textContent = ''
  $('glink').hidden = true
  $('gcopy').textContent = L('Copy link', '复制链接')
}
$('gclose').onclick = () => $('greet').close()
{
  let from = null
  $('greet').addEventListener('pointerdown', (e) => {
    from = e.target
  })
  $('greet').addEventListener('click', (e) => {
    if (e.target === $('greet') && from === e.target) $('greet').close()
  })
}
$('gsee').onclick = () => {
  if (cardOk()) trying = openCard($('gto').value, $('gfrom').value, $('gmsg').value)
}
$('gform').onsubmit = async (e) => {
  e.preventDefault()
  if (!canLink) return $('gsee').click()
  if (!cardOk()) return
  const u = cardLink()
  try {
    await navigator.clipboard.writeText(u)
    $('gcopy').textContent = L('Copied', '已复制')
  } catch {
    $('glink').value = u
    $('glink').hidden = false
    $('glink').focus()
    $('glink').select()
    $('gerr').textContent = L('Copy the link from the box.', '请从框里复制链接。')
  }
}
$('gshare').onclick = async () => {
  if (!cardOk()) return
  const to = plain($('gto').value)
  try {
    await navigator.share({ text: L(`${to}, I hung a red packet for you.`, `${to}，给你送个红包。`), url: cardLink() })
  } catch {}
}
readCard()
