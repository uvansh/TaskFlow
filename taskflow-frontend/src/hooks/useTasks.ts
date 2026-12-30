import { useEffect } from "react";

import {
    useQuery,
} from "@tanstack/react-query";

import type { TaskFilters } from "../types/task";
import { getPaginatedTasks } from "../api/taskApi";
import { getProjects } from "../api/projectApi";

export function useTasks(
    page: number,
    size: number,
    filters: TaskFilters,
    onPageChange: (page: number) => void
) {

    const taskQuery = useQuery({
        queryKey: ["tasks", page, size, filters],

        queryFn: () =>
            getPaginatedTasks(page, size, filters),

        staleTime: 30_000
    });

    const projectQuery = useQuery({
        queryKey: ["projects"],
        queryFn: getProjects
    });

    const lastPage = taskQuery.data
        ? Math.max(0, taskQuery.data.totalPages - 1)
        : null;

    const pageOutOfRange =
        lastPage !== null && page > lastPage;

    useEffect(() => {
        if (lastPage !== null && page > lastPage) {
            onPageChange(lastPage);
        }
    }, [page, lastPage, onPageChange]);


    return {
        tasks: taskQuery.data?.content ?? [],
        projects: projectQuery.data ?? [],

        loading:
            taskQuery.isPending ||
            projectQuery.isPending ||
            pageOutOfRange,

        error:
            taskQuery.error?.message ??
            projectQuery.error?.message ??
            null,

        totalPages: taskQuery.data?.totalPages ?? 0,
        totalElements: taskQuery.data?.totalElements ?? 0,
    };
}