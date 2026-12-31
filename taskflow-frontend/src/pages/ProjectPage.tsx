import { useProjects } from "../hooks/useProjects";
import { useProjectMutations } from "../hooks/useProjectMutations";
import { toast } from "sonner";
import type { CreateProjectInput } from "../types/project";
import ProjectForm from "../components/ProjectForm";
import Modal from "../components/Modal";
import ProjectCard from "../components/ProjectCard";
import { useState } from "react";
import type { Project } from "../types/project";
import type { UpdateProjectInput } from "../types/project";

function ProjectsPage() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);


    const {
        data: projects = [],
        isPending: loading,
        error: projectError
    } = useProjects();

    const error = projectError?.message ?? null;

    const {
        createMutation,
        updateMutation,
        deleteMutation
    } = useProjectMutations();

    async function createProject(input: CreateProjectInput) {

        await createMutation.mutateAsync(input);

        toast.success("Project created successfully");

        setIsModalOpen(false);
    }

    async function updateProject(input: UpdateProjectInput) {

        if (!editingProject) return;

        await updateMutation.mutateAsync({
            id: editingProject.id,
            input
        });

        toast.success("Project updated successfully");

        setEditingProject(null);
    }

    async function deleteProject(id: number) {

        if (!window.confirm("Delete this project?")) {
            return;
        }

        try {

            await deleteMutation.mutateAsync(id);

            toast.success("Project deleted successfully");

        } catch (error) {

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to delete project"
            );
        }
    }

    if (loading) {
        return (
            <div className="text-center py-10 text-slate-500">
                Loading projects...
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-6">

            <div className="flex justify-between items-center">

                <h1 className="text-3xl font-bold">
                    Projects
                </h1>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                >
                    + New Project
                </button>

            </div>

            <Modal
                isOpen={isModalOpen}
                title="Create Project"
                onClose={() => setIsModalOpen(false)}
            >
                <ProjectForm onCreate={createProject} />
            </Modal>

            <Modal
                isOpen={editingProject !== null}
                title="Edit Project"
                onClose={() => setEditingProject(null)}
            >
                {editingProject && (
                    <ProjectForm
                        key={editingProject.id}
                        initialProject={editingProject}
                        onCreate={updateProject}
                    />
                )}
            </Modal>

            {projects.length === 0 ? (
                <p>No projects found.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                    {projects.map(project => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onDelete={deleteProject}
                            onEdit={setEditingProject}
                            
                        />
                    ))}

                </div>
            )}
        </div>
    );
}

export default ProjectsPage;