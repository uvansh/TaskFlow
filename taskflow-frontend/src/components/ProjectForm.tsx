import { useState } from "react";
import type { SubmitEvent } from "react";
import type { CreateProjectInput, Project } from "../types/project";

interface ProjectFormProps {
    onCreate: (input: CreateProjectInput) => Promise<void>;
    initialProject?: Project;
}

function ProjectForm({ initialProject, onCreate }: ProjectFormProps) {

    const [name, setName] = useState(initialProject?.name ?? "");
    const [description, setDescription] = useState(initialProject?.description ?? "");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(
        event: SubmitEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!name.trim() || submitting) {
            return;
        }

        try {
            setSubmitting(true);
            setError(null);

            await onCreate({
                name: name.trim(),
                description
            });

            setName("");
            setDescription("");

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
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl border border-slate-200 space-y-4"
        >

            <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Project name"
                maxLength={100}
                required
                className="w-full border border-slate-300 rounded-lg p-3"
            />

            <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Project description"
                maxLength={1000}
                className="w-full border border-slate-300 rounded-lg p-3"
            />

            {error && (
                <p className="text-red-600">{error}</p>
            )}

            <button
                type="submit"
                disabled={submitting}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
                {submitting ? "Saving..." : initialProject ? "Save Changes" : "Create Project"}
            </button>
        </form>
    );
}

export default ProjectForm;