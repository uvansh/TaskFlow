import type { Task } from "../types/task";
import TaskCard from "./TaskCard";

interface TaskListProps { 
    tasks: Task[];
    onDelete: (id: number) => void;
    onComplete: (id: number) => void;
    onEdit: (task: Task) => void;
    busy: boolean;
}

function TaskList({busy, tasks, onDelete, onComplete, onEdit }: TaskListProps) {

    if (tasks.length === 0) {
        return (
            <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center">

                <h2 className="text-lg font-semibold text-slate-700">
                    No tasks found
                </h2>

                <p className="text-slate-500 mt-2">
                    Create a new task to get started.
                </p>

            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onComplete={onComplete}
                    onEdit={onEdit}
                    busy={ busy}
                />
            ))}

        </div>
    );
}

export default TaskList;