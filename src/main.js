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

/* @include note.js */
/* @include greet.js */
/* on a touch screen, leave the keyboard down until someone taps a box: point the empty box out instead */
const touch = () => matchMedia('(pointer:coarse)').matches,
  ask = (id, force) => {
    const e = $(id)
    if (force) {
      e.setAttribute('aria-invalid', 'true')
      e.addEventListener('input', () => e.removeAttribute('aria-invalid'), { once: true })
    }
    if (!touch() || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) e.focus()
  }
/* while the keyboard is up, the form uses only the part of the screen above it */
if (self.visualViewport) {
  const vv = visualViewport,
    fit = () => {
      const f = document.activeElement,
        d = f?.closest?.('#wish,#greet'),
        up = d && innerHeight - vv.height * vv.scale > 120
      for (const e of [$('wish'), $('greet')])
        e.style.cssText =
          up && e === d
            ? `margin:${vv.offsetTop + 6}px auto auto;max-height:${vv.height - 12}px;overflow:auto;overscroll-behavior:contain`
            : ''
      if (up) f.scrollIntoView({ block: 'center' })
    }
  vv.addEventListener('resize', fit)
  for (const i of ['wish', 'greet']) $(i).addEventListener('focusin', () => setTimeout(fit, 60))
}
let sayT
function say(t, ms = 3200) {
  $('say').textContent = t
  /* always just above the buttons */ {
    const a = document.querySelector('.acts').getBoundingClientRect()
    if (a.height) $('say').style.bottom = innerHeight - a.top + 12 + 'px'
  }
  $('say').classList.add('on')
  clearTimeout(sayT)
  sayT = setTimeout(() => $('say').classList.remove('on'), ms)
}

/* ---------- sound ---------- */
/* @include sfx.js */
$('music').onclick = () => sfx.flipMusic()
$('sound').onclick = () => sfx.flipSound()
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

/* @include wushi.js */
/* @include hunt.js */

/* @include flat.js */

/* @include lion.js */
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
  world?.flat && world.sync(wall.list)
  noteWords()
  label3d()
  $('say').classList.remove('on')
}
speak()
/* The picture shows first. The 3D takes over once it's ready. If it can't run, is too slow, or stops, the picture version carries on by itself, and that device goes straight to it for a week. ?3d=1 tries the 3D again */
const query = new URLSearchParams(location.search)
if (query.get('3d') === '1') {
  mem.set('cny-flat2', 0)
  mem.set('cny-note3d2', 0)
}
const isPhone = Math.min(screen.width, screen.height) < 700
function noteWords() {
  const n = $('note3d'),
    open = !$('how3d').hidden
  n.children[0].textContent = L(
    isPhone ? 'This phone can\u2019t show the 3D tree' : 'This browser can\u2019t show the 3D tree',
    isPhone ? '这台手机显示不了 3D 许愿树' : '这个浏览器显示不了 3D 许愿树',
  )
  n.children[1].textContent = L(
    'So here is the picture version. You can still hang wishes, read them, set off fireworks and find the animals.',
    '所以给你看图片版。你还是可以挂心愿、看心愿、放烟花、找生肖。',
  )
  $('best').textContent = isPhone
    ? L(
        'The full version has a hidden surprise, and it\u2019s best on a computer.',
        '完整版还有藏起来的惊喜，用电脑看最好。',
      )
    : L('The 3D version has a hidden surprise too, so it\u2019s worth a try.', '3D 版还有藏起来的惊喜，值得一试。')
  $('how3').textContent = open ? L('Try 3D again', '再试 3D') : L('How to turn on 3D', '怎样打开 3D')
  $('how3d').replaceChildren(
    ...L(
      isPhone
        ? [
            'Close your other apps, or restart the phone.',
            'Open this page in the Chrome browser, and update it if you can.',
            'Come back here and press Try 3D again.',
          ]
        : [
            'In the browser\u2019s settings, search for \u201cgraphics acceleration\u201d and turn it on.',
            'Close the browser fully and open it again.',
            'Come back here and press Try 3D again. If it still doesn\u2019t work, use another browser.',
          ],
      isPhone
        ? ['关掉其他应用，或重启手机。', '用 Chrome 浏览器打开这个网页，能更新就先更新。', '回到这里，按“再试 3D”。']
        : [
            '在浏览器的设置里搜索“图形加速”，把它打开。',
            '把浏览器完全关掉，再重新打开。',
            '回到这里，按“再试 3D”。还是不行的话，换一个浏览器。',
          ],
    ).map((t) => el('li', '', t)),
  )
}
$('ok3d').onclick = () => {
  $('note3d').hidden = true
  mem.set('cny-note3d2', 1)
}
$('how3').onclick = () => {
  if ($('how3d').hidden) {
    $('how3d').hidden = false
    $('best').hidden = true
    noteWords()
  } else {
    const u = new URL(location.href)
    u.searchParams.set('3d', '1')
    u.hash = ''
    if (u.href === location.href) location.reload()
    else location.href = u.href
  }
}
function tell3d() {
  if (mem.get('cny-note3d2', 0) || query.get('3d') === '0') return
  noteWords()
  setTimeout(
    () => {
      if (world?.flat) $('note3d').hidden = false
    },
    document.querySelector('dialog[open]') ? 0 : 1200,
  )
}
function goFlat(why, keep) {
  if (world?.flat) return
  const w = world
  world = flatWorld(why)
  if (keep) {
    mem.set('cny-flat2', Date.now())
    mem.set('cny-trying', 0)
  }
  w?.stop()
  label3d()
  world.sync(wall.list)
  if (cheer) celebrate()
  if (why !== LATE && why !== CHOSEN) tell3d()
}
/* Phones start on the picture version, which works at once, while the 3D loads behind it. If a phone hangs on the 3D, 'trying' is still set on the next visit, so that visit stays on the picture and offers a button */
const LATE = 'the 3D is still loading',
  CHOSEN = 'tap See it in 3D'
let busy3d = false
function label3d() {
  $('go3d').disabled = busy3d
  $('go3d').lastElementChild.textContent = busy3d
    ? L('Loading 3D\u2026', '正在加载 3D\u2026')
    : L('See it in 3D', '看 3D 版')
}
function load3d() {
  if (busy3d) return
  busy3d = true
  mem.set('cny-trying', 1)
  label3d()
  const wait = setTimeout(goFlat, 3000, LATE)
  const fail = (why) => {
    busy3d = false
    mem.set('cny-trying', 0)
    clearTimeout(wait)
    $('stage').querySelector('canvas')?.remove()
    label3d()
    self.why3d = why
    if (world?.flat) {
      world.why = why
      tell3d()
    } else goFlat(why)
  }
  setTimeout(
    () =>
      build()
        .then((w) => {
          const swap = () => {
            if (
              world?.flat &&
              (document.querySelector('dialog[open]') || /reading|finding/.test(document.body.className))
            )
              return setTimeout(swap, 800)
            const wrong = w.check()
            if (wrong) {
              w.stop()
              return fail(wrong)
            }
            clearTimeout(wait)
            busy3d = false
            world?.end?.()
            $('note3d').hidden = true
            world = self.river = w
            w.sync(wall.list)
            $('stage').classList.add('on')
            if (isPhone && !mem.get('cny-tip3', 0)) {
              mem.set('cny-tip3', 1)
              const tip = (t) => {
                if (!document.querySelector('dialog[open]') && !document.body.className && !world.flat) say(t, 4500)
              }
              setTimeout(
                () =>
                  tip(
                    w.tilts
                      ? L(
                          'Tilt your phone to look around. Turn it sideways for the wide view.',
                          '倾斜手机可以转动视角，横着看更宽。',
                        )
                      : L(
                          'Drag to look around. Turn your phone sideways for the wide view.',
                          '拖动可以转动视角，横着看更宽。',
                        ),
                  ),
                3000,
              )
              setTimeout(() => tip(L('It\u2019s even better on a computer.', '用电脑看更精彩。')), 14000)
            }
            setTimeout(() => {
              if (!world.flat) pic.classList.remove('on')
            }, 1500)
            if (cheer) celebrate()
            setTimeout(() => {
              if (world === w) mem.set('cny-trying', 0)
            }, 4000)
            w.gl.domElement.addEventListener('webglcontextlost', () => setTimeout(goFlat, 60, 'the 3D stopped', true))
            if (!mem.get('cny-keep3d', 0)) w.slow = () => goFlat('the 3D was too slow', true)
          }
          swap()
        })
        .catch((e) => {
          console.warn(e)
          fail(e?.message || 'no 3D')
        }),
    isPhone ? 120 : 0,
  )
}
/* leaving early isn't a hang: a page that has really hung can't run this */
addEventListener('pagehide', () => {
  if (busy3d || mem.get('cny-trying', 0)) mem.set('cny-trying', 0)
})
$('go3d').onclick = () => {
  mem.set('cny-flat2', 0)
  mem.set('cny-note3d2', 0)
  say(L('Loading the 3D. The page may pause for a few seconds.', '正在加载 3D，画面可能会停几秒。'), 6000)
  load3d()
}
function start(d) {
  wall.load()
  if (d && d.sign >= 0) showSign(d.sign, d.born)
  const ask = query.get('3d'),
    rest = Date.now() - mem.get('cny-flat2', 0) < 6048e5
  if (ask === '1') return load3d()
  const hung = mem.get('cny-trying', 0)
  if (ask === '0' || rest || hung) {
    self.why3d = hung ? 'it hung last time' : ''
    return goFlat(CHOSEN)
  }
  if (isPhone) goFlat(LATE)
  load3d()
}
self.claude?.hot?.snapshot?.(() => ({ sign: $('panel').open ? cur : -1, born: mine }))
self.claude?.hot?.ready ? self.claude.hot.ready(start) : start(self.claude?.hot?.data)
