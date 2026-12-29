import TaskList from '../components/TaskList';
import type { Task, CreateTaskInput } from '../types/task';
import { useState, useEffect } from "react";
import TaskForm from '../components/TaskForm';
import { getTasks, deleteTasks as deleteTaskApi } from '../api/taskApi';
import { updateTaskStatus } from '../api/taskApi';
import type { Project } from '../types/project';
import { getProjects } from '../api/projectApi';
import { createTask as createTaskApi } from "../api/taskApi";


function TaskPage() {

    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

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
    }


    return (
        <>
            <div>
                <h1>TaskFlow</h1>
                <TaskForm projects={projects} onCreate={createTask} />
                {loading ? (
                    <p>Loading tasks...</p>
                ) : error ? (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                ) : (
                    <TaskList
                        tasks={tasks}
                        onDelete={deleteTask}
                        onComplete={completeTask}
                    />
                )}
            </div>
        </>
    )
}

export default TaskPage;
