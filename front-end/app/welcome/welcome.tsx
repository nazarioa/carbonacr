"use client";
import { Task } from '~/Task';
import { AddTaskForm } from '~/AddTaskForm';
import { doEet, useData } from '~/useData';
import type { DataTask } from '~/types';

export function Welcome() {

  const {data, isLoading, error} = useData<{ tasks: Array<DataTask> | null }, null>({
    url: 'http://127.0.0.1:3001/tasks',
    method: 'GET',
  })
  const handleCompleteTask = (id: number) => {
    // This kind of sucks because there could be a local state and server state mis macth.
    // normally we would ally update state and then prompt with an error and reset state.
    // This provides the best user experience
    doEet(`http://127.0.0.1:3001/tasks/${id}`, 'PUT')
  }

  const tasks = data?.tasks ?? []

  return (
    <main>
      <AddTaskForm/>
      <div>
        {!isLoading && !error && tasks?.length > 0 ? (
          <ul>
            {tasks.map((task) => (
              <li className="flex" key={task.id}>
                <Task id={task.id} onCompleted={handleCompleteTask} title={task.title}/>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </main>
  );
}
