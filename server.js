'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pipeline } = require('node:stream');
const { createGzip } = require('node:zlib');

const ROOT = path.resolve(__dirname, 'site');
const PORT = Number(process.env.PORT || 3000);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'DENY',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    ...headers,
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
  }

  const url = new URL(req.url || '/', 'http://localhost');
  if (url.pathname === '/healthz') return send(res, 200, 'ok');

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return send(res, 400, 'Bad request');
  }

  // Markdown remains the authoring format; public URLs resolve to rendered HTML.
  if (/\.md$/i.test(pathname)) {
    const destination = pathname.slice(0, -3).replace(/\/$/, '') + '/';
    return send(res, 308, '', { Location: destination + url.search });
  }

  if (!pathname.startsWith('/')) return send(res, 400, 'Bad request');
  const targetPath = path.resolve(ROOT, '.' + pathname);
  if (targetPath !== ROOT && !targetPath.startsWith(ROOT + path.sep)) {
    return send(res, 403, 'Forbidden');
  }

  try {
    let target = targetPath;
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      if (!pathname.endsWith('/')) {
        return send(res, 308, '', { Location: pathname + '/' + url.search });
      }
      target = path.join(target, 'index.html');
    } else if (!path.extname(target)) {
      const directoryIndex = path.join(target, 'index.html');
      if (fs.existsSync(directoryIndex)) {
        return send(res, 308, '', { Location: pathname.replace(/\/$/, '') + '/' + url.search });
      }
    }

    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
      const notFound = path.join(ROOT, '404.html');
      if (fs.existsSync(notFound)) {
        res.writeHead(404, {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
        });
        if (req.method === 'HEAD') return res.end();
        return fs.createReadStream(notFound).pipe(res);
      }
      return send(res, 404, 'Not found');
    }

    const ext = path.extname(target).toLowerCase();
    const isHtml = ext === '.html';
    const isAsset = /\.(?:css|js|mjs|woff2?|png|jpe?g|webp|svg|ico)$/.test(pathname);
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Cache-Control': isHtml
        ? 'public, max-age=0, must-revalidate'
        : isAsset
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=3600',
    };

    if (req.method === 'HEAD') {
      res.writeHead(200, headers);
      return res.end();
    }

    const acceptGzip =
      /gzip/.test(req.headers['accept-encoding'] || '') &&
      /^(text\/|application\/(?:javascript|json|xml))/.test(headers['Content-Type']);
    if (acceptGzip) {
      headers['Content-Encoding'] = 'gzip';
      headers.Vary = 'Accept-Encoding';
    }

    res.writeHead(200, headers);
    if (acceptGzip) {
      return pipeline(fs.createReadStream(target), createGzip(), res, () => {});
    }
    return fs.createReadStream(target).pipe(res);
  } catch {
    return send(res, 500, 'Internal server error');
  }
});

server.listen(PORT, '0.0.0.0');
