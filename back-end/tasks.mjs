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

const taskActivity = new Map();

const formatTask = (id, e) => ({...e, id: +id});

// does this work for ID (otehrise use UUID) or a real database...

let lastId = 1;

/**
 * function to keep an activity log...
 * @param taskId
 * @param who
 * @param what
 */
const logActivity = (taskId, who, what) => {
  let activityEntry = [];
  if (taskActivity.has(+taskId)) {
    activityEntry = taskActivity.get(taskId);
    activityEntry.push(`${Date.now()} : ${who} - ${what}`);
  } else {
    activityEntry = [`${Date.now()} : ${who} - ${what}`];
  }
  taskActivity.set(taskId, activityEntry);
};

/**
 * Returns an array of tasks
 * @param req
 * @param res

 /**
 */
export function getAllTasks (req, res, next) {
  const formatted = Array.from(taskMap.entries()).map((k) => formatTask(k[0], k[1]));
  return res.json({
    tasks: formatted
  });

}

/**
 *
 * @param req
 * @param res
 */
export function postTasks (req, res, next) {
  const title = req.body.completed;
  const completed = req.body.title;
  if (!title) {
    res.status(405);
  }

  lastId++; // so error prone
  // TODO: flush out
  taskMap.set(+lastId, {title, completed: completed ?? false});
  // no like the magic strings
  logActivity(lastId, 'person-id', 'created task');
  return res.json({taskId: lastId});
}

/**
 *
 * @param req
 * @param res
 */
export function getTaskById (req, res, next) {
  const taskId = +req.params.taskId;
  if (!taskId) {
    return res.status(405).send();
  }

  const task = taskMap.get(taskId)
  if (task) {
    logActivity(taskId, 'person-id', 'viewed full task');
    return res.json({task: formatTask(taskId, task)});
    // TODO: flush out the values
  } else {
    return res.status(404).send();
  }
}

/**
 *
 * @param req
 * @param res
 */
export function getTaskStatus (req, res, next) {
  const taskId = +req.params.taskId;
  if (!taskId) {
    return res.status(405).send();
  }

  const task = taskMap.get(taskId);
  if (task) {
    // TODO: flush out the values
    logActivity(taskId, 'person-id', 'viewed task status');
    return res.json({status: task.status, taskId});
  } else {
    return res.status(404).send();
  }
}

/**
 *
 * @param req
 * @param res
 */
export function getTaskActivityById (req, res, next) {
  const taskId = +req.params.taskId;
  if (!taskId) {
    return res.status(405).send();
  }

  const activity = taskActivity.get(taskId);
  if (activity) {
    logActivity(taskId, 'person-id', 'viewed task activity');
    return res.json({activity, taskId});
  } else {
    return res.status(404).send();
  }
}

/**
 *
 * @param req
 * @param res
 */
export function putTaskAsComplete (req, res, next) {
  const taskId = +req.params.taskId;
  if (!taskId) {
    return res.status(405).send();
  }

  const task = taskMap.get(taskId);
  if (task) {
    task.completed = true;
    taskMap.set(+taskId, task);
    logActivity(taskId, 'person-id', 'mark completed');
    return res.status(204).send();
  } else {
    return res.state(404).send();
  }
}

/**
 *
 * @param req
 * @param res
 */
export function deleteTaskById (req, res, next) {
  const taskId = +req.params.taskId;
  if (!taskId) {
    return res.status(405).send();
  }

  if (taskActivity.has(+taskId)) {
    taskMap.delete(+taskId);
    logActivity(taskId, 'person-id', 'deleted task');
  }
  return res.status(204).send();
}

/**
 *
 * @param req
 * @param res
 */
export function taskPopulate (req, res, next) {
  Array(3).fill(null).forEach(task => {
    lastId++; // so error prone
    // TODO: flush out
    taskMap.set(+lastId, {title: 'test', completed: false});
    // no like the magic strings
    logActivity(lastId, 'person-id', 'created task -debug');
  });

  return res.json({message: `DEBUG populated`});
}

/**
 *
 * @param req
 * @param res
 */
export function taskDebug (req, res, next) {
  console.log(' >>> NAZ: taskMap', taskMap.entries());
  console.log(' >>> NAZ: taskActivity', taskActivity.entries());
  return res.json({message: `DEBUG taskDebug`});
}