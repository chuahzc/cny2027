/* ---------- the zodiac hunt ---------- */
const HINT = [
  'The Rat got a free ride on a fire goat\u2019s back.',
  'The Ox is cooling off in the river.',
  'The Tiger is lying along the big branch on the left.',
  'The Rabbit is a long way off. Look at the moon.',
  'The Dragon is flying low over the river.',
  'The Snake is curled on a branch to the right.',
  'The Horse is running about in front of the goats.',
  'The little Goat has climbed the rocks by the water.',
  'The Monkey is up in the branches, left of the middle.',
  'The Rooster is near the top of the tree.',
  'The Dog is on a rock at the water\u2019s edge.',
  'The Pig is floating down the river in a bowl.',
]
const HINTZH = [
    '老鼠偷偷骑在火羊背上。',
    '牛在河里泡水乘凉。',
    '老虎趴在左边的大树枝上。',
    '兔子离得很远，看看月亮。',
    '龙在河面上低低地飞。',
    '蛇盘在右边的树枝上。',
    '马在三只羊前面跑来跑去。',
    '小羊爬上了水边的石头。',
    '猴子在树枝间，中间偏左。',
    '公鸡在靠近树顶的地方。',
    '狗在水边的石头上。',
    '猪坐在大碗里，顺着河漂下来。',
  ],
  nameOf = (i) => L(SIGNS[i].n, NAMEZH[i])
const found = new Set(mem.get('river-found', []))
let tip = -1,
  seen = -1
function drawHunt() {
  $('hz').innerHTML = $('hz2').innerHTML = SIGNS.map(
    (s, i) => `<i class="${found.has(i) ? 'got' : ''}">${s.c}</i>`,
  ).join('')
  $('hn').textContent =
    found.size === 12
      ? L('All 12 animals found', '12 生肖全找到了')
      : L(`Animals found: ${found.size} of 12`, `已找到生肖：${found.size}/12`)
  $('hunt').title = found.size === 12 ? '' : L('Tap for a hint', '点一下看提示')
}
function findAnimal(i) {
  const fresh = !found.has(i),
    was = found.size
  found.add(i)
  mem.set('river-found', [...found])
  drawHunt()
  seen = i
  $('fname').textContent = fresh
    ? L(`You found the ${SIGNS[i].n}!`, `找到${nameOf(i)}了！`)
    : L(`The ${SIGNS[i].n} again`, `又见到${nameOf(i)}`)
  $('fsub').textContent =
    found.size === 12
      ? L('All 12 found. \u606d\u559c\u53d1\u8d22!', '十二生肖到齐，恭喜发财！')
      : L(`${found.size} of 12 found`, `已找到 ${found.size}/12`)
  $('fsign').textContent = L(`${SIGNS[i].n} in 2027`, `2027 属${SIGNS[i].c}运程`)
  world.visit(i)
  sfx.squeak(i)
  if (fresh) sfx.chime()
  if (fresh && was === 11) world.party(8)
}
$('fsign').onclick = () => {
  world?.leave()
  showSign(seen)
}
$('fmore').onclick = () => world?.leave()
$('hunt').onclick = () => {
  if (found.size === 12) {
    world?.party(6)
    if (world?.flat) return say(L('All twelve found! 恭喜发财!', '十二生肖到齐，恭喜发财！'), 4000)
    return say(
      L(
        'All twelve found! Now tap the three goats and set them on fire.',
        '十二生肖到齐！现在点一点三只羊，让它们着火吧。',
      ),
      5200,
    )
  }
  do tip = (tip + 1) % 12
  while (found.has(tip))
  say(L(HINT, HINTZH)[tip], 5200)
}
drawHunt()
