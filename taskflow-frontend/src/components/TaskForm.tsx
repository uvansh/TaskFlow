import { useState } from "react";
import type { TaskPriority } from "../types/task";
import type { SubmitEvent } from "react";
import type { CreateTaskInput } from "../types/task";


interface TaskFormProps { 
    onCreate: (input: CreateTaskInput) => void;
}

function TaskForm({ onCreate }: TaskFormProps) { 
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<TaskPriority>("MEDIUM");

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) { 
        event.preventDefault();

        if (title.trim() === "") { 
            return;
        }
        onCreate({
            title: title.trim(),
            description,
            priority
        });
        setTitle("");
        setDescription("");
        setPriority("MEDIUM");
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

            <button type="submit">Create Task</button>
        </form>
    );
}

export default TaskForm;