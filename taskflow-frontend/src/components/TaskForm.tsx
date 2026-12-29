import { useState } from "react";
import type { Task, TaskPriority, UpdateTaskInput, TaskStatus } from "../types/task";
import type { SubmitEvent } from "react";
import type { CreateTaskInput } from "../types/task";
import type { Project } from "../types/project";

interface TaskFormProps { 
    projects: Project[];
    onCreate: (input: CreateTaskInput) => Promise<void>;
    initialTask?: Task;
    onUpdate?: (input: UpdateTaskInput) => Promise<void>;
}

function TaskForm({projects, onCreate, initialTask, onUpdate }: TaskFormProps) { 
    const [title, setTitle] = useState(
        initialTask?.title ?? ""
    );

    const [description, setDescription] = useState(
        initialTask?.description ?? ""
    );

    const [priority, setPriority] = useState<TaskPriority>(
        initialTask?.priority ?? "MEDIUM"
    );

    const [status, setStatus] = useState<TaskStatus>(
        initialTask?.status ?? "PENDING"
    );

    const [projectId, setProjectId] = useState(
        initialTask ? String(initialTask.projectId) : ""
    );

    const [dueDate, setDueDate] = useState(
        initialTask?.dueDate?.slice(0, 10) ?? ""
    );
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) { 
        event.preventDefault();

        if (title.trim() === ""||!projectId||submitting) { 
            return;
        }
        try {
            setSubmitting(true);
            setError(null);

            const input: CreateTaskInput = {
                title: title.trim(),
                description,
                priority,
                projectId: Number(projectId),
                dueDate: dueDate ? `${dueDate}T00:00:00` : null
            };

            if (initialTask && onUpdate) {

                await onUpdate({
                    ...input,
                    status
                });

            } else {
                await onCreate(input);
            }

            setTitle("");
            setDescription("");
            setPriority("MEDIUM");
            setProjectId("");
            setDueDate("");

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally { 
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">

            <label className="block">
                <span className="text-sm font-medium text-slate-700">
                    Task Title
                </span>

                <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Enter task title"
                    maxLength={150}
                    required
                    className="w-full mt-1 border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </label>

            <label className="block">
                <span className="text-sm font-medium text-slate-700">
                    Description
                </span>

                <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Describe your task"
                    rows={3}
                    maxLength={2000}
                    className="w-full mt-1 border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                        Priority
                    </span>

                    <select
                        value={priority}
                        onChange={e =>
                            setPriority(e.target.value as TaskPriority)
                        }
                        className="w-full mt-1 border border-slate-300 rounded-lg p-3"
                    >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                    </select>
                </label>

                <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                        Project
                    </span>

                    <select
                        value={projectId}
                        onChange={e => setProjectId(e.target.value)}
                        required
                        className="w-full mt-1 border border-slate-300 rounded-lg p-3"
                    >
                        <option value="">Select project</option>

                        {projects.map(project => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                </label>

            </div>

            <label className="block">
                <span className="text-sm font-medium text-slate-700">
                    Due Date
                </span>

                <input
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    className="w-full mt-1 border border-slate-300 rounded-lg p-3"
                />
            </label>

            {initialTask && (
                <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                        Status
                    </span>

                    <select
                        value={status}
                        onChange={e =>
                            setStatus(e.target.value as TaskStatus)
                        }
                        className="w-full mt-1 border border-slate-300 rounded-lg p-3"
                    >
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>
                </label>
            )}

            {error && (
                <p className="bg-red-50 text-red-600 rounded-lg p-3 text-sm">
                    {error}
                </p>
            )}

            <button type="submit" disabled={submitting}>
                {submitting
                    ? "Saving..."
                    : initialTask
                        ? "Save Changes"
                        : "Create Task"}
            </button>

            <button
                type="submit"
                disabled={submitting}
                className="w-full bg-indigo-600 text-white font-medium p-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
                {submitting
                    ? "Saving..."
                    : initialTask
                        ? "Save Changes"
                        : "Create Task"}
            </button>



        </form>
    );
}

export default TaskForm;