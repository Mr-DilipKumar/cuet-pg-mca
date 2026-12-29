const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');

const types = {html:'text/html', js:'text/javascript', css:'text/css', woff2:'font/woff2', png:'image/png', svg:'image/svg+xml'};
const port = Number(process.env.PORT || 5173);
http.createServer((req, res) => {
  let resource;
  try {
    resource = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  resource = resource.replace(/^\/courses\/mca-entrance-exam\/CUET-PG(?=\/|$)/i, '') || '/';
  resource = resource.replace(/^\/courses\/mca-entrance-exam\/nimcet(?=\/|$)/i, '/nimcet');
  if (resource === '/nimcet') {
    res.writeHead(302, {Location:'/nimcet/'}).end();
    return;
  }
  if (resource.endsWith('/')) resource += 'index.html';
  const file = path.resolve(__dirname, '.' + resource);
  const type = types[path.extname(file).slice(1)];
  if (!type || !file.startsWith(__dirname + path.sep) || resource.includes('\0')) {
    res.writeHead(404).end('Page not found');
    return;
  }
  fs.readFile(file, (error, content) => {
    if (error) return res.writeHead(404).end('Page not found');
    res.writeHead(200, {'Content-Type':type, 'X-Content-Type-Options':'nosniff'});
    res.end(content);
  });
}).listen(port, '127.0.0.1', () => console.log('CUET-PG and NIMCET portal at http://127.0.0.1:' + port));
