'use strict';
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

const MIME = {
 '.html': 'text/html; charset=utf-8',
 '.js': 'application/javascript; charset=utf-8',
 '.mjs': 'application/javascript; charset=utf-8',
 '.css': 'text/css; charset=utf-8',
 '.json': 'application/json; charset=utf-8',
 '.webp': 'image/webp',
 '.mp4': 'video/mp4',
 '.png': 'image/png',
 '.svg': 'image/svg+xml'
};

function isOnlineTarget() {
 return process.env.GUARDIANS_ONLINE === '1';
}

function loadVmTarget(baseDir) {
 if (!isOnlineTarget()) {
  const pagePath = path.join(baseDir, 'Guardians-Chrono-Edition.html');
  const page = fs.readFileSync(pagePath, 'utf8');
  const scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  return {page, scripts, cssText: '', pagePath};
 }
 const distDir = path.join(baseDir, 'dist');
 const pagePath = path.join(distDir, 'index.html');
 const page = fs.readFileSync(pagePath, 'utf8');
 const scripts = [];
 for (const m of page.matchAll(/<script(?:\s+src="([^"]+)")?>([\s\S]*?)<\/script>/g)) {
  if (m[1]) {
   const scriptFile = path.join(distDir, m[1].replace(/^\.\//, ''));
   scripts.push(fs.readFileSync(scriptFile, 'utf8'));
  } else if (m[2]) {
   scripts.push(m[2]);
  }
 }
 let cssText = '';
 for (const m of page.matchAll(/<link\s+rel="stylesheet"\s+href="([^"]+)"/g)) {
  const cssFile = path.join(distDir, m[1].replace(/^\.\//, ''));
  if (fs.existsSync(cssFile)) cssText += fs.readFileSync(cssFile, 'utf8') + '\n';
 }
 return {page, scripts, cssText, pagePath};
}

function createTargetServer(baseDir) {
 const online = isOnlineTarget();
 const distDir = path.join(baseDir, 'dist');
 const singlePath = path.join(baseDir, 'Guardians-Chrono-Edition.html');
 const singleBuf = online ? null : fs.readFileSync(singlePath);

 return http.createServer((req, res) => {
  const clean = (req.url || '/').split('?')[0];
  if (!online) {
   if (clean === '/' || clean === '/Guardians-Chrono-Edition.html' || clean === '/index.html') {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(singleBuf);
    return;
   }
   const rel = clean.replace(/^\/+/, '');
   const full = path.resolve(baseDir, rel);
   if (full.startsWith(baseDir) && fs.existsSync(full) && fs.statSync(full).isFile()) {
    const ext = path.extname(full).toLowerCase();
    res.writeHead(200, {'Content-Type': MIME[ext] || 'application/octet-stream'});
    fs.createReadStream(full).pipe(res);
    return;
   }
   res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
   res.end(singleBuf);
   return;
  }

  let rel = clean === '/' || clean === '/Guardians-Chrono-Edition.html' ? 'index.html' : clean.replace(/^\/+/, '');
  const full = path.resolve(distDir, rel);
  if (!full.startsWith(distDir) || !fs.existsSync(full) || !fs.statSync(full).isFile()) {
   res.writeHead(404);
   res.end('Not found: ' + rel);
   return;
  }
  const ext = path.extname(full).toLowerCase();
  const stat = fs.statSync(full);
  const headers = {'Content-Type': MIME[ext] || 'application/octet-stream'};
  if (rel.startsWith('assets/')) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  if (req.headers.range && ext === '.mp4') {
   const m = /bytes=(\d+)-(\d*)/.exec(req.headers.range);
   if (m) {
    const start = Number(m[1]);
    const end = m[2] ? Math.min(Number(m[2]), stat.size - 1) : stat.size - 1;
    res.writeHead(206, {
     ...headers,
     'Accept-Ranges': 'bytes',
     'Content-Range': `bytes ${start}-${end}/${stat.size}`,
     'Content-Length': end - start + 1
    });
    fs.createReadStream(full, {start, end}).pipe(res);
    return;
   }
  }
  res.writeHead(200, {...headers, 'Content-Length': stat.size});
  fs.createReadStream(full).pipe(res);
 });
}

module.exports = {isOnlineTarget, loadVmTarget, createTargetServer};
