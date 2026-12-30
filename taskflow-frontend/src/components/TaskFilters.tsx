import type { TaskStatus, TaskPriority } from "../types/task";
import type { Project } from "../types/project";

interface TaskFiltersProps {
    search: string;
    status: TaskStatus | "";
    priority: TaskPriority | "";
    projectId: string;
    sortBy: string;
    direction: "asc" | "desc";
    projects: Project[];

    onSearchChange: (value: string) => void;
    onStatusChange: (value: TaskStatus | "") => void;
    onPriorityChange: (value: TaskPriority | "") => void;
    onProjectChange: (value: string) => void;
    onSortChange: (value: string) => void;
    onToggleDirection: () => void;
    onReset: () => void;
}

function TaskFilters({
    search,
    status,
    priority,
    projectId,
    sortBy,
    direction,
    projects,
    onSearchChange,
    onStatusChange,
    onPriorityChange,
    onProjectChange,
    onSortChange,
    onToggleDirection,
    onReset
}: TaskFiltersProps) {

    const inputClass =
        "border border-slate-300 rounded-lg p-3";

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">

            <input
                type="search"
                placeholder="Search tasks..."
                value={search}
                onChange={e => onSearchChange(e.target.value)}
                className={`w-full ${inputClass}`}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

                <select
                    aria-label="Status"
                    value={status}
                    onChange={e =>
                        onStatusChange(e.target.value as TaskStatus | "")
                    }
                    className={inputClass}
                >
                    <option value="">All statuses</option>
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                </select>

                <select
                    aria-label="Priority"
                    value={priority}
                    onChange={e =>
                        onPriorityChange(e.target.value as TaskPriority | "")
                    }
                    className={inputClass}
                >
                    <option value="">All priorities</option>
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                </select>

                <select
                    aria-label="Project"
                    value={projectId}
                    onChange={e => onProjectChange(e.target.value)}
                    className={inputClass}
                >
                    <option value="">All projects</option>

                    {projects.map(project => (
                        <option
                            key={project.id}
                            value={project.id}
                        >
                            {project.name}
                        </option>
                    ))}
                </select>

                <select
                    aria-label="Sort field"
                    value={sortBy}
                    onChange={e => onSortChange(e.target.value)}
                    className={inputClass}
                >
                    <option value="createdAt">Created date</option>
                    <option value="title">Title</option>
                    <option value="dueDate">Due date</option>
                    <option value="updatedAt">Last updated</option>
                </select>

            </div>

            <div className="flex flex-wrap gap-3">

                <button
                    onClick={onToggleDirection}
                    className="border border-slate-300 rounded-lg px-4 py-2"
                >
                    {direction === "asc"
                        ? "Ascending ↑"
                        : "Descending ↓"}
                </button>

                <button
                    onClick={onReset}
                    className="bg-slate-100 rounded-lg px-4 py-2 hover:bg-slate-200"
                >
                    Reset filters
                </button>

            </div>

        </div>
    );
}

export default TaskFilters;