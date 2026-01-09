import { type JSX } from 'react';

interface TaskProps {
  id: number;
  onCompleted: (id: number) => void;
  title: string
}


export function Task({title, id, onCompleted}: TaskProps): JSX.Element {
  return (<div>
    <div>{title}</div>
    <input type="checkbox" name="completed" onChange={() => onCompleted(id)}/>
  </div>)
}