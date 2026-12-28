const $ = (id) => document.getElementById(id),
  still = matchMedia('(prefers-reduced-motion:reduce)').matches
let world = null
/* the page speaks English or 中文. L picks the wording; data-zh, data-zha and data-zhp hold the Chinese for fixed text, labels and hints */
let lang = 'en'
{
  let s = ''
  try {
    s = localStorage.getItem('cny-lang') || ''
  } catch {}
  const u = new URLSearchParams(location.search).get('lang')
  lang = u === 'zh' || u === 'en' ? u : s || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en')
}
const L = (en, zh) => (lang === 'zh' ? zh : en),
  word = L
/* @include signs.js */
/* @include detail.js */
/* @include zh.js */
/* Chinese New Year dates, 1930 to 2028, as month*100+day */
const CNY = [
  130, 217, 206, 126, 214, 204, 124, 211, 131, 219, 208, 127, 215, 205, 125, 213, 202, 122, 210, 129, 217, 206, 127,
  214, 203, 124, 212, 131, 218, 208, 128, 215, 205, 125, 213, 202, 121, 209, 130, 217, 206, 127, 215, 203, 123, 211,
  131, 218, 207, 128, 216, 205, 125, 213, 202, 220, 209, 129, 217, 206, 127, 215, 204, 123, 210, 131, 219, 207, 128,
  216, 205, 124, 212, 201, 122, 209, 129, 218, 207, 126, 214, 203, 123, 210, 131, 219, 208, 128, 216, 205, 125, 212,
  201, 122, 210, 129, 217, 206, 126,
]
const signOf = (y) => (((y - 1948) % 12) + 12) % 12
function lunarYear(iso) {
  const [y, m, d] = iso.split('-').map(Number),
    c = CNY[y - 1930]
  return c ? (m * 100 + d < c ? y - 1 : y) : null
}

/* ---------- panel ---------- */
let cur = -1,
  mine = 0,
  bdate = ''
const stage4 = (a) =>
  L(
    ['Primary school', 'Secondary school', 'Young adult', 'Starting out', 'Career and family', 'Established', 'Elder'],
    ['小学', '中学', '青年', '初入社会', '事业与家庭', '稳健期', '长辈'],
  )[a < 13 ? 0 : a < 18 ? 1 : a < 25 ? 2 : a < 32 ? 3 : a < 48 ? 4 : a < 60 ? 5 : 6]
const stars = (v) =>
  `<span class="stars" role="img" aria-label="${L(v.toFixed(1) + ' out of 5', '5 分中 ' + v.toFixed(1) + ' 分')}">\u2605\u2605\u2605\u2605\u2605<i style="width:${v * 20}%">\u2605\u2605\u2605\u2605\u2605</i></span>`
function names() {
  $('bar').innerHTML =
    SIGNS.map((s, i) => `<button data-i="${i}" lang="zh" aria-label="${L(s.n, NAMEZH[i])}">${s.c}</button>`).join('') +
    `<button class="x" id="px" aria-label="${L('Close', '关闭')}">\u00d7</button>`
  $('twelve').innerHTML = SIGNS.map(
    (s, i) => `<button data-i="${i}"><span lang="zh">${s.c}</span>${L(s.n, '属' + s.c)}</button>`,
  ).join('')
}
names()
function showSign(i, born) {
  const zh = lang === 'zh',
    x = zh ? MOREZH[i] : MORE[i],
    MM = L(MONTHS, MONTHSZH),
    MS = L(MSHORT, MSHORTZH),
    LV = (l) => L(LEVEL[l][0], LEVELZH[l]),
    l0 = MONTHS.map((_, m) => level(i, m)),
    lv = l0.includes('best') ? l0 : l0.map((l) => (l === 'good' ? 'best' : l)),
    pick = (...k) =>
      lv
        .map((l, m) => (k.includes(l) ? MM[m] : 0))
        .filter(Boolean)
        .join(L('; ', '；')) || L('None', '没有'),
    md = born && bdate ? +bdate.slice(5, 7) * 100 + +bdate.slice(8) : 0,
    warm = md ? md >= 306 && md < 808 : null
  const s = zh ? { ...SIGNS[i], ...SIGNSZH[i] } : SIGNS[i],
    o = s.s.reduce((a, b) => a + b) / 4
  cur = i
  mine = born || 0
  $('pick').hidden = true
  $('read').hidden = false
  for (const b of $('bar').querySelectorAll('[data-i]')) b.setAttribute('aria-current', +b.dataset.i === i)
  const row = (t, v, x) =>
    `<div><dt>${t}</dt><dd>${stars(v)}</dd><dd class="num">${v.toFixed(1)}</dd><dd>${x}</dd></div>`
  $('read').innerHTML =
    `<div class="lead"><div class="big" lang="zh">${s.c}</div><div><h2>${zh ? '属' + s.c : s.n}</h2><p>${s.r}</p></div><p class="how">${s.h}</p></div>
 <div class="body"><dl class="rate">${row(L('Overall', '整体'), o, '')}${row(L('Money', '财运'), s.s[0], s.m)}${row(L('Career', '事业'), s.s[1], s.k)}${row(L('Love', '感情'), s.s[2], s.l)}${row(L('Health', '健康'), s.s[3], s.f)}</dl>
 <h3>${L('Your year at a glance', '全年一眼看')}</h3><div class="yr" aria-hidden="true">${lv.map((l, m) => `<div class="${l}"><i style="height:${LEVEL[l][1] * 20}%"></i><span>${MS[m]}</span></div>`).join('')}</div>
 <dl class="say3"><div><dt>${L('Months to push', '适合冲的月份')}</dt><dd>${pick('best')}</dd></div><div><dt>${L('Also good', '也不错')}</dt><dd>${pick('good', 'mixed')}${lv.includes('mixed') ? L('. Good for contacts, but read the details.', '。利人脉，但细节要看清。') : ''}</dd></div><div><dt>${L('Be careful', '要小心')}</dt><dd>${pick('careful')}</dd></div><div><dt>${L('Months to meet someone', '桃花月份')}</dt><dd>${x.v}</dd></div>${x.t ? `<div><dt>${L('Watch your stomach', '顾好肠胃')}</dt><dd>${x.t}${L('. Go easy on raw and cold food.', '，少吃生冷。')}</dd></div>` : ''}</dl>
 <h3>${L('When to push', '什么时候该冲')}</h3><ul class="pts">${x.p.map((t) => `<li>${t}</li>`).join('')}</ul>
 <h3>${L('What to look out for', '要留意什么')}</h3><ul class="pts watch">${x.w.map((t) => `<li>${t}</li>`).join('')}</ul>
 <h3>${L('Your birth season', '你出生的季节')}</h3><ul class="ages sea"><li${warm === false ? ' class="me"' : ''}><div><b>${L('Cool', '寒命')}</b><span>${L('8 Aug to 5 Mar', '8月8日至3月5日')}</span></div><div>${x.c}</div></li><li${warm ? ' class="me"' : ''}><div><b>${L('Warm', '热命')}</b><span>${L('6 Mar to 7 Aug', '3月6日至8月7日')}</span></div><div>${x.h}</div></li></ul>
 <h3>${L('Month by month', '逐月运程')}</h3><ol class="mon">${x.o.map((t, m) => `<li class="${lv[m]}"><div><b>${MM[m]}</b><em>${LV(lv[m])}</em></div><p>${t}</p></li>`).join('')}</ol>
 <h3>${L('By birth year', '按出生年份')}</h3><ul class="ages">${s.a
   .map((t, k) => {
     const y = s.y - 12 * k,
       a = 2027 - y
     return `<li${y === mine ? ' class="me"' : ''}><div><b>${y}</b><span>${L('turns ' + a, '满 ' + a + ' 岁')}</span></div><div><strong>${stage4(a)}${L('.', '：')}</strong> ${t}</div></li>`
   })
   .join('')}</ul>
 <h3>${L('What the masters say', '三位师傅怎么说')}</h3><dl class="say3">${L(
   ['<span lang="zh">麥玲玲</span> Mak Ling Ling', '<span lang="zh">蘇民峰</span> Peter So', 'Lillian Too'],
   ['麦玲玲', '苏民峰', 'Lillian Too'],
 )
   .map((n, k) => `<div><dt>${n}</dt><dd>${s.v[k]}</dd></div>`)
   .join('')}</dl>
 <p class="small" style="margin-top:28px">${L(`For fun, not for big decisions. Stars start from <a href="https://www.masterlfc.hk/en/fortune/" target="_blank" rel="noopener">Master LFC</a>’s table, then move half a star when two of these three agree, or one star when all three do: <a href="https://www.finance01.com/mak-ling-ling-goat-year/" target="_blank" rel="noopener">Mak Ling Ling</a>, <a href="https://www.finance01.com/peter-so-goat-year/" target="_blank" rel="noopener">Peter So</a> and <a href="https://www.wofs.com/2027-fire-sheep-year-luck-symbols/" target="_blank" rel="noopener">Lillian Too’s WOFS</a>. Months follow the traditional harmony and clash rules between each sign and each solar month, not one master\u2019s forecast. Love months, stomach months and the birth-season idea are Peter So\u2019s, by way of <a href="https://m.163.com/dy/article/LELPQ2390524BQA8.html" target="_blank" rel="noopener">this write-up</a>. The monthly and birth-year notes were written for this page.`, `仅供娱乐，别靠它做重大决定。星级以 <a href="https://www.masterlfc.hk/en/fortune/" target="_blank" rel="noopener">Master LFC</a> 的运程表为底，下面三位有两位看法一致就加减半颗星，三位都一致就加减一颗星：<a href="https://www.finance01.com/mak-ling-ling-goat-year/" target="_blank" rel="noopener">麦玲玲</a>、<a href="https://www.finance01.com/peter-so-goat-year/" target="_blank" rel="noopener">苏民峰</a>和 <a href="https://www.wofs.com/2027-fire-sheep-year-luck-symbols/" target="_blank" rel="noopener">Lillian Too 的 WOFS</a>。月份是按传统的合、冲、刑、害、破，由生肖和节气月推算，不是某一位师傅的预测。桃花月、肠胃月和寒热命的说法来自苏民峰，引自<a href="https://m.163.com/dy/article/LELPQ2390524BQA8.html" target="_blank" rel="noopener">这篇整理</a>。逐月和按年份的提点是为这个网页写的。`)}</p></div>`
  $('panel').scrollTop = 0
  if (!$('panel').open) $('panel').showModal()
  world?.pick(i)
  sfx.chime()
}
function showPick() {
  cur = -1
  $('pick').hidden = false
  $('read').hidden = true
  $('berr').textContent = ''
  for (const b of $('bar').querySelectorAll('[data-i]')) b.removeAttribute('aria-current')
  $('panel').scrollTop = 0
  if (!$('panel').open) $('panel').showModal()
}
$('find').onclick = showPick
for (const id of ['bar', 'twelve'])
  $(id).onclick = (e) => {
    if (e.target.closest('#px')) return $('panel').close()
    const b = e.target.closest('[data-i]')
    if (b) showSign(+b.dataset.i)
  }
$('panel').addEventListener('click', (e) => {
  if (e.target === $('panel')) {
    const r = $('panel').getBoundingClientRect()
    if (e.clientX > r.right || e.clientY < r.top) $('panel').close()
  }
})
$('panel').addEventListener('close', () => world?.pick(-1))
$('bform').onsubmit = (e) => {
  e.preventDefault()
  const y = lunarYear($('bday').value)
  if (!y || y < 1930) {
    $('berr').textContent = L(
      'Use a date from 1930 onwards, or tap your sign below.',
      '请选 1930 年以后的日期，或直接点下面的生肖。',
    )
    return
  }
  bdate = $('bday').value
  showSign(signOf(y), y)
}
function count() {
  const n = new Date(),
    to = (m, d) => Math.round((new Date(2027, m, d) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5),
    d = to(1, 6),
    c = to(1, 20)
  const when =
    d > 1
      ? L(`Chinese New Year is in ${d} days.`, `离大年初一还有 ${d} 天。`)
      : d === 1
        ? L('Chinese New Year is tomorrow.', '明天就是大年初一！')
        : d === 0
          ? L('Today is the first day.', '今天是大年初一！')
          : c > 1
            ? L(`Chap Goh Meh is in ${c} days.`, `离元宵节还有 ${c} 天。`)
            : c === 1
              ? L('Chap Goh Meh is tomorrow.', '明天就是元宵节！')
              : c === 0
                ? L('Tonight is Chap Goh Meh.', '今晚元宵节！')
                : ''
  $('count').innerHTML =
    when + `<span style="display:block">${L('Tap the sky for fireworks.', '点一下天空放烟花。')}</span>`
}
count()

/* @include packets.js */

/* @include wall.js */

/* @include greet.js */
let sayT
function say(t, ms = 3200) {
  $('say').textContent = t
  $('say').classList.add('on')
  clearTimeout(sayT)
  sayT = setTimeout(() => $('say').classList.remove('on'), ms)
}

/* ---------- sound ---------- */
/* @include sfx.js */
$('sound').onclick = sfx.flip
/* three quick taps on the red seal show how fast the page is running */
{
  let n = 0,
    t
  document.querySelector('.seal').onclick = () => {
    clearTimeout(t)
    t = setTimeout(() => (n = 0), 900)
    if (++n === 3 && world) {
      n = 0
      let k = 0
      const f = () => {
        say(world.speed(), 1600)
        if (++k < 8) setTimeout(f, 1000)
      }
      f()
    }
  }
}

/* @include zoo.js */

/* @include hunt.js */

/* @include world.js */
/* switch language: swap the fixed text, then redraw what is written by code */
function speak() {
  document.documentElement.lang = L('en', 'zh-Hans')
  document.title = L('Year of the Goat Wishing Tree', '羊年许愿树')
  for (const [k, get, put] of [
    ['zh', (e) => e.textContent, (e, v) => (e.textContent = v)],
    ['zha', (e) => e.getAttribute('aria-label'), (e, v) => e.setAttribute('aria-label', v)],
    ['zhp', (e) => e.placeholder, (e, v) => (e.placeholder = v)],
  ])
    for (const e of document.querySelectorAll(`[data-${k}]`)) {
      e['en_' + k] ??= get(e)
      put(e, L(e['en_' + k], e.dataset[k]))
    }
  const b = $('lang')
  b.textContent = L('中文', 'EN')
  b.lang = L('zh', 'en')
  b.setAttribute('aria-label', L('切换到中文', 'Switch to English'))
}
$('lang').onclick = () => {
  lang = L('zh', 'en')
  try {
    localStorage.setItem('cny-lang', lang)
  } catch {}
  speak()
  names()
  count()
  notes()
  sfx.show()
  drawHunt()
  pics()
  cardText()
  stuckAt(stuck)
  $('say').classList.remove('on')
}
speak()
/* say so while the scene loads, and explain when it can't run. Wishes, forecasts and greetings work without it */
let stuck = ''
const STUCK = {
  wait: ['Growing the tree\u2026', '许愿树长出来了，请等一等\u2026'],
  slow: ['Still loading. The first visit takes longer on a slow connection.', '还在加载，第一次打开会比较慢。'],
  gl: [
    'This browser can\u2019t show the 3D tree right now. Restart the browser, turn on \u201cgraphics acceleration\u201d in its settings, or open this page in another browser. You can still hang and read wishes here.',
    '这个浏览器暂时显示不了 3D 许愿树。请重开浏览器、在设置里打开“图形加速”，或换一个浏览器。你还是可以在这里挂心愿、看心愿。',
  ],
  net: [
    'The 3D tree didn\u2019t finish loading. Check your connection or turn off your ad blocker for this page, then try again. You can still hang and read wishes here.',
    '3D 许愿树没有加载完。请检查网络，或为这个网页关掉广告拦截，再试一次。你还是可以在这里挂心愿、看心愿。',
  ],
}
function stuckAt(k) {
  stuck = k
  const e = $('stuck'),
    bad = k === 'gl' || k === 'net'
  e.className = k ? (bad ? 'on bad' : 'on') : ''
  if (k) e.firstElementChild.textContent = L(...STUCK[k])
  document.body.classList.toggle('flat', bad)
  if (bad) {
    const i = new Image()
    i.onload = () => {
      if (stuck === k) $('stage').classList.add('still', 'on')
    }
    i.src = 'tree.jpg'
  } else $('stage').classList.remove('still')
}
$('stuck').lastElementChild.onclick = () => location.reload()
const can3d = () => {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}
function start(d) {
  const t1 = setTimeout(stuckAt, 900, 'wait'),
    t2 = setTimeout(stuckAt, 15000, 'slow'),
    calm = () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  wall.load()
  if (d && d.sign >= 0) showSign(d.sign, d.born)
  build()
    .then((w) => {
      world = self.river = w
      w.sync(wall.list)
      $('stage').classList.add('on')
      if (cheer) celebrate()
      calm()
      stuckAt('')
      let lost
      const cv = w.gl.domElement
      cv.addEventListener('webglcontextlost', () => {
        lost = setTimeout(stuckAt, 3000, 'gl')
      })
      cv.addEventListener('webglcontextrestored', () => {
        clearTimeout(lost)
        stuckAt('')
      })
    })
    .catch((e) => {
      console.error(e)
      calm()
      $('stage').querySelector('canvas')?.remove()
      stuckAt(can3d() ? 'net' : 'gl')
    })
}
self.claude?.hot?.snapshot?.(() => ({ sign: $('panel').open ? cur : -1, born: mine }))
self.claude?.hot?.ready ? self.claude.hot.ready(start) : start(self.claude?.hot?.data)
