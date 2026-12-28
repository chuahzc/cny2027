// Change these, then run "npm run go-live" again.
// Your password does NOT go here. Set it with "npm run set-password".
export default {
  // false: a new wish shows to everyone straight away.
  // true:  a new wish waits until you allow it. Turn this on if people start posting rubbish.
  checkFirst: false,

  // The wishes already on the tree when it opens. Edit them BEFORE you go live.
  // Up to 80 characters each. Designs: 0 Fortune, 1 Gold, 2 Blossom, 3 Goat,
  // 4 Mandarin, 5 Koi, 6 Fireworks, 7 Cloud, 8 Peony, 9 Peaches, 10 Moon, 11 Ingots,
  // 12 Bamboo, 13 Magpies, 14 Sailing, 15 Firecrackers.
  firstWishes: [{ name: 'Wishing Tree', design: 3, wish: 'Good health, good friends, and more dinners together this year.' }],

  // Words that are refused straight away. Add or take out any you like.
  blockedWords: [
    'fuck', 'fucker', 'fucking', 'fucked', 'shit', 'bullshit', 'bitch', 'bastard', 'asshole', 'cunt', 'dick', 'pussy', 'whore', 'slut', 'rape', 'porn', 'sex',
    'pukimak', 'puki', 'sial', 'celaka', 'lancau', 'lanjiao', 'kontol', 'pantat', 'butoh', 'haram jadah', 'anak haram', 'sundal', 'bodoh', 'keling',
    'sohai', 'diu', 'cibai', 'chibai', 'kanina',
    '操你', '他妈的', '傻逼', '妈逼', '屌', '鸡巴', '死全家', '去死', '王八蛋', '婊子', '贱人',
  ],

  wishesADay: 400,
  mostWishes: 5000,
}
