// server.mjs
import { createServer } from 'node:http';
import { getTasks } from './tasks.mjs';

const server = createServer((req, res) => {
  const pathParts = req.url.split('/');
  // Long time since I have done RAW node.js (and not express or deno) remembering how to do some basic stuff.
  if (pathParts[1] === 'tasks' && req.method === 'GET') return getTasks(req, res);

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not sure what you are asking for!\n');
});

// starts a simple http server locally on port 3000
server.listen(3001, '127.0.0.1', () => {
  console.log('Listening on 127.0.0.1:3001');
});

// run with `node server.mjs`
