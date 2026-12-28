# CNY Wishing Tree 羊年许愿树

A 3D Chinese New Year page for the Year of the Goat 2027. Write a wish on a red packet, tie it to a mandarin, and flick it up into the tree. Everyone who opens the link can read the wishes.

[![The wishing tree by the river](docs/images/tree.jpg)](https://chuahzc.github.io/cny2027/)

**[Try it](https://chuahzc.github.io/cny2027/)** | **[Make your own](#make-your-own)** | **[中文](#中文)**

Inspired by [Little Lights](https://github.com/friedbeef1/christmas-globe), the Christmas snow globe by James Yeang. His idea of friends hanging wishes on a 3D tree got me thinking about a Chinese New Year version. Thank you, James.

<p align="center">
  <img src="docs/images/phone.jpg" width="31%" alt="The tree on a phone">
  <img src="docs/images/write.jpg" width="31%" alt="Writing a wish on a red packet">
  <img src="docs/images/forecast.jpg" width="31%" alt="The 2027 forecast in Chinese">
</p>

## What's inside

- Sixteen red packet designs, and a tree that fills up with real wishes
- 12 zodiac animals hiding around the scene, with hints if you're stuck
- A 2027 forecast for each sign, with good months, careful months and notes by birth year (for fun only)
- English and Chinese, fireworks, music, and ink-wash mountains 水墨山水
- Greeting links: type a friend's name, and they open a red packet with their name on it
- A lion dance 舞狮: catch the lion when it peeps out, and it dances on high poles 高桩 the Malaysian way, lights the firecrackers and shouts Huat ah!
- One hidden scene. The light bulb button says how to reach it
- A picture version for phones that can't run 3D, so everyone can still hang a wish

<details>
<summary>Spoiler: the hidden scene</summary>

Find all 12 animals, then tap each of the three goats once so they catch fire. 三羊开泰!

<p>
  <img src="docs/images/nian.jpg" width="49%" alt="The Nian rises from the river">
  <img src="docs/images/beam.jpg" width="49%" alt="Three fire goats blast the Nian">
</p>
</details>

## Make your own

You don't need to know how to code. There are two ways, and both let everyone share one tree:

- **No website or domain?** Use Cloudflare's free plan. You do it all in the browser, and the steps are in [cloudflare/README.txt](cloudflare/README.txt).
- **Already have web hosting with cPanel?** Follow the steps below. It takes about 10 minutes, with no commands to type.

**1. Download it.** On this page, press the green **Code** button, then **Download ZIP**. Open the zip on your computer. You only need the folder called `site`.

**2. Rename the folder.** Change `site` to the name you want in your address. For example, `cny` gives you `your-site.com/cny/`.

**3. Upload it.** Zip that folder. In cPanel, open **File Manager**, go to `public_html`, press **Upload**, and choose your zip. Then right-click it and choose **Extract**. Delete the zip after that.

**4. Make your settings file.** Open the folder in File Manager. Right-click `config.sample.php`, choose **Copy**, and name the copy `config.php`.

**5. Set your password.** Right-click `config.php` and choose **Edit**. Find this line:

```php
'password' => '',
```

Put your own password between the last two quotes. Use 12 characters or more, one you don't use anywhere else, and leave out `'` and `\`.

**6. Write the first wish.** In the same file, under `first_wishes`, change the name and the wish to your own. Save.

**7. Open your page** and hang a wish. Then open the same address on another phone. If you can see the wish there, you're done.

### If something goes wrong

| What you see | What to do |
| --- | --- |
| "The wishes can't load right now" | Open `your-site.com/cny/api.php`. It tells you what's wrong. |
| "Settings are missing" | Do step 4 again. The file must be called exactly `config.php`. |
| "needs the pdo_sqlite PHP extension" | cPanel, **Select PHP Version**, **Extensions**, tick `pdo_sqlite`. |
| "The data folder isn't writable" | Right-click the `data` folder, **Change Permissions**, set it to 755. |
| A blank or broken page | Check that PHP is version 7.4 or newer. |
| The 3D doesn't show on one phone | Open your page with `?check=1` at the end. It shows a short report. |

### Remove a bad wish

Add `#keeper` to the end of your page's address, and type your password. A **Delete** button appears next to every wish. Close the tab when you're done.

People can also remove their own wish, from the same phone or computer they sent it from. Links, phone numbers and the rude words listed in `config.php` are refused automatically. If people start posting rubbish, set `check_first` to `true` and every new wish waits for you to approve it.

### Send personal greetings

Press the small red packet button at the top right, type their name and yours, and copy the link. Whoever opens it sees a red packet with their name on it first, then the tree. The names are only inside the link. They're never sent to your server or saved.

### Change the picture people see on WhatsApp

When you share your link, it shows a picture and a title. To use your own picture, replace `share.jpg` (1200 x 630). The address fills itself in.

## Keep your password safe

Your password is only in `config.php` on your own hosting. It's never in the page, so nobody can find it by viewing the source, and it's not in this repository.

- **Never upload `config.php` to GitHub**, and don't send it to anyone. The `.gitignore` file here already leaves it out if you use git. If you upload by dragging files in the browser, check for yourself that it isn't there.
- After you set it up, open `your-site.com/cny/config.php`. You should see "Forbidden" or an empty page. If you see your settings, take the folder down and ask your host for help.
- After 8 wrong passwords, that visitor is locked out for an hour. That includes you.
- If you think someone knows it, change it in `config.php`. The old one stops working straight away.

## Just want to show it? Use GitHub Pages

The `docs` folder is a preview that needs no server. Copy this repository with **Fork**, then open **Settings**, **Pages**, choose the `main` branch and the `/docs` folder, and save. Everything works except sharing: wishes stay on each visitor's own device.

## For developers

No framework and no packages to install. One page, and a small server: PHP with SQLite, or a Cloudflare Worker with a SQLite Durable Object.

```
src/        the source: scene, animals, sound, wishes, forecast, Chinese text
build.py    joins src/ into one page (Python 3 only)
site/       what you upload to a PHP host
cloudflare/ the same page for Cloudflare Workers
docs/       the preview for GitHub Pages
```

```sh
python3 build.py                                # makes site/index.html and docs/index.html
cp site/config.sample.php site/config.php       # then set a password
php -S localhost:8000 -t site                   # try it at http://localhost:8000
```

| To change | Look in |
| --- | --- |
| The tree, river, mountains and camera | `src/world.js` |
| The animals and the Nian | `src/zoo.js` |
| The lion dance | `src/lion.js`, with the lion's poses in `lion.webp` |
| Your name at the bottom of the page | `src/page.html`, look for "Built by" |
| The hidden scene | `src/epic.js` |
| Red packet designs | `src/packets.js` |
| Forecast in English and in Chinese | `src/signs.js`, `src/detail.js`, `src/zh.js` |
| The picture version for phones without 3D | `src/flat.js` |
| Sound and music, all made in the browser | `src/sfx.js` |
| Greeting links | `src/greet.js` |
| Saving, checking and removing wishes | `src/wall.js`, `site/api.php`, `cloudflare/src/worker.js` |

The PHP version needs Apache or LiteSpeed for the `.htaccess` rules. On nginx, block the `data` folder and `config.php` yourself.

The forecast, the goats and the countdown are for 2027. For another year you'd need to rewrite those parts.

## What it stores

The wish, the name, the design and the time, in one small file in the `data` folder on your own hosting. To stop spam it also keeps a scrambled form of the sender's IP address, which is cleared an hour later, the next time someone writes. No accounts, no cookies, no tracking. Everything comes from your own site, except the fonts, which come from Google. Everyone with the link can read the wishes, so don't put anything private in one.

## Credits and licence

- Idea: [Little Lights](https://github.com/friedbeef1/christmas-globe) by James Yeang. This is a separate project and uses none of its code or pictures.
- Made by [chuahzc](https://github.com/chuahzc), built together with Claude, and shared with the BWAI community.
- Fonts, Three.js and forecast sources are in [NOTICE.md](NOTICE.md).

[MIT licence](LICENSE). Use it, change it, host it, share it. If you make one, I'd love to see it.

## 中文

一个 2027 羊年的 3D 新春许愿页面。把心愿写在红包上，绑上年柑，往上一甩挂到树上，有链接的人都看得到。还可以找出躲起来的 12 生肖，看看今年的运程。

灵感来自 James Yeang 的 [Little Lights](https://github.com/friedbeef1/christmas-globe) 圣诞雪花球。

**自己做一个**（不用会写程序，要有 cPanel 的网站空间。没有网站或域名的话，可以用免费的 Cloudflare，看 [cloudflare/README.txt](cloudflare/README.txt)）

1. 按绿色的 **Code**，再按 **Download ZIP**，解压后只需要 `site` 这个文件夹。
2. 把 `site` 改成你要的名字，例如 `cny`，压缩成 zip。
3. 在 cPanel 的 **File Manager** 里，把 zip 上传到 `public_html`，再按 **Extract** 解压。
4. 把 `config.sample.php` 复制一份，取名 `config.php`。
5. 编辑 `config.php`，在 `'password' => ''` 的两个引号中间填上自己的密码，至少 12 个字。
6. 在 `first_wishes` 写上你的第一个心愿，保存。
7. 打开网页挂一个心愿，再用另一台手机看看有没有出现。

想送祝福，按右上角的小红包按钮，写上对方的名字，再把链接发给他。

要删除不好的心愿，在网址后面加上 `#keeper`，输入密码就可以。**`config.php` 里有你的密码，千万不要上传到 GitHub，也不要传给别人。**
