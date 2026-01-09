/**
 * id: int or string
 * title: string
 * completed: boolean
 * @param req
 * @param res
 */


// key is an id
// value is a task object
const taskMap = new Map();

// key is id
// value is an array

const taskActivity = new Map()

const formatTask = (id, e) =>( {...e, id});

// does this work for ID (otehrise use UUID) or a real database...

let lastId = 1;

/**
 * function to keep an activity log...
 * @param id
 * @param who
 * @param what
 */
const logActivity = (id, who, what) => {
  let activityEntry = [];
  if (taskActivity.has(id)) {
    activityEntry = taskActivity.get(id);
    console.log(' >>> NAZ: activityEntry', activityEntry);
    activityEntry.push(`${Date.now()} : ${who} - ${what}`);
  } else {
    activityEntry = [`${Date.now()} : ${who} - ${what}`];
  }
  taskActivity.set(id, activityEntry);
}

/**
 * Returns an array of tasks
 * @param req
 * @param res
 */
export function getAllTasks(req, res) {
  const formatted = Array.from(taskMap.entries()).map(formatTask);
  res.end(formatted);
}
export function postTasks(req, res) {

  const test = req.read();
  const test2 = req.body;
  console.log(' >>> NAZ: 1', test);
  console.log(' >>> NAZ: 2', test2);

  // cannot remember how to get body out of raw nodejs call... reading docs. avoiding AI
  lastId++; // so error prone
  // TODO: flush out
  taskMap.set(lastId, { title: 'test', completed: false });
  // no like the magic strings
  logActivity(lastId, 'person-id', 'created task' );
  res.end('POST a task!\n');
}
export function getTaskById(req, res, id) {
  const task = taskMap.get(id);

  if (task) {
    res.end(formatTask(id, task));
    // TODO: flush out the vlaues
    logActivity(id, 'person-id', 'viewed full task' );
  } else {
    res.status(404).end();
  }
}
export function getTaskStatus(req, res) {
  const task = taskMap.get(id);
  if (task) {
    // TODO: flush out the vlaues
    logActivity(id, 'person-id', 'viewed task status' );
    res.end(task.status);
  } else {
    res.status(404).end();
  }
}
export function getTaskActivityById(req, res, id) {
  const activity = taskActivity.get(id);
  if (activity) {
    logActivity(id, 'person-id', 'viewed task activity' );
    res.end(activity);
  } else {
    res.status(404).end();
  }
}
export function putTaskAsComplete(req, res, id) {
  if (taskActivity.has(id)) {
    const task = taskActivity.get(id);
    task.completed = true;
    taskMap.set(id, task);
    logActivity(id, 'person-id', 'mark completed' );
    res.end(`PUT a task by ${id} \\n`);
  } else {
    res.state(404).end();
  }
}
export function deleteTaskById(req, res, id) {
  if (taskActivity.has(id)) {
    taskMap.delete(id);
    logActivity(id, 'person-id', 'deleted task' );
  }
  res.end(`DELETE a task by ${id} \\n`);
}

export function taskPopulate(req, res, id) {
  Array(3).fill(null).forEach(task => {
    // cannot remember how to get body out of raw nodejs call... reading docs. avoiding AI
    lastId++; // so error prone
    // TODO: flush out
    taskMap.set(lastId, { title: 'test', completed: false });
    // no like the magic strings
    logActivity(lastId, 'person-id', 'created task -debug' );
  })

  res.end(`DEBUG populated`);
}

export function taskDebug(req, res, id) {
  console.log(' >>> NAZ: taskMap', taskMap.entries());
  console.log(' >>> NAZ: taskActivity', taskActivity.entries());
  res.end(`DEBUG taskDebug`);
}


/*
  res.statusCode = 200;
res.setHeader('Content-Type', 'text/plain');
res.end('Hello, World!\n');

res.type('json')             // => 'application/json'
res.type('application/json') // => 'application/json'
*/