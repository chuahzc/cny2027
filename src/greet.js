/* ---------- personal greetings: the two names travel after the # of the link, so they never reach the server ---------- */
const plain = (s, n = 24) =>
  (s || '')
    .replace(/[\p{Cc}\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, n)
    .trim()
/* a sideways card has no room for the goat */
const cardDraw = () => {
  const v = $('hcan'),
    b = $('hcard').getBoundingClientRect(),
    k = 2
  v.width = b.width * k
  v.height = b.height * k
  drawPacket(v.getContext('2d'), v.width, v.height, b.width > b.height * 0.9 ? 0 : 3, true, 28)
}
let cardFor = null,
  cheer = false,
  trying = false
function cardText() {
  if (!cardFor) return
  $('hto').textContent = L('For ' + cardFor.to, cardFor.to)
  $('hmsg').textContent = L('Happy Year of the Goat', '新春快乐 羊年大吉')
  $('hfrom').textContent = cardFor.from ? L('From ' + cardFor.from, cardFor.from + ' 敬贺') : ''
}
function openCard(to, from) {
  to = plain(to)
  from = plain(from)
  if (!to || badWish(to, from || '-')) return false
  cardFor = { to, from }
  cardText()
  for (const d of document.querySelectorAll('dialog[open]')) d.close()
  $('hello').showModal()
  cardDraw()
  document.fonts?.ready?.then(cardDraw)
  return true
}
function readCard() {
  const h = location.hash
  if (!/^#to=/.test(h)) return
  const q = new URLSearchParams(h.slice(1))
  openCard(q.get('to'), q.get('from'))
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
$('hform').onsubmit = (e) => {
  e.preventDefault()
  $('hello').close()
}
$('hello').addEventListener('close', () => {
  cardFor = null
  if (/^#to=/.test(location.hash))
    try {
      history.replaceState(null, '', location.pathname + location.search)
    } catch {}
  celebrate()
  if (trying) {
    trying = false
    $('greet').showModal()
  }
})
addEventListener('hashchange', readCard)

/* making one */
const canLink = self === top && /^http/.test(location.protocol)
const cardLink = () =>
  location.origin +
  location.pathname +
  (lang === 'zh' ? '?lang=zh' : '') +
  '#to=' +
  encodeURIComponent(plain($('gto').value)).replace(/%20/g, '+') +
  (plain($('gfrom').value) ? '&from=' + encodeURIComponent(plain($('gfrom').value)).replace(/%20/g, '+') : '')
const cardOk = () => {
  const to = plain($('gto').value),
    from = plain($('gfrom').value),
    bad = !to ? L('Write their name first.', '先写对方的名字。') : badWish(to, from || '-')
  $('gerr').textContent = bad
  if (bad) ask('gto', true)
  else if (from) mem.set('river-name', from)
  return !bad
}
function greetWords() {
  $('gcopy').textContent = L('Copy link', '复制链接')
  $('gnote').textContent = canLink
    ? L(
        'Send each person their own link. The names are only in the link and aren\u2019t saved. It opens in the language you\u2019re using now.',
        '每个人发一条自己的链接。名字只在链接里，不会存下来。对方打开时，会用你现在选的语言。',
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
$('gsee').onclick = () => {
  if (cardOk()) trying = openCard($('gto').value, $('gfrom').value)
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
