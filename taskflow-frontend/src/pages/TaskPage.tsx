import TaskList from '../components/TaskList';
import type { Task, CreateTaskInput } from '../types/task';
import { useState, useEffect } from "react";
import TaskForm from '../components/TaskForm';
import { getTasks, deleteTasks as deleteTaskApi } from '../api/taskApi';
import { updateTaskStatus } from '../api/taskApi';
import type { Project } from '../types/project';
import { getProjects } from '../api/projectApi';
import { createTask as createTaskApi } from "../api/taskApi";
import {
    updateTask as updateTaskApi
} from "../api/taskApi";
import type { UpdateTaskInput } from '../types/task';
import Modal from '../components/Modal';

function TaskPage() {

    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [editingTask, setEditingTask] =
        useState<Task | null>(null);

    const [isCreateModalOpen, setIsCreateModalOpen] =
        useState(false);

    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        async function loadTasks() {
            try {
                setLoading(true);
                setError(null);

                const [taskData, projectData] = await Promise.all([
                    getTasks(),
                    getProjects()
                ]);

                setTasks(taskData);
                setProjects(projectData);

            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message);
                } else {
                    setError("Something went wrong");
                }
            } finally {
                setLoading(false);
            }
        }
        loadTasks();

    }, [])

    async function updateTask(input: UpdateTaskInput) {

        if (!editingTask) {
            return;
        }

        const updatedTask = await updateTaskApi(
            editingTask.id,
            input
        );

        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === updatedTask.id
                    ? updatedTask
                    : task
            )
        );

        setEditingTask(null);
    }

    // Deleting task
    async function deleteTask(id: number) {
        try {
            await deleteTaskApi(id);

            setTasks(previousTasks =>
                previousTasks.filter(task => task.id !== id)
            );
        } catch (error) {
            console.error(error);
            alert("Failed to delete task");
        }
    }

    // Mark task as completed
    async function completeTask(id: number) {

        try {
            const updateTask = await updateTaskStatus(
                id,
                "COMPLETED"
            );

            setTasks(previousTasks =>
                previousTasks.map(task =>
                    task.id === id ? updateTask : task
                )
            );

        } catch (error) {
            console.error(error);
            alert("Failed to complete task");
        }
    }

    async function createTask(input: CreateTaskInput) {
        const newTask = await createTaskApi(input);

        setTasks(previousTasks => [
            ...previousTasks,
            newTask
        ]);
        setIsCreateModalOpen(false);
    }


    return(
        <div className="w-full space-y-6">

            {/* Page Header */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Tasks
                    </h1>

                    <p className="text-sm text-slate-500 mt-1">
                        Manage and organize your tasks.
                    </p>
                </div>

                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-indigo-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-indigo-700"
                >
                    + New Task
                </button>

            </div>

            {/* Page Content */}
            <div className="w-full">

                {loading ? (
                    <p className="text-slate-500 text-center py-10">
                        Loading tasks...
                    </p>

                ) : error ? (
                    <p className="bg-red-50 text-red-600 p-4 rounded-lg">
                        {error}
                    </p>

                ) : (
                    <TaskList
                        tasks={tasks}
                        onDelete={deleteTask}
                        onComplete={completeTask}
                        onEdit={setEditingTask}
                    />
                )}

            </div>

            {/* Create Task Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                title="Create Task"
                onClose={() => setIsCreateModalOpen(false)}
            >
                <TaskForm
                    projects={projects}
                    onCreate={createTask}
                />
            </Modal>

            {/* Edit Task Modal */}
            <Modal
                isOpen={editingTask !== null}
                title="Edit Task"
                onClose={() => setEditingTask(null)}
            >
                {editingTask && (
                    <TaskForm
                        key={editingTask.id}
                        projects={projects}
                        initialTask={editingTask}
                        onCreate={createTask}
                        onUpdate={updateTask}
                    />
                )}
            </Modal>

        </div>
    );
}

export default TaskPage;
