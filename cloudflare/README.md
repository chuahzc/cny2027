# Putting it online with commands

Most people don't need this page. The [main guide](../README.md#make-your-own) does everything in the browser. Use this one if you like working in a terminal.

You need a free [Cloudflare account](https://dash.cloudflare.com/sign-up) and [Node.js](https://nodejs.org) 22.19 or newer. Open this `cloudflare` folder in Terminal (Mac) or PowerShell (Windows), then run these one at a time:

```sh
npm install
npx wrangler login       # opens your browser. Press Allow
npm run go-live          # prints your address
npm run set-password     # the password for removing wishes, 12 characters or more
```

To try it on your own computer first, run `npm run try`.

| In this folder | What it is |
| --- | --- |
| `src/settings.js` | the first wish, blocked words, and whether you check wishes first |
| `src/worker.js` | saves, checks and removes the wishes |
| `public/` | the page, the 3D library and the pictures |
| `wrangler.jsonc` | the app's name and setup for Cloudflare |

Don't change `name` in `wrangler.jsonc` once you're live. That starts a new, empty tree.
