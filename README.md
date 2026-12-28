# CNY Wishing Tree 羊年许愿树

A 3D Chinese New Year page for the Year of the Goat 2027. Write a wish on a red packet, tie it to a mandarin, and flick it up into the tree. Everyone who opens the link sees the same tree.

[![The wishing tree by the river](docs/images/tree.jpg)](https://cny2027.chuahzc.workers.dev/)

**[Try it](https://cny2027.chuahzc.workers.dev/)** | **[Make your own](#make-your-own)** | **[中文](#中文)**

It runs on Cloudflare's free plan. You don't need a domain, a server or any coding.

Inspired by [Little Lights](https://github.com/friedbeef1/christmas-globe), the Christmas snow globe by James Yeang. His idea of friends hanging wishes on a 3D tree got me thinking about a Chinese New Year version. Thank you, James.

<p align="center">
  <img src="docs/images/phone.jpg" width="24%" alt="The tree on a phone">
  <img src="docs/images/write.jpg" width="24%" alt="Writing a wish on a red packet">
  <img src="docs/images/hints.jpg" width="24%" alt="The list of hidden surprises">
  <img src="docs/images/forecast.jpg" width="24%" alt="The 2027 forecast in Chinese">
</p>

## What's inside

- **One shared tree.** Sixteen red packet designs, and it fills up with real wishes
- **Lion dance 高桩舞狮.** A lion peeps out every few seconds. Tap it in time, and it plays along high poles like a curious puppy, the way Malaysian lions do, then lights the firecrackers and shouts Huat ah!
- **12 zodiac animals** hiding by the river and in the tree, with hints if you're stuck
- **A hidden fight** with the Nian monster 年兽
- **A 2027 forecast** for each sign, with good months, careful months and notes by birth year (for fun only)
- **Greeting links.** Write a friend's name and your own message. They get a private red packet that opens, and it stays on their own tree
- English and Chinese, fireworks, music, and ink-wash mountains 水墨山水
- Works on phones, upright and sideways. If a phone can't run 3D, it shows a picture version, so everyone can still hang a wish

<p>
  <img src="docs/images/lion-leap.jpg" width="49%" alt="The lion leaping between high poles over the river">
  <img src="docs/images/lion-bow.jpg" width="49%" alt="The lion in a playful bow">
  <img src="docs/images/lion-crackers.jpg" width="49%" alt="The lion standing tall beside a burning string of firecrackers">
  <img src="docs/images/lion-huat.jpg" width="49%" alt="The lion on its poles under big gold letters saying Huat ah">
</p>

<details>
<summary>Spoiler: how to bring out the Nian</summary>

Find all 12 animals (tap one to zoom in, tap it again to make it hop, and tap anywhere else to go back out), then tap each of the three goats once so they catch fire. 三羊开泰! After that you can replay it from the light bulb button. It needs the 3D version.

<p>
  <img src="docs/images/nian.jpg" width="49%" alt="The Nian rises from the river">
  <img src="docs/images/beam.jpg" width="49%" alt="Three fire goats blast the Nian">
</p>
</details>

## Make your own

It takes about 10 minutes, all in your browser. You need a free GitHub account and a free Cloudflare account.

**1. Copy this project.** At the top of this page, press **Fork**, then **Create fork**.

**2. Choose your public name.** In the [Cloudflare dashboard](https://dash.cloudflare.com), open **Workers & Pages** and find **Your subdomain**. Everyone sees it in your address, like `cny2027.your-name.workers.dev`. Press **Change** if you want a different one.

**3. Connect them.** Press **Create application**, choose **GitHub**, sign in, and pick your copy.

**4. Fill in the settings.** The project name must be exactly this, or the build fails.

| Setting | What to put |
| --- | --- |
| Project name | `cny2027` |
| Build command | leave it empty |
| Deploy command | `npx wrangler deploy` |
| Path (or Root directory) | `cloudflare` |

Press **Deploy** and wait a minute or two.

**5. Set your password.** Open the new `cny2027` app, then **Settings**, **Variables and Secrets**, **Add**. Choose the type **Secret**, name it `KEEPER_PASSWORD`, and type a password of 12 characters or more that you don't use anywhere else. Press **Deploy**.

**6. Open your address** and hang a wish. Then open it on another phone. If you can see the wish there, you're done.

From now on, any change you save on GitHub goes live by itself in a minute or two. The wishes are kept.

Prefer typing commands? See [cloudflare/README.md](cloudflare/README.md).

### Put your own name on it

At the bottom, the page says who built it. Change it before you share your copy: open `cloudflare/public/index.html` on GitHub, press the pencil, search for `Built by`, and put in your own name and link. Do the same in `src/page.html`, so it stays if you rebuild the page. Please leave the "Inspired by" credit.

### Change the first wish and other settings

Open `cloudflare/src/settings.js` on GitHub and press the pencil. You can change the first wish, the blocked words, and whether you check each wish before it shows. The first wish is only used the very first time the page opens.

### Remove a bad wish

Add `#keeper` to the end of your address and type your password. A **Delete** button appears next to every wish, and **Delete all wishes** clears the whole tree. Press **Sign out** when you're done.

People can also edit or remove their own wish, from the same phone or computer they sent it from. Open **Read wishes**, or tap their red packet. If they clear their browser data or use a private window, only the keeper can remove it. Everyone else's open page updates by itself in about 20 seconds. Links, phone numbers and blocked words are refused automatically. If people start posting rubbish, set `checkFirst` to `true` in the settings, and every new wish waits for you.

### Send personal greetings

Press the small red packet button at the top right, type their name, yours and your message, and copy the link. They see a red packet with their name on it, and your message is on the note inside. The names and the message are only inside the link. They're never sent to the server.

Once opened, the red packet hangs on that person's own tree, in that browser only, so they can open it again. Nobody else sees it there. Anyone who has the link can open it, so send it only to them.

### Change the picture people see on WhatsApp

Replace `cloudflare/public/share.jpg` with your own picture, 1200 x 630.

### Show it at an event

Progress is kept in each visitor's own browser, so everyone starts at 0 of 12. If people share one screen, open it in a private window, and close that window after each round.

Wishes are public and shared by everyone. To clear your test wishes, or start fresh after an event, sign in with `#keeper` and press **Delete all wishes**. Only the first wish is left. **Save a copy** gives you a spreadsheet file first. Sign out before you hand the screen to anyone.

### If something goes wrong

| What you see | What to do |
| --- | --- |
| The build fails | Check the project name and the path in step 4. |
| The wishes can't load | Wait a minute and refresh. The free plan has a daily limit, which starts again at midnight UTC (8am in Malaysia). |
| Your password doesn't work | Do step 5 again. After 8 wrong tries, you're locked out for an hour. |
| The 3D doesn't show on one phone | Open your address with `?check=1` at the end. It shows a short report. |
| You want to try the 3D again | Open your address with `?3d=1` at the end. |

## Is it safe?

Your password is stored as a secret at Cloudflare. It's never in the page or in this project, so nobody can find it by viewing the source. **Don't write it in any file here.**

For each wish it saves the wish, the name, the design and the time. To stop spam it also keeps a scrambled form of the sender's IP address, cleared after an hour the next time someone writes. The animals each person finds are saved only on their own device. There are no accounts and no tracking. Everything comes from your own address except the fonts, which come from Google.

Everyone with the link can read the wishes, so don't put anything private in one. To keep a copy, open your address with `/api` at the end and save that page. It holds the newest 500.

## For developers

There's no framework. It's one page, plus a small Cloudflare Worker that keeps the wishes in a SQLite Durable Object.

```
src/          the source: scene, animals, lion, sound, wishes, forecast, Chinese text
build.py      joins src/ into cloudflare/public/index.html (Python 3 only)
cloudflare/   what goes online: the page, the Worker and the settings
docs/         the pictures on this page, and a redirect from the old address
```

```sh
python3 build.py                              # after changing anything in src/
cd cloudflare && npm install && npm run try   # try it on your own computer
```

| To change | Look in |
| --- | --- |
| The tree, river, mountains and camera | `src/world.js` |
| The zodiac animals and the Nian | `src/zoo.js` |
| The Nian fight | `src/epic.js` |
| The lion itself | `src/wushi.js` |
| The lion dance, shot by shot | `src/dance.js` |
| The peeping lion and the hints | `src/lion.js` |
| Red packet designs, and the note inside | `src/packets.js` |
| How a red packet opens | `src/note.js` |
| Forecast in English and in Chinese | `src/signs.js`, `src/detail.js`, `src/zh.js` |
| The picture version for phones without 3D | `src/flat.js` |
| Sound and music | `src/sfx.js`, and `cloudflare/public/bang.mp3` for the fireworks and firecrackers |
| Greeting links | `src/greet.js` |
| Saving, checking and removing wishes | `src/wall.js`, `cloudflare/src/worker.js` |

The forecast, the goats and the countdown are for 2027. For another year you'd need to rewrite those parts.

## Credits and licence

- Idea: [Little Lights](https://github.com/friedbeef1/christmas-globe) by James Yeang. This is a separate project and uses none of its code or pictures.
- Made by [chuahzc](https://github.com/chuahzc), built together with Claude, and shared with the BWAI community.
- Fonts, Three.js and forecast sources are in [NOTICE.md](NOTICE.md).

[MIT licence](LICENSE). Use it, change it, host it, share it. If you make one, I'd love to see it.

## 中文

一个 2027 羊年的 3D 新春许愿页面。把心愿写在红包上，绑上年柑，往上一甩挂到树上，有链接的人都看得到同一棵树。

- **高桩舞狮**：狮子每隔几秒探头出来，快手点它，就能看大马高桩舞狮、点鞭炮，發啊！
- **十二生肖**躲在河边和树上，全部找到后，再点一点三只羊，就能打年兽
- 2027 生肖运程（好玩而已）、十六款红包、烟花、音乐，还可以给朋友送私人红包，写上名字和你想说的话，只挂在对方自己的树上

**[打开看看](https://cny2027.chuahzc.workers.dev/?lang=zh)**

灵感来自 James Yeang 的 [Little Lights](https://github.com/friedbeef1/christmas-globe) 圣诞雪花球。

**自己做一个**（不用会写程序，不用买域名，用 Cloudflare 的免费方案，大约 10 分钟）

1. 在这个页面上方按 **Fork**，再按 **Create fork**，复制一份到你的 GitHub。
2. 打开 [Cloudflare](https://dash.cloudflare.com)，进入 **Workers & Pages**，看看 **Your subdomain**。这个名字会出现在你的网址里，不喜欢可以按 **Change** 更改。
3. 按 **Create application**，选 **GitHub**，登入后选你复制的那一份。
4. 填写设置：Project name 填 `cny2027`（一定要一样），Build command 留空，Deploy command 填 `npx wrangler deploy`，Path（或 Root directory）填 `cloudflare`。然后按 **Deploy**。
5. 打开新的 `cny2027`，进入 **Settings**、**Variables and Secrets**，按 **Add**。类型选 **Secret**，名字填 `KEEPER_PASSWORD`，再填上自己的密码，至少 12 个字。按 **Deploy**。
6. 打开你的网址挂一个心愿，再用另一台手机看看有没有出现。

页面最下面写着制作人的名字，分享之前记得换成你自己的：在 `cloudflare/public/index.html` 和 `src/page.html` 里找 `Built by`。

要删除不好的心愿，在网址后面加上 `#keeper`，输入密码就可以，也可以按 **删除全部心愿** 一次清空。用完记得登出。**密码只放在 Cloudflare，千万不要写进这里的任何文件。**

每个人都可以在自己的手机或电脑上修改或移除自己的心愿，其他人的页面大约 20 秒内会自动更新。
