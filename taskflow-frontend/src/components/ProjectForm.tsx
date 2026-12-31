import { useState } from "react";
import type { SubmitEvent } from "react";
import type { CreateProjectInput, Project } from "../types/project";
import { ApiError } from "../api/ApiError";
import FieldError from "./FieldError";

interface ProjectFormProps {
    onCreate: (input: CreateProjectInput) => Promise<void>;
    initialProject?: Project;
}

function ProjectForm({ initialProject, onCreate }: ProjectFormProps) {

    const [name, setName] = useState(initialProject?.name ?? "");
    const [description, setDescription] = useState(initialProject?.description ?? "");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] =
        useState<Record<string, string>>({});

    async function handleSubmit(
        event: SubmitEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (submitting) return;

        const errors: Record<string, string> = {};

        if (!name.trim()) {
            errors.name = "Project name is required";
        }

        if (name.trim().length > 100) {
            errors.name = "Name cannot exceed 100 characters";
        }

        if (description.length > 1000) {
            errors.description =
                "Description cannot exceed 1000 characters";
        }

        setError(null);
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        try {
            setSubmitting(true);

            await onCreate({
                name: name.trim(),
                description
            });

            setName("");
            setDescription("");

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

    function clearFieldError(field: string) {
        setFieldErrors(previous => {
            const updated = { ...previous };
            delete updated[field];
            return updated;
        });
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white p-6 rounded-xl border border-slate-200 space-y-4"
        >
            <label className="block">
                <span className="text-sm font-medium">
                    Project Name
                </span>

                <input
                    value={name}
                    onChange={e => {
                        setName(e.target.value);
                        clearFieldError("name");
                    }}
                    placeholder="Project name"
                    maxLength={100}
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`w-full mt-1 border rounded-lg p-3 ${fieldErrors.name
                        ? "border-red-500"
                        : "border-slate-300"
                        }`}
                />

                <FieldError message={fieldErrors.name} />
            </label>

            <label className="block">
                <span className="text-sm font-medium">
                    Description
                </span>

                <textarea
                    value={description}
                    onChange={e => {
                        setDescription(e.target.value);
                        clearFieldError("description");
                    }}
                    placeholder="Project description"
                    maxLength={1000}
                    aria-invalid={Boolean(fieldErrors.description)}
                    className={`w-full mt-1 border rounded-lg p-3 ${fieldErrors.description
                            ? "border-red-500"
                            : "border-slate-300"
                        }`}
                />

                <FieldError message={fieldErrors.description} />
            </label>

            {error && (
                <p className="bg-red-50 text-red-600 p-3 rounded-lg">
                    {error}
                </p>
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