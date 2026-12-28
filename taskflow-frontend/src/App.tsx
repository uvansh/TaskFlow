import TaskList from './components/TaskList';
import type { Task, CreateTaskInput } from './types/task';
import { useState } from "react";
import TaskForm from './components/TaskForm';

function App() {

  const task1: Task = {
    id: 1,
    title: "Learn React",
    description: "Understand components and props",
    status: "PENDING",
    priority: "HIGH",
    dueDate: null,
    projectId: 1,
    projectName: "Frontend",
    createdAt: "2026-12-27T10:00:00",
    updatedAt: "2026-12-27T10:00:00"
  };
  const task2: Task = {
    id: 2,
    title: "Learn Java",
    description: "Understand controllers and methods.",
    status: "COMPLETED",
    priority: "MEDIUM",
    dueDate: "2026-12-27T10:00:00",
    projectId: 1,
    projectName: "Backend",
    createdAt: "2026-12-27T10:00:00",
    updatedAt: "2026-12-27T10:00:00",
  };

  const [tasks, setTasks] = useState<Task[]>([
    task1,
    task2
  ]);

  function deleteTask(id: number) { 
    setTasks(previousTasks =>
      previousTasks.filter(task => task.id !== id)
    );
  }

  function completeTask(id: number) {

    setTasks(previousTasks =>
      previousTasks.map(task => {
        if (task.id === id) {
          return {
            ...task,
            status: "COMPLETED"
          };
        }
        return task;
      })
    );
  }

  function createTask(input: CreateTaskInput) { 
    const newTask: Task = {
      id: Date.now(),
      title: input.title,
      description: input.description,
      priority: input.priority,
      status: "PENDING",
      dueDate: null,
      projectId: 1,
      projectName: "General",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setTasks(previousTasks => [
      ...previousTasks,
      newTask
    ]);
  }

  async function getTasks() {
    const response = await fetch(
      "http://localhost:8080/api/tasks"
    );

    const data = await response.json();

    console.log(data);
  }
  getTasks()

  return (
    <>
      <div>
        <h1>TaskFlow</h1>
        <TaskForm onCreate={createTask}/>
        <TaskList tasks={tasks} onDelete={deleteTask} onComplete={completeTask} />
        
      </div>
    </>
  )
}

export default App
