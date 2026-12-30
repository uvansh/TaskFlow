import { useState, useEffect } from "react";

import type { Task, TaskFilters } from "../types/task";
import type { Project } from "../types/project";

import { getPaginatedTasks } from "../api/taskApi";
import { getProjects } from "../api/projectApi";

export function useTasks(
    page: number,
    size: number,
    filters: TaskFilters,
    onPageChange: (page: number) => void
) {

    const [tasks, setTasks] = useState<Task[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const [refreshKey, setRefreshKey] = useState(0);

    const {
        title,
        status,
        priority,
        projectId,
        sortBy,
        direction
    } = filters;

    useEffect(() => {

        let cancelled = false;

        async function loadData() {
            try {
                setLoading(true);
                setError(null);

                const [taskData, projectData] =
                    await Promise.all([
                        getPaginatedTasks(page, size, {
                            title,
                            status,
                            priority,
                            projectId,
                            sortBy,
                            direction
                        }),
                        getProjects()
                    ]);

                if (cancelled) return;

                const lastPage = Math.max(
                    0, taskData.totalPages - 1
                );

                if (page > lastPage) {
                    onPageChange(lastPage);
                    return;
                }

                setTasks(taskData.content);
                setProjects(projectData);
                setTotalPages(taskData.totalPages);
                setTotalElements(taskData.totalElements);

            } catch (error) {
                if (!cancelled) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "Failed to load data"
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadData();

        return () => {
            cancelled = true;
        };

    }, [
        page,
        size,
        title,
        status,
        priority,
        projectId,
        sortBy,
        direction,
        refreshKey,
        onPageChange
    ]);

    function refreshTasks() {
        setRefreshKey(previous => previous + 1);
    }

    return {
        tasks,
        projects,
        loading,
        error,
        totalPages,
        totalElements,
        refreshTasks
    };
}