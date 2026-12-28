import type { Task } from "../types/task";
import TaskCard from "./TaskCard";

interface TaskListProps { 
    tasks: Task[];
    onDelete: (id: number) => void;
    onComplete: (id: number) => void;
}

function TaskList({ tasks, onDelete, onComplete }: TaskListProps) {

    if (tasks.length == 0) { 
        return <p>No tasks found.</p>
    }
    
    return (
        <div>
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onComplete={onComplete}
                />
            ))}
        </div>
    );
}

export default TaskList;