// Local test server. Run:  node dev-server.js     then open http://localhost:3000
// Test the countdown:  UNLOCK_AT=2099-01-01T00:00:00Z node dev-server.js
// Test the opened page: UNLOCK_AT=2020-01-01T00:00:00Z node dev-server.js
const http = require('http'), fs = require('fs'), path = require('path');
const gate = require('./api/gate.js');
const types = { '.html': 'text/html; charset=utf-8', '.mp4': 'video/mp4', '.js': 'text/javascript' };
http.createServer((q, s) => {
  if (q.url.startsWith('/api/gate')) return gate(q, s);
  let u = q.url.split('?')[0]; if (u === '/') u = '/index.html';
  const f = path.join(__dirname, 'public', path.normalize(u));
  fs.stat(f, (e, st) => {
    if (e || !st.isFile()) { s.statusCode = 404; return s.end('Not found'); }
    const t = types[path.extname(f)] || 'application/octet-stream', m = /bytes=(\d*)-(\d*)/.exec(q.headers.range || '');
    if (m) {
      const a = +m[1] || 0, b = m[2] ? +m[2] : st.size - 1;
      s.writeHead(206, { 'Content-Type': t, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${b}/${st.size}`, 'Content-Length': b - a + 1 });
      return fs.createReadStream(f, { start: a, end: b }).pipe(s);
    }
    s.writeHead(200, { 'Content-Type': t, 'Accept-Ranges': 'bytes', 'Content-Length': st.size });
    fs.createReadStream(f).pipe(s);
  });
}).listen(3000, () => console.log('Open http://localhost:3000'));
