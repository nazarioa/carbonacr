"use client";
import { Task } from '~/Task';
import { AddTaskForm } from '~/AddTaskForm';
import { useData } from '~/useData';
import type { DataTask } from '~/types';

export function Welcome() {

  const {data, isLoading, error} = useData<{ tasks: Array<DataTask> | null }>({
    url: 'http://127.0.0.1:3001/tasks',
    method: 'GET'
  })
  const handleCompleteTask = (id: number) => {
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
