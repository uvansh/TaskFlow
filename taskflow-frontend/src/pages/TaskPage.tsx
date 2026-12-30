import TaskList from '../components/TaskList';
import type { Task, CreateTaskInput } from '../types/task';
import { useState, useEffect } from "react";
import TaskForm from '../components/TaskForm';
import { deleteTasks as deleteTaskApi, getPaginatedTasks } from '../api/taskApi';
import { updateTaskStatus } from '../api/taskApi';
import type { Project } from '../types/project';
import { getProjects } from '../api/projectApi';
import { createTask as createTaskApi } from "../api/taskApi";
import {
    updateTask as updateTaskApi
} from "../api/taskApi";
import type { UpdateTaskInput } from '../types/task';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import type { TaskStatus, TaskPriority } from '../types/task';

function TaskPage() {

    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [editingTask, setEditingTask] =
        useState<Task | null>(null);

    const [isCreateModalOpen, setIsCreateModalOpen] =
        useState(false);

    const [projects, setProjects] = useState<Project[]>([]);

    const [page, setPage] = useState(0);

    const [size, setSize] = useState(10);

    const [totalPages, setTotalPages] = useState(0);

    const [totalElements, setTotalElements] = useState(0);

    const [refreshKey, setRefreshKey] = useState(0);

    const [search, setSearch] = useState("");

    const [status, setStatus] =
        useState<TaskStatus | "">("");

    const [priority, setPriority] =
        useState<TaskPriority | "">("");

    const [projectId, setProjectId] = useState("");

    const [sortBy, setSortBy] = useState("createdAt");

    const [direction, setDirection] =
        useState<"asc" | "desc">("desc");

    const [debouncedSearch, setDebouncedSearch] = useState("");

    function refreshTasks() {
        setRefreshKey(previous => previous + 1);
    }

    useEffect(() => {

        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim());
            setPage(0);
        }, 400);

        return () => clearTimeout(timer);

    }, [search]);

    useEffect(() => {

        let cancelled = false;

        async function loadTasks() {
            try {
                setLoading(true);
                setError(null);

                const [taskData, projectData] = await Promise.all([
                    getPaginatedTasks(page, size,
                        {
                            title: debouncedSearch || undefined,
                            status: status || undefined,
                            priority: priority || undefined,
                            projectId: projectId ? Number(projectId) : undefined,
                            sortBy,
                            direction
                        }
                    ),
                    getProjects()
                ]);

                if (cancelled) return;

                const lastPage = Math.max(0, taskData.totalPages - 1)

                if (page > lastPage) { 
                    setPage(lastPage);
                    return;
                }

                setTasks(taskData.content);
                setTotalElements(taskData.totalElements);
                setTotalPages(taskData.totalPages);
                setProjects(projectData);

            } catch (error) {
                if (!cancelled) {
                    setError(error instanceof Error
                        ? error.message
                        :"Failed to load data"
                    );
                }
            } finally {
                if (!cancelled) { 
                    setLoading(false);
                }
            }
        }
        loadTasks();

        return () => {
            cancelled = true;
        };
        
    }, [
        page,
        size,
        refreshKey,
        debouncedSearch,
        status,
        priority,
        projectId,
        sortBy,
        direction
    ])

    function resetFilters() {
        setSearch("");
        setDebouncedSearch("");
        setStatus("");
        setPriority("");
        setProjectId("");
        setSortBy("createdAt");
        setDirection("desc");
        setPage(0);
    }

    async function updateTask(input: UpdateTaskInput) {

        if (!editingTask) {
            return;
        }

        await updateTaskApi(
            editingTask.id,
            input
        );

        refreshTasks();

        setEditingTask(null);
    }

    // Deleting task
    async function deleteTask(id: number) {
        try {
            await deleteTaskApi(id);

            refreshTasks();

        } catch (error) {
            console.error(error);
            alert("Failed to delete task");
        }
    }

    // Mark task as completed
    async function completeTask(id: number) {

        try {
            await updateTaskStatus(
                id,
                "COMPLETED"
            );

            refreshTasks();

        } catch (error) {
            console.error(error);
            alert("Failed to complete task");
        }
    }

    async function createTask(input: CreateTaskInput) {
        await createTaskApi(input);

        refreshTasks();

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
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">

                <input
                    type="search"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

                    <select
                        aria-label="Task status"
                        value={status}
                        onChange={e => {
                            setStatus(e.target.value as TaskStatus | "");
                            setPage(0);
                        }}
                        className="border border-slate-300 rounded-lg p-3"
                    >
                        <option value="">All statuses</option>
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>

                    <select
                        aria-label="Task priority"
                        value={priority}
                        onChange={e => {
                            setPriority(e.target.value as TaskPriority | "");
                            setPage(0);
                        }}
                        className="border border-slate-300 rounded-lg p-3"
                    >
                        <option value="">All priorities</option>
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                    </select>

                    <select
                        aria-label="Project"
                        value={projectId}
                        onChange={e => {
                            setProjectId(e.target.value);
                            setPage(0);
                        }}
                        className="border border-slate-300 rounded-lg p-3"
                    >
                        <option value="">All projects</option>

                        {projects.map(project => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Sort field"
                        value={sortBy}
                        onChange={e => {
                            setSortBy(e.target.value);
                            setPage(0);
                        }}
                        className="border border-slate-300 rounded-lg p-3"
                    >
                        <option value="createdAt">Created date</option>
                        <option value="title">Title</option>
                        <option value="dueDate">Due date</option>
                        <option value="updatedAt">Last updated</option>
                    </select>

                </div>

                <div className="flex flex-wrap items-center gap-3">

                    <button
                        onClick={() => {
                            setDirection(previous =>
                                previous === "asc" ? "desc" : "asc"
                            );
                            setPage(0);
                        }}
                        className="border border-slate-300 rounded-lg px-4 py-2"
                    >
                        {direction === "asc" ? "Ascending ↑" : "Descending ↓"}
                    </button>

                    <button
                        onClick={resetFilters}
                        className="bg-slate-100 text-slate-700 rounded-lg px-4 py-2 hover:bg-slate-200"
                    >
                        Reset filters
                    </button>

                </div>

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
                            <>
                                <div className="flex justify-between items-center mb-4">

                                    <p className="text-sm text-slate-500">
                                        {totalElements} tasks found
                                    </p>

                                    <select
                                        value={size}
                                        onChange={e => {
                                            setSize(Number(e.target.value));
                                            setPage(0);
                                        }}
                                        className="bg-white border border-slate-300 rounded-lg px-3 py-2"
                                    >
                                        <option value={5}>5 per page</option>
                                        <option value={10}>10 per page</option>
                                        <option value={20}>20 per page</option>
                                    </select>

                                </div>
                    <TaskList
                        tasks={tasks}
                        onDelete={deleteTask}
                        onComplete={completeTask}
                        onEdit={setEditingTask}
                            />

                    <Pagination 
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                                />
                    </>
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