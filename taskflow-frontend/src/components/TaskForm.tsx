import { useState } from "react";
import type { Task, TaskPriority, UpdateTaskInput, TaskStatus } from "../types/task";
import type { SubmitEvent } from "react";
import type { CreateTaskInput } from "../types/task";
import type { Project } from "../types/project";
import { ApiError } from "../api/ApiError";
import FieldError from "./FieldError";

interface TaskFormProps {
    projects: Project[];
    onCreate: (input: CreateTaskInput) => Promise<void>;
    initialTask?: Task;
    onUpdate?: (input: UpdateTaskInput) => Promise<void>;
}


function TaskForm({ projects, onCreate, initialTask, onUpdate }: TaskFormProps) {

    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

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

    function clearFieldError(field: string) {

        setFieldErrors(previous => {

            const updatedErrors = { ...previous };

            delete updatedErrors[field];

            return updatedErrors;
        });
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (submitting) {
            return;
        }

        const errors: Record<string, string> = {};

        if (!title.trim()) {
            errors.title = "Task title is required";
        }

        if (!projectId) {
            errors.projectId = "Please select a project";
        }

        if (Object.keys(errors).length > 0) {
            setError(null);
            setFieldErrors(errors);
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
            setFieldErrors({});

        } catch (error) {

            if (error instanceof ApiError) {

                setError(error.message);
                setFieldErrors(error.fieldErrors);

            } else if (error instanceof Error) {

                setError(error.message);

            } else {

                setError("Something went wrong");
            }
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>

            <label className="block">

                <span className="text-sm font-medium text-slate-700">
                    Task Title
                </span>

                <input
                    value={title}
                    onChange={e => {
                        setTitle(e.target.value);
                        clearFieldError("title");
                    }}
                    placeholder="Enter task title"
                    maxLength={150}
                    required
                    aria-invalid={Boolean(fieldErrors.title)}
                    className={`w-full mt-1 border rounded-lg p-3 ${fieldErrors.title
                        ? "border-red-500"
                        : "border-slate-300"
                        }`}
                />

                <FieldError message={fieldErrors.title} />

            </label>

            <label className="block">
                <span className="text-sm font-medium text-slate-700">
                    Description
                </span>

                <textarea
                    value={description}
                    onChange={e => {
                        setDescription(e.target.value);
                        clearFieldError("description");
                    }}
                    placeholder="Describe your task"
                    rows={3}
                    maxLength={2000}
                    className={`w-full mt-1 border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${fieldErrors.description
                            ? "border-red-500"
                            : "border-slate-300"}`}
                />
                <FieldError message={fieldErrors.description} />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                        Priority
                    </span>

                    <select
                        value={priority}
                        onChange={e => {
                            setPriority(e.target.value as TaskPriority);
                            clearFieldError("priority");
                        }}
                        className={`w-full mt-1 border border-slate-300 rounded-lg p-3
                            ${fieldErrors.priority
                                ? "border-red-500"
                                : "border-slate-300"}`}
                    >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                    </select>

                    <FieldError message={fieldErrors.priority} />
                </label>

                <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                        Project
                    </span>

                    <select
                        value={projectId}
                        onChange={e => {
                            setProjectId(e.target.value);
                            clearFieldError("projectId");
                        }}
                        required
                        className={`w-full mt-1 border border-slate-300 rounded-lg p-3
                            ${fieldErrors.projectId
                                ? "border-red-500"
                                : "border-slate-300"}`}
                    >
                        <option value="">Select project</option>

                        {projects.map(project => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                    <FieldError message={fieldErrors.projectId} />
                </label>

            </div>

            <label className="block">
                <span className="text-sm font-medium text-slate-700">
                    Due Date
                </span>

                <input
                    type="date"
                    value={dueDate}
                    onChange={e => {
                        setDueDate(e.target.value);
                        clearFieldError("dueDate");
                    }}
                    className={`w-full mt-1 border border-slate-300 rounded-lg p-3
                        ${fieldErrors.dueDate
                            ? "border-red-500"
                            : "border-slate-300"}`}
                />
                <FieldError message={fieldErrors.dueDate} />
            </label>

            {initialTask && (
                <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                        Status
                    </span>

                    <select
                        value={status}
                        onChange={e => {
                            setStatus(e.target.value as TaskStatus);
                            clearFieldError("status");
                        }}
                        className={`w-full mt-1 border border-slate-300 rounded-lg p-3
                            ${fieldErrors.status
                                ? "border-red-500"
                                : "border-slate-300"}`}
                    >
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>
                    
                    <FieldError message={fieldErrors.status} />
                </label>
            )}

            {error && (
                <p className="bg-red-50 text-red-600 rounded-lg p-3 text-sm">
                    {error}
                </p>
            )}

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