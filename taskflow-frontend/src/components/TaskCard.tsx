import type { Task } from "../types/task";

interface TaskCardProps {
    task: Task;
    onDelete: (id: number) => void;
    onComplete: (id: number) => void;
    onEdit: (task: Task) => void;
    busy: boolean;
}

function TaskCard({
    task,
    onDelete,
    onComplete,
    onEdit,
    busy
}: TaskCardProps) {

    const statusColors = {
        PENDING: "bg-slate-100 text-slate-600",
        IN_PROGRESS: "bg-amber-100 text-amber-700",
        COMPLETED: "bg-green-100 text-green-700"
    };

    const priorityColors = {
        LOW: "bg-blue-100 text-blue-700",
        MEDIUM: "bg-amber-100 text-amber-700",
        HIGH: "bg-red-100 text-red-700"
    };

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">

            <h2 className={`text-lg font-semibold ${task.status === "COMPLETED"
                    ? "line-through text-slate-400"
                    : "text-slate-900"
                }`}>
                {task.title}
            </h2>

            <p className="text-sm text-slate-500 mt-2">
                {task.description || "No description"}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">

                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[task.status]}`}>
                    {task.status.replaceAll("_", " ")}
                </span>

                <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
                    {task.priority}
                </span>

            </div>

            <div className="flex flex-wrap justify-between gap-2 mt-4 text-sm text-slate-500">

                <span>Project: {task.projectName}</span>

                <span>
                    {task.dueDate
                        ? `Due: ${task.dueDate.slice(0, 10)}`
                        : "No deadline"}
                </span>

            </div>

            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-200">

                <button
                    onClick={() => onComplete(task.id)}
                    disabled={busy || task.status === "COMPLETED"}
                    className="bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm hover:bg-green-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Complete
                </button>

                <button
                    onClick={() => onEdit(task)}
                    className="bg-indigo-50 text-indigo-700 px-3 py-2 rounded-lg text-sm hover:bg-indigo-100"
                >
                    Edit
                </button>

                <button
                    onClick={() => onDelete(task.id)}
                    disabled={ busy}
                    className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-sm hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TaskCard;