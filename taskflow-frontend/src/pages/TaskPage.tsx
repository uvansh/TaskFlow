import TaskList from '../components/TaskList';
import type { Task } from '../types/task';
import { useState } from "react";
import TaskForm from '../components/TaskForm';
import { useTaskMutations } from '../hooks/useTaskMutations';
import TaskFilters from '../components/TaskFilters';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import type { TaskStatus, TaskPriority } from '../types/task';
import { useTasks } from '../hooks/useTasks';
import type { CreateTaskInput } from '../types/task';
import type { UpdateTaskInput } from '../types/task';
import { useDebounce } from '../hooks/useDebounce';
import { toast } from 'sonner';

function TaskPage() {

    const [editingTask, setEditingTask] =
        useState<Task | null>(null);

    const [isCreateModalOpen, setIsCreateModalOpen] =
        useState(false);

    const [page, setPage] = useState(0);

    const [size, setSize] = useState(10);

    const [search, setSearch] = useState("");

    const [status, setStatus] =
        useState<TaskStatus | "">("");

    const [priority, setPriority] =
        useState<TaskPriority | "">("");

    const [projectId, setProjectId] = useState("");

    const [sortBy, setSortBy] = useState("createdAt");

    const [direction, setDirection] =
        useState<"asc" | "desc">("desc");

    const debouncedSearch = useDebounce(search.trim(), 400);

    function resetFilters() {
        setSearch("");
        setStatus("");
        setPriority("");
        setProjectId("");
        setSortBy("createdAt");
        setDirection("desc");
        setPage(0);
    }

    const {
        tasks,
        projects,
        loading,
        error,
        totalPages,
        totalElements,
    } = useTasks(
        page,
        size,
        {
            title: debouncedSearch || undefined,
            status: status || undefined,
            priority: priority || undefined,
            projectId: projectId
                ? Number(projectId)
                : undefined,
            sortBy,
            direction
        },
        setPage
    );

    const {
        createMutation,
        updateMutation,
        deleteMutation,
        statusMutation
    } = useTaskMutations();

    async function createTask(input: CreateTaskInput) {

        await createMutation.mutateAsync(input);
        toast.success("Task created successfully");
        setIsCreateModalOpen(false);
    }

    async function updateTask(input: UpdateTaskInput) {

        if (!editingTask) {
            return;
        }

        await updateMutation.mutateAsync({
            id: editingTask.id,
            input
        });

        toast.success("Task updated successfully");

        setEditingTask(null);
    }

    const taskActionPending = deleteMutation.isPending || statusMutation.isPending;

    async function deleteTask(id: number) {

        if (!window.confirm("Delete this task?")) {
            return;
        }

        try {
            await deleteMutation.mutateAsync(id);

            toast.success("Task deleted successfully");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to delete task"
            );
        }
    }

    async function completeTask(id: number) {

        try {
            await statusMutation.mutateAsync({
                id,
                status: "COMPLETED"
            });

            toast.success("Task completed");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to complete task"
            );
        }
    }


    return (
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
                    onChange={e => { setSearch(e.target.value); setPage(0); }}
                    className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <TaskFilters
                    search={search}
                    status={status}
                    priority={priority}
                    projectId={projectId}
                    sortBy={sortBy}
                    direction={direction}
                    projects={projects}

                    onSearchChange={value => {
                        setSearch(value);
                        setPage(0);
                    }}

                    onStatusChange={value => {
                        setStatus(value);
                        setPage(0);
                    }}

                    onPriorityChange={value => {
                        setPriority(value);
                        setPage(0);
                    }}

                    onProjectChange={value => {
                        setProjectId(value);
                        setPage(0);
                    }}

                    onSortChange={value => {
                        setSortBy(value);
                        setPage(0);
                    }}

                    onToggleDirection={() => {
                        setDirection(previous =>
                            previous === "asc" ? "desc" : "asc"
                        );
                        setPage(0);
                    }}

                    onReset={resetFilters}
                />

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
                                busy={taskActionPending}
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
        </div>
    );
}

export default TaskPage;