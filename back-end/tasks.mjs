/**
 * id: int or string
 * title: string
 * completed: boolean
 * @param req
 * @param res
 */

export function getAllTasks(req, res) {
  res.end('GET all tasks!\n');
}
export function postTasks(req, res) {
  res.end('POST a task!\n');
}
export function getTaskById(req, res, id) {
  res.end(`GET a task by ${id} \\n`);
}
export function getTaskStatus(req, res) {
  res.end(`GET a task status  \\n`);
}
export function getTaskActivityById(req, res, id) {
  res.end(`GET getTaskActivityById ${id} \\n`);
}
export function putTaskAsComplete(req, res, id) {
  res.end(`PUT a task by ${id} \\n`);
}
export function deleteTaskById(req, res, id) {
  res.end(`DELETE a task by ${id} \\n`);
}