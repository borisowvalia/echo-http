// Crude HTTP echo server for smoke-testing the Activator's reverse-proxy path.
// Stands in for a real SSR Next.js while we keep the fixture self-contained
// (Next.js build is heavyweight; the proxy contract is identical).
const http = require('http');

const PORT = parseInt(process.env.PORT || '3000', 10);
const DEPLOY = process.env.LAYERO_DEPLOY_ID || 'local';

const server = http.createServer((req, res) => {
  const body = JSON.stringify({
    ok: true,
    deploy_id: DEPLOY,
    method: req.method,
    url: req.url,
    headers: req.headers,
    now: new Date().toISOString(),
  }, null, 2);
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Layero-Sample': 'echo-http',
  });
  res.end(body);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`echo-http listening on ${PORT}`);
});
