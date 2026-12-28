<?php
// Sends index.html, with this site's own address filled in for the WhatsApp and Facebook preview.
declare(strict_types=1);
$file = __DIR__ . '/index.html';
$host = (string) ($_SERVER['HTTP_HOST'] ?? '');
if (!preg_match('/^[a-z0-9.-]+(:\d+)?$/i', $host)) $host = 'localhost';
$local = (bool) preg_match('/^(localhost|127\.)/', $host);
$folder = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');
$url = ($local ? 'http://' : 'https://') . $host . implode('/', array_map('rawurlencode', explode('/', rawurldecode($folder)))) . '/';
$tag = '"' . md5($url . filemtime($file) . filesize($file)) . '"';

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');
header('Vary: Host', false);
header('ETag: ' . $tag);
header("Content-Security-Policy: default-src 'none'; script-src 'unsafe-inline' https://cdn.jsdelivr.net/npm/three@0.180.0/; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://cdn.jsdelivr.net; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
if (str_replace(['W/', '-gzip', '-br'], '', (string) ($_SERVER['HTTP_IF_NONE_MATCH'] ?? '')) === $tag) {
    http_response_code(304);
    exit;
}
echo str_replace('https://example.com/cny/', $url, (string) file_get_contents($file));
