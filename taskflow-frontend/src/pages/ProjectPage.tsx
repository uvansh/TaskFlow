import { useState, useEffect } from "react";
import type { Project, CreateProjectInput, UpdateProjectInput } from "../types/project";
import Modal from "../components/Modal";
import {
    getProjects,
    createProject as createProjectApi,
    deleteProject as deleteProjectApi,
    updateProject as updateProjectApi
} from "../api/projectApi";

import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";

function ProjectsPage() {

    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    useEffect(() => {
        async function loadProjects() {
            try {
                const data = await getProjects();
                setProjects(data);
            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : "Failed to load projects"
                );
            } finally {
                setLoading(false);
            }
        }

        loadProjects();
    }, []);

    async function createProject(input: CreateProjectInput) {
        const newProject = await createProjectApi(input);

        setProjects(previous =>
            [...previous, newProject]
        );
        setIsModalOpen(false);
    }

    async function updateProject(input: UpdateProjectInput) {

        if (!editingProject) {
            return;
        }

        const updatedProject = await updateProjectApi(
            editingProject.id,
            input
        );

        setProjects(previous =>
            previous.map(project =>
                project.id === updatedProject.id
                    ? updatedProject
                    : project
            )
        );

        setEditingProject(null);
    }

    async function deleteProject(id: number) {

        if (!window.confirm("Delete this project?")) {
            return;
        }

        try {
            await deleteProjectApi(id);

            setProjects(previous =>
                previous.filter(project => project.id !== id)
            );

        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Failed to delete project"
            );
        }
    }

    if (loading) {
        return <p>Loading projects...</p>;
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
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