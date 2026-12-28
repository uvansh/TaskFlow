import type { Task } from "../types/task";

interface TaskCardProps { 
    task: Task;
    onDelete: (id: number) => void;
    onComplete: (id: number) => void;
}

function TaskCard({task,onDelete, onComplete}:TaskCardProps) { 
    return (
        <div>
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.status}</p>
            <p>Project: {task.projectName}</p>
            {task.dueDate && (<p>Due date: {task.dueDate}</p>)}
            <button onClick={() => onDelete(task.id)}>
                Delete
            </button>

            <button onClick={() => onComplete(task.id)}
                disabled={ task.status==="COMPLETED" }>
                Complete
            </button>

        </div >
    );
}

export default TaskCard;