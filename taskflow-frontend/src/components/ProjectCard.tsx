import type { Project } from "../types/project";

interface ProjectCardProps {
    project: Project;
    onDelete: (id: number) => void;
    onEdit: (project: Project) => void;
}

function ProjectCard({
    project,
    onDelete,
    onEdit
}: ProjectCardProps) {

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

            <h2 className="text-xl font-semibold">
                {project.name}
            </h2>

            <p className="text-slate-500 mt-2">
                {project.description || "No description"}
            </p>
            
            <button
                onClick={() => onEdit(project)}
                className="px-4 mr-2 py-2 bg-indigo-50 text-indigo-600 rounded-lg"
            >
                Edit
            </button> 

            <button
                onClick={() => onDelete(project.id)}
                className="mt-4 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
            >
                Delete
            </button>
            

        </div>
    );
}

export default ProjectCard;