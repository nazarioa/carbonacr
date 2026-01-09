// server.mjs
import {
  deleteTaskById,
  getAllTasks,
  getTaskActivityById,
  getTaskById,
  getTaskStatus,
  postTasks,
  putTaskAsComplete, taskDebug, taskPopulate
} from './tasks.mjs';
import express from 'express';

import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.get('/tasks/', (req, res, next) => getAllTasks(req, res, next));
app.get('/tasks/:taskId', (req, res, next) => getTaskById(req, res, next));
app.get('/tasks/:taskId/status', (req, res, next) => getTaskStatus(req, res, next));
app.get('/tasks/:taskId/activity', (req, res, next) => getTaskActivityById(req, res, next));

app.post('/tasks/', (req, res, next) => postTasks(req, res, next));

app.put('/tasks/:taskId', (req, res, next) => putTaskAsComplete(req, res, next));

app.delete('/tasks/:taskId', (req, res, next) => deleteTaskById(req, res, next));

app.get('/tasks/debug/', (req, res, next) => taskDebug(req, res, next));
app.post('/tasks/debug/populate/', (req, res, next) => taskPopulate(req, res, next));

// starts a simple http server locally on port 3000
app.listen(port, '0.0.0.0', () => {
  console.log(`Example app listening on port ${port}`);
});
