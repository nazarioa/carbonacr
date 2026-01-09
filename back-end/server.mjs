// server.mjs
import { createServer } from 'node:http';
import {
  deleteTaskById,
  getAllTasks,
  getTaskActivityById,
  getTaskById,
  getTaskStatus,
  postTasks,
  putTaskAsComplete, taskDebug, taskPopulate
} from './tasks.mjs';

const server = createServer((req, res) => {
  const pathParts = req.url.split('/');
  // Long time since I have done RAW node.js (and not express or deno) remembering how to do some basic stuff.
  if (pathParts[1] === 'tasks') {
    const id = Number.isInteger(+pathParts[2]) ? pathParts[2] : null;
    
    if (req.method === 'GET' && pathParts[2] === 'debug') return taskDebug(req, res, id ?? 0);

    if (req.method === 'POST' && pathParts[2] === 'debug-populate') return taskPopulate(req, res, id ?? 0);

    if (req.method === 'GET' && !id) return getAllTasks(req, res);

    if (req.method === 'POST') return postTasks(req, res);

    if (req.method === 'GET' && id) return getTaskById(req, res, id);

    if (req.method === 'GET' && pathParts[2] === 'status') return getTaskStatus(req, res);

    if (req.method === 'GET' && id && pathParts[3] === 'activity') return getTaskActivityById(req, res, id);

    if (req.method === 'PUT' && id) return putTaskAsComplete(req, res, id);

    if (req.method === 'DELETE' && id) return deleteTaskById(req, res, id);
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not sure what you are asking for!\n');
});

// starts a simple http server locally on port 3000
server.listen(3001, '127.0.0.1', () => {
  console.log('Listening on 127.0.0.1:3001');
});

// run with `node server.mjs`
