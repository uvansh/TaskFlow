import { useState } from "react";
import type { TaskPriority } from "../types/task";
import type { SubmitEvent } from "react";
import type { CreateTaskInput } from "../types/task";
import type { Project } from "../types/project";

interface TaskFormProps { 
    projects: Project[];
    onCreate: (input: CreateTaskInput) => Promise<void>;
}

function TaskForm({projects, onCreate }: TaskFormProps) { 
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
    const [projectId, setProjectId] = useState("");
    const [dueDate, setDueDate] = useState("");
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

            await onCreate({
                title: title.trim(),
                description,
                priority,
                projectId: Number(projectId),
                dueDate: dueDate? `${dueDate}T00:00:00` : null
            });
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
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Task title" value={title} onChange={e => setTitle(e.target.value)} />
            <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />

            <select value={priority} onChange={e => setPriority(e.target.value as TaskPriority)}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
            </select>
            <label htmlFor="project">Project</label>

            <select
                id="project"
                value={projectId}
                onChange={e => setProjectId(e.target.value)}
                required
            >
                <option value="">Select a project</option>

                {projects.map(project => (
                    <option key={project.id} value={project.id}>
                        {project.name}
                    </option>
                ))}
            </select>

            <label htmlFor="dueDate">Due date</label>
            <input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
            />

            <button type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "Create Task"}
            </button>
            {error && <p style={{color:"red"}}>{error}</p>}
        </form>
    );
}

export default TaskForm;