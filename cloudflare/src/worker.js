// Serves the page, and keeps everyone's wishes in one small database (a SQLite Durable Object).
import { DurableObject } from 'cloudflare:workers'
import settings from './settings.js'

const MAX_TEXT = 80
const MAX_NAME = 24
const SHOW = 500
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const CSP =
  "default-src 'none'; script-src 'unsafe-inline' 'self'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"

const reply = (data, status = 200) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' } })
const no = (error, status) => reply({ error }, status)

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api') {
      try {
        // one tree for everyone, kept near Malaysia
        return await env.TREE.get(env.TREE.idFromName('tree'), { locationHint: 'apac' }).fetch(request)
      } catch (e) {
        console.error(e)
        return no('The tree is busy. Try again in a minute.', 500)
      }
    }
    const file = await env.ASSETS.fetch(request)
    if (!(file.headers.get('Content-Type') || '').startsWith('text/html')) return file
    const headers = new Headers(file.headers)
    headers.set('Content-Security-Policy', CSP)
    headers.set('Cache-Control', 'no-cache')
    headers.set('X-Content-Type-Options', 'nosniff')
    headers.set('Referrer-Policy', 'no-referrer')
    if (!file.body) return new Response(null, { status: file.status, headers })
    // the picture and title in WhatsApp need the full address
    const page = (await file.text()).replaceAll('https://example.com/cny/', url.origin + '/')
    headers.delete('Content-Length')
    return new Response(page, { status: file.status, headers })
  },
}

/* ---------- checking a wish ---------- */
// Drop control, zero-width and text-direction characters, and squeeze spaces.
const clean = (s) =>
  typeof s === 'string' && s.isWellFormed()
    ? s
        .replace(/[\p{Cc}\p{Zl}\p{Zp}\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/gu, ' ')
        .replace(/\s+/gu, ' ')
        .trim()
    : ''
const length = (s) => [...s].length

// Rude words: Latin words match whole words, also with look-alike digits. Chinese matches anywhere.
const LOOKS = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' }
function rude(all) {
  const plain = all.toLowerCase().replace(/[013457@$!]/g, (c) => LOOKS[c])
  const joined = plain.replace(/(?<=(?<![\p{L}\p{N}_])\p{L})[\s.*_-]+(?=\p{L}(?![\p{L}\p{N}_]))/gu, '')
  return settings.blockedWords.some((word) => {
    const w = word.trim()
    if (!w) return false
    if (/\p{Script=Han}/u.test(w)) return all.replace(/\s+/gu, '').includes(w)
    const re = new RegExp(`(?<![\\p{L}\\p{N}])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'iu')
    return re.test(all) || re.test(plain) || re.test(joined)
  })
}
function problem(text, name) {
  const all = text + ' ' + name
  if (!text) return 'Write a wish first.'
  if (!name) return "Add your name, so it isn't anonymous."
  if (length(text) > MAX_TEXT || length(name) > MAX_NAME) return 'That wish is too long.'
  if (/https?:|www\.|[a-z0-9-]\.(com|net|org|xyz|app|shop|biz)\b|[a-z0-9-]\.[a-z]{2,6}\//i.test(all)) return 'Leave out links.'
  if (/(\d[\s().+-]*){7,}/.test(all)) return 'Leave out phone and ID numbers. Everyone can read this.'
  if (rude(text) || rude(name)) return "Let's keep the wishes kind. Try different words."
  return ''
}

/* ---------- secrets ---------- */
const bytes = (s) => new TextEncoder().encode(s)
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')
const sha = (s) => crypto.subtle.digest('SHA-256', bytes(s))
const random = (n) => hex(crypto.getRandomValues(new Uint8Array(n)))
// A home connection can use any address inside its IPv6 block, so count the whole block as one visitor.
function visitor(request) {
  const ip = request.headers.get('CF-Connecting-IP') || ''
  if (!ip.includes(':')) return ip
  const [a, b] = ip.split('::')
  const left = a ? a.split(':') : []
  const right = b ? b.split(':') : []
  const full = b === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right]
  return full.slice(0, 4).map((x) => parseInt(x, 16).toString(16)).join(':')
}

/* ---------- the tree ---------- */
export class Tree extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.sql = ctx.storage.sql
    ctx.storage.transactionSync(() => {
      this.sql.exec(`
        CREATE TABLE IF NOT EXISTS wishes (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, name TEXT NOT NULL, at INTEGER NOT NULL, token TEXT NOT NULL, shown INTEGER NOT NULL, design INTEGER NOT NULL);
        CREATE INDEX IF NOT EXISTS wishes_at ON wishes (at);
        CREATE TABLE IF NOT EXISTS hits (who TEXT NOT NULL, at INTEGER NOT NULL);
        CREATE INDEX IF NOT EXISTS hits_who ON hits (who, at);
        CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT NOT NULL);`)
      if (this.meta('secret')) return
      this.setMeta('secret', random(32))
      this.setMeta('rev', 0)
      this.plant()
    })
    this.count()
  }

  meta(k) {
    return this.sql.exec('SELECT v FROM meta WHERE k = ?', k).toArray()[0]?.v
  }
  setMeta(k, v) {
    this.sql.exec('INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)', k, String(v))
  }
  rows(shown, most = SHOW) {
    return this.sql.exec('SELECT id, text, name, at, design FROM wishes WHERE shown = ? ORDER BY id DESC LIMIT ?', shown, most).toArray()
  }
  // Hang the wishes from settings.js: on the first day, and after the keeper clears the tree.
  plant() {
    for (const w of settings.firstWishes) this.sql.exec("INSERT INTO wishes (text, name, at, token, shown, design) VALUES (?, ?, ?, '', 1, ?)", w.wish, w.name, Date.now(), w.design ?? -1)
  }
  // Kept in memory, so a visitor who is only checking for news doesn't read the database.
  count() {
    const n = this.sql.exec('SELECT COUNT(*) AS everything, COALESCE(SUM(shown), 0) AS shown FROM wishes').one()
    this.total = n.shown
    this.everything = n.everything
    this.version = this.meta('rev') + '-' + n.shown
    this.list = null
  }
  changed() {
    this.setMeta('rev', Number(this.meta('rev')) + 1)
  }

  async fetch(request) {
    if (request.method === 'GET') return this.read(new URL(request.url).searchParams)
    if (request.method !== 'POST') return no('Not allowed.', 405)
    // Only the page on this same site may write.
    if (request.headers.get('Origin') !== new URL(request.url).origin) return no('Not allowed.', 403)
    if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return no('Not allowed.', 415)
    if (Number(request.headers.get('Content-Length')) > 4000) return no('That wish is too long.', 413)
    let input
    try {
      const raw = await request.text()
      if (raw.length > 4000) return no('That wish is too long.', 413)
      input = JSON.parse(raw)
    } catch {}
    if (!input || typeof input !== 'object' || Array.isArray(input)) return no("That didn't arrive properly. Try again.", 400)

    // Work out every hash first. After this nothing waits, so two requests can't get in each other's way.
    const text = (x) => (typeof x === 'string' ? x : '')
    const key = await crypto.subtle.importKey('raw', bytes(this.meta('secret')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
    const who = hex(await crypto.subtle.sign('HMAC', key, bytes(visitor(request))))
    const password = text(this.env.KEEPER_PASSWORD).trim()
    const guess = text(input.keeper)
    const right = password.length >= 12 && guess !== '' && crypto.subtle.timingSafeEqual(await sha(password), await sha(guess))
    const code = text(input.token) && hex(await sha(input.token))
    const newCode = random(16)
    const newCodeHash = hex(await sha(newCode))
    return this.ctx.storage.transactionSync(() => this.write(input, { who, guess, right, code, newCode, newCodeHash }))
  }

  read(q) {
    const out = { check: settings.checkFirst }
    const mine = q.get('mine') || ''
    if (/^\d{1,12}(,\d{1,12}){0,59}$/.test(mine)) {
      // Tell a sender which of their waiting wishes no longer exist.
      const ids = mine.split(',').map(Number)
      const there = new Set(this.sql.exec(`SELECT id FROM wishes WHERE id IN (${ids.join(',')})`).toArray().map((r) => r.id))
      out.gone = ids.filter((id) => !there.has(id))
    }
    if (q.get('v') === this.version) return reply({ ...out, same: true })
    this.list ??= this.rows(1)
    return reply({ ...out, wishes: this.list, total: this.total, version: this.version })
  }

  write(input, { who, guess, right, code, newCode, newCodeHash }) {
    const now = Date.now()
    const hits = (w, since) => this.sql.exec('SELECT COUNT(*) AS n FROM hits WHERE who = ? AND at > ?', w, now - since).one().n
    const hit = (w) => this.sql.exec('INSERT INTO hits (who, at) VALUES (?, ?)', w, now)
    if (guess) {
      // Eight wrong passwords from one address, and it is locked out until an hour has passed.
      if (hits('bad:' + who, HOUR) >= 8) return no('Too many wrong passwords. Try again in an hour.', 429)
      if (!right) hit('bad:' + who)
    }
    if (!right) {
      this.sql.exec('DELETE FROM hits WHERE at < ?', now - HOUR)
      if (hits(who, MINUTE) >= 12) return no('Too many at once. Wait a minute, then try again.', 429)
      hit(who)
    }

    if (input.do === 'keeper') return right ? reply({ ok: true }) : no('Wrong password.', 403)

    if (input.do === 'queue') return right ? reply({ waiting: this.rows(0), wishes: this.rows(1, 5000), total: this.total }) : no('Not allowed.', 403)

    if (input.do === 'clear') {
      if (!right) return no('Only the keeper can do that.', 403)
      this.sql.exec('DELETE FROM wishes')
      this.plant()
      this.changed()
      this.count()
      return reply({ ok: true })
    }

    if (input.do === 'add') {
      const text = clean(input.text)
      const name = clean(input.name)
      const design = Number.isInteger(input.design) && input.design >= 0 && input.design < 16 ? input.design : -1
      const bad = problem(text, name)
      if (bad) return no(bad, 400)
      if (this.everything >= settings.mostWishes) return no('The tree is full.', 507)
      if (this.sql.exec('SELECT COUNT(*) AS n FROM wishes WHERE at > ?', now - DAY).one().n >= settings.wishesADay) return no('The tree is full for today. Try again tomorrow.', 429)
      if (this.sql.exec('SELECT 1 FROM wishes WHERE at > ? AND text = ? AND name = ?', now - 10 * MINUTE, text, name).toArray().length) return no('That wish is already on the tree.', 409)
      const shown = settings.checkFirst ? 0 : 1
      const { id } = this.sql.exec('INSERT INTO wishes (text, name, at, token, shown, design) VALUES (?, ?, ?, ?, ?, ?) RETURNING id', text, name, now, newCodeHash, shown, design).one()
      if (shown) this.changed()
      this.count()
      return reply({ wish: { id, text, name, at: now, design }, waiting: !shown, token: newCode }, 201)
    }

    if (input.do === 'edit') {
      // Only the device that sent a wish holds its code. Even the keeper can't put words in someone else's wish.
      const old = Number.isSafeInteger(input.id) ? this.sql.exec('SELECT token, at, design FROM wishes WHERE id = ?', input.id).toArray()[0] : null
      if (!old) return no('That wish is no longer on the tree.', 404)
      if (!code || !old.token || code !== old.token) return no('Only the person who sent it can edit it.', 403)
      const text = clean(input.text)
      const name = clean(input.name)
      const design = Number.isInteger(input.design) && input.design >= 0 && input.design < 16 ? input.design : old.design
      const bad = problem(text, name)
      if (bad) return no(bad, 400)
      // With checkFirst on, new words wait for the keeper again.
      const shown = settings.checkFirst ? 0 : 1
      this.sql.exec('UPDATE wishes SET text = ?, name = ?, design = ?, shown = ? WHERE id = ?', text, name, design, shown, input.id)
      this.changed()
      this.count()
      return reply({ wish: { id: input.id, text, name, at: old.at, design }, waiting: !shown })
    }

    if (input.do === 'approve' || input.do === 'remove') {
      const ids = (Array.isArray(input.ids) ? input.ids : []).filter(Number.isSafeInteger).slice(0, 500)
      if (!ids.length) return no('Nothing was chosen.', 400)
      if (!right) {
        // Anyone may remove their own wish, with the code their device was given when they sent it.
        const saved = ids.length === 1 && input.do === 'remove' ? this.sql.exec('SELECT token FROM wishes WHERE id = ?', ids[0]).toArray()[0]?.token : ''
        if (!code || !saved || code !== saved) return no('Only the keeper can do that.', 403)
      }
      const list = ids.join(',')
      this.sql.exec(input.do === 'approve' ? `UPDATE wishes SET shown = 1 WHERE id IN (${list})` : `DELETE FROM wishes WHERE id IN (${list})`)
      this.changed()
      this.count()
      return reply({ ok: true })
    }
    return no('Not found.', 404)
  }
}
