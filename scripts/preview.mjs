import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import worker from '../dist/server/index.js';

const port = Number(process.env.PORT || 3000);
const base = 'http://127.0.0.1:' + port;
createServer(async (req, res) => {
  try {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const response = await worker.fetch(new Request(new URL(req.url, base), { method: req.method }));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) Readable.fromWeb(response.body).pipe(res);
    else res.end();
  } catch (error) {
    console.error(error.message);
    res.writeHead(500).end();
  }
}).listen(port, '127.0.0.1', () => console.log('Portfolio running at ' + base));
