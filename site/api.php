<?php
// Stores and serves the wishes. Settings are in config.php.
declare(strict_types=1);
ini_set('display_errors', '0');

const MAX_TEXT = 80;
const MAX_NAME = 24;
const SHOW = 500;

function out(array $data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

set_exception_handler(function (Throwable $e): void {
    error_log('cny: ' . $e->getMessage());
    out(['error' => 'The tree is busy. Try again in a minute.'], 500);
});

// Drop control, zero-width and text-direction characters, and squeeze spaces.
function clean($s): string {
    if (!is_string($s) || !preg_match('//u', $s)) return '';
    $s = preg_replace('/[\p{Cc}\p{Zl}\p{Zp}\x{200B}\x{200E}\x{200F}\x{202A}-\x{202E}\x{2066}-\x{2069}\x{FEFF}]/u', ' ', $s);
    return trim(preg_replace('/\s+/u', ' ', $s));
}
function length(string $s): int { return (int) preg_match_all('/./us', $s); }

function db(): PDO {
    if (!extension_loaded('pdo_sqlite')) out(['error' => 'The host needs the pdo_sqlite PHP extension switched on.'], 500);
    $dir = __DIR__ . '/data';
    $where = $dir . '/where.php';
    if (!is_dir($dir)) @mkdir($dir, 0755);
    // Keep the data folder closed to the web, even if its .htaccess was lost on the way (hidden files often are).
    if (!is_file($dir . '/.htaccess')) @file_put_contents($dir . '/.htaccess', "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n");
    if (!is_file($where)) {
        // First visit: pick a file name nobody can guess, and a secret for hashing.
        $made = ['file' => 'wishes-' . bin2hex(random_bytes(12)) . '.sqlite', 'secret' => bin2hex(random_bytes(32))];
        $tmp = $dir . '/' . bin2hex(random_bytes(6)) . '.tmp';
        if (@file_put_contents($tmp, '<?php return ' . var_export($made, true) . ';') === false) out(['error' => 'The data folder isn\'t writable. Set it to 755.'], 500);
        if (!@link($tmp, $where) && !is_file($where)) rename($tmp, $where);
        @unlink($tmp);
    }
    $cfg = require $where;
    $GLOBALS['secret'] = $cfg['secret'];
    $db = new PDO('sqlite:' . $dir . '/' . $cfg['file'], null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_TIMEOUT => 5]);
    $db->exec('CREATE TABLE IF NOT EXISTS wishes (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, name TEXT NOT NULL, at INTEGER NOT NULL, token TEXT NOT NULL)');
    $db->exec('CREATE TABLE IF NOT EXISTS hits (who TEXT NOT NULL, at INTEGER NOT NULL)');
    $db->exec('CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v INTEGER NOT NULL)');
    $have = array_column($db->query('PRAGMA table_info(wishes)')->fetchAll(), 'name');
    // shown: 1 = everyone sees it, 0 = waiting for the keeper. design: 0 to 15, or -1 if none was chosen.
    if (!in_array('shown', $have, true)) $db->exec('ALTER TABLE wishes ADD COLUMN shown INTEGER NOT NULL DEFAULT 1');
    if (!in_array('design', $have, true)) $db->exec('ALTER TABLE wishes ADD COLUMN design INTEGER NOT NULL DEFAULT -1');
    if (!$db->query("SELECT 1 FROM meta WHERE k = 'started'")->fetchColumn()) {
        // First visit: hang the opening wishes from config.php, unless the tree already has some.
        $db->exec('BEGIN IMMEDIATE');
        if (!$db->query("SELECT 1 FROM meta WHERE k = 'started'")->fetchColumn()) {
            $db->exec("INSERT INTO meta (k, v) VALUES ('started', 1)");
            if (!$db->query('SELECT 1 FROM wishes LIMIT 1')->fetchColumn()) {
                $add = $db->prepare('INSERT INTO wishes (text, name, at, token, shown, design) VALUES (?, ?, ?, ?, 1, ?)');
                foreach ((array) ($GLOBALS['config']['first_wishes'] ?? []) as $w) $add->execute([(string) $w['wish'], (string) $w['name'], (int) round(microtime(true) * 1000), '', (int) ($w['design'] ?? -1)]);
            }
        }
        $db->exec('COMMIT');
    }
    return $db;
}
function ask(PDO $db, string $sql, array $args = []): PDOStatement { $q = $db->prepare($sql); $q->execute($args); return $q; }

function meta(PDO $db, string $k): int { return (int) ask($db, 'SELECT v FROM meta WHERE k = ?', [$k])->fetchColumn(); }
function setMeta(PDO $db, string $k, int $v): void { ask($db, 'INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)', [$k, $v]); }
function rows(PDO $db, int $shown, int $most = SHOW): array {
    return array_map(fn($r) => ['id' => (int) $r['id'], 'text' => $r['text'], 'name' => $r['name'], 'at' => (int) $r['at'], 'design' => (int) $r['design']], ask($db, 'SELECT id, text, name, at, design FROM wishes WHERE shown = ' . $shown . ' ORDER BY id DESC LIMIT ' . $most)->fetchAll());
}
function total(PDO $db): int { return (int) ask($db, 'SELECT COUNT(*) FROM wishes WHERE shown = 1')->fetchColumn(); }

// Rude words: Latin words match whole words, also with look-alike digits. Chinese matches anywhere.
function rude(string $all, array $words): bool {
    $plain = strtr(strtolower($all), ['0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '7' => 't', '@' => 'a', '$' => 's', '!' => 'i']);
    $joined = preg_replace('/(?<=\b\p{L})[\s.*_-]+(?=\p{L}\b)/u', '', $plain);
    foreach ($words as $w) {
        $w = trim((string) $w);
        if ($w === '') continue;
        if (preg_match('/\p{Han}/u', $w)) { if (strpos(preg_replace('/\s+/u', '', $all), $w) !== false) return true; continue; }
        $re = '/(?<![\p{L}\p{N}])' . preg_quote(strtolower($w), '/') . '(?![\p{L}\p{N}])/iu';
        if (preg_match($re, $all) || preg_match($re, $plain) || preg_match($re, (string) $joined)) return true;
    }
    return false;
}

if (!is_file(__DIR__ . '/config.php')) out(['error' => 'Settings are missing. Copy config.sample.php to config.php and set your password in it.'], 500);
$config = require __DIR__ . '/config.php';
$check = (bool) ($config['check_first'] ?? false);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $db = db();
    $version = meta($db, 'rev') . '-' . total($db);
    $out = ['check' => $check];
    if (preg_match('/^\d{1,12}(,\d{1,12}){0,59}$/', (string) ($_GET['mine'] ?? ''))) {
        // Tell a sender which of their waiting wishes no longer exist.
        $mine = array_map('intval', explode(',', $_GET['mine']));
        $there = array_map('intval', ask($db, 'SELECT id FROM wishes WHERE id IN (' . implode(',', $mine) . ')')->fetchAll(PDO::FETCH_COLUMN));
        $out['gone'] = array_values(array_diff($mine, $there));
    }
    if (($_GET['v'] ?? '') === $version) out($out + ['same' => true]);
    out($out + ['wishes' => rows($db, 1), 'total' => total($db), 'version' => $version]);
}
if ($method !== 'POST') out(['error' => 'Not allowed.'], 405);

// Only the page on this same site may write.
$from = parse_url($_SERVER['HTTP_ORIGIN'] ?? '');
$origin = strtolower(($from['host'] ?? '') . (isset($from['port']) ? ':' . $from['port'] : ''));
if ($origin === '' || $origin !== strtolower($_SERVER['HTTP_HOST'] ?? '')) out(['error' => 'Not allowed.'], 403);
if (strpos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) out(['error' => 'Not allowed.'], 415);
$raw = (string) file_get_contents('php://input', false, null, 0, 4001);
if (strlen($raw) > 4000) out(['error' => 'That wish is too long.'], 413);
$in = json_decode($raw, true);
if (!is_array($in)) out(['error' => 'That didn\'t arrive properly. Try again.'], 400);

$db = db();
$now = (int) round(microtime(true) * 1000);
$who = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $GLOBALS['secret']);
$key = (string) ($config['password'] ?? $config['keeper_key'] ?? '');
$guess = is_string($in['keeper'] ?? null) ? $in['keeper'] : '';
$keeper = false;
if ($guess !== '') {
    // Eight wrong passwords from one address, and it is locked out until an hour has passed.
    $bad = 'bad:' . $who;
    if ((int) ask($db, 'SELECT COUNT(*) FROM hits WHERE who = ? AND at > ?', [$bad, $now - 3600000])->fetchColumn() >= 8) out(['error' => 'Too many wrong passwords. Try again in an hour.'], 429);
    $keeper = strlen($key) >= 12 && hash_equals(hash('sha256', $key), hash('sha256', $guess));
    if (!$keeper) ask($db, 'INSERT INTO hits (who, at) VALUES (?, ?)', [$bad, $now]);
}
if (!$keeper) {
    $db->exec('BEGIN IMMEDIATE');
    ask($db, 'DELETE FROM hits WHERE at < ?', [$now - 3600000]);
    $recent = (int) ask($db, 'SELECT COUNT(*) FROM hits WHERE who = ? AND at > ?', [$who, $now - 60000])->fetchColumn();
    if ($recent < 12) ask($db, 'INSERT INTO hits (who, at) VALUES (?, ?)', [$who, $now]);
    $db->exec('COMMIT');
    if ($recent >= 12) out(['error' => 'Too many at once. Wait a minute, then try again.'], 429);
}

switch ($in['do'] ?? '') {
    case 'add':
        $text = clean($in['text'] ?? ''); $name = clean($in['name'] ?? ''); $all = $text . ' ' . $name;
        if ($text === '') out(['error' => 'Write a wish first.'], 400);
        if ($name === '') out(['error' => 'Add your name, so it isn\'t anonymous.'], 400);
        $design = is_int($in['design'] ?? null) && $in['design'] >= 0 && $in['design'] < 16 ? $in['design'] : -1;
        if (length($text) > MAX_TEXT || length($name) > MAX_NAME) out(['error' => 'That wish is too long.'], 400);
        if (preg_match('~https?:|www\.|[a-z0-9-]\.(com|net|org|xyz|app|shop|biz)\b|[a-z0-9-]\.[a-z]{2,6}/~i', $all)) out(['error' => 'Leave out links.'], 400);
        if (preg_match('/(\d[\s().+-]*){7,}/', $all)) out(['error' => 'Leave out phone and ID numbers. Everyone can read this.'], 400);
        $words = (array) ($config['blocked_words'] ?? []);
        if (rude($text, $words) || rude($name, $words)) out(['error' => 'Let\'s keep the wishes kind. Try different words.'], 400);
        $db->exec('BEGIN IMMEDIATE');
        $fail = null;
        if ((int) ask($db, 'SELECT COUNT(*) FROM wishes')->fetchColumn() >= (int) $config['most_wishes']) $fail = ['The tree is full.', 507];
        elseif ((int) ask($db, 'SELECT COUNT(*) FROM wishes WHERE at > ?', [$now - 86400000])->fetchColumn() >= (int) $config['wishes_a_day']) $fail = ['The tree is full for today. Try again tomorrow.', 429];
        elseif (ask($db, 'SELECT 1 FROM wishes WHERE text = ? AND name = ? AND at > ?', [$text, $name, $now - 600000])->fetchColumn()) $fail = ['That wish is already on the tree.', 409];
        if ($fail) { $db->exec('ROLLBACK'); out(['error' => $fail[0]], $fail[1]); }
        $token = bin2hex(random_bytes(16));
        ask($db, 'INSERT INTO wishes (text, name, at, token, shown, design) VALUES (?, ?, ?, ?, ?, ?)', [$text, $name, $now, hash('sha256', $token), $check ? 0 : 1, $design]);
        $id = (int) $db->lastInsertId();
        if (!$check) setMeta($db, 'rev', meta($db, 'rev') + 1);
        $mail = ($config['tell_me_at'] ?? '') !== '' && $now - meta($db, 'mailed') > 1800000;
        if ($mail) setMeta($db, 'mailed', $now);
        $db->exec('COMMIT');
        if ($mail) @mail((string) $config['tell_me_at'], $check ? 'New wishes are waiting on the tree' : 'New wishes on the tree', "Open this page to check them:\n\nhttps://" . $_SERVER['HTTP_HOST'] . str_replace('api.php', '', strtok($_SERVER['REQUEST_URI'], '?')) . "#keeper\n");
        out(['wish' => ['id' => $id, 'text' => $text, 'name' => $name, 'at' => $now, 'design' => $design], 'waiting' => $check, 'token' => $token], 201);

    case 'queue':
        if (!$keeper) out(['error' => 'Not allowed.'], 403);
        out(['waiting' => rows($db, 0), 'wishes' => rows($db, 1, 5000), 'total' => total($db)]);

    case 'approve':
    case 'remove':
        $ids = array_slice(array_values(array_filter((array) ($in['ids'] ?? []), 'is_int')), 0, 500);
        if (!$ids) out(['error' => 'Nothing was chosen.'], 400);
        if (!$keeper) {
            // Anyone may remove their own wish, with the code their device was given when they sent it.
            $token = is_string($in['token'] ?? null) ? $in['token'] : '';
            $saved = count($ids) === 1 && $in['do'] === 'remove' ? (string) ask($db, 'SELECT token FROM wishes WHERE id = ?', $ids)->fetchColumn() : '';
            if ($token === '' || $saved === '' || !hash_equals($saved, hash('sha256', $token))) out(['error' => 'Only the keeper can do that.'], 403);
        }
        $list = implode(',', $ids);
        $db->exec('BEGIN IMMEDIATE');
        $db->exec($in['do'] === 'approve' ? "UPDATE wishes SET shown = 1 WHERE id IN ($list)" : "DELETE FROM wishes WHERE id IN ($list)");
        setMeta($db, 'rev', meta($db, 'rev') + 1);
        $db->exec('COMMIT');
        out(['ok' => true]);

    case 'keeper':
        out($keeper ? ['ok' => true] : ['error' => 'Wrong password.'], $keeper ? 200 : 403);
}
out(['error' => 'Not found.'], 404);
