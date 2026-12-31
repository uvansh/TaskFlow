import {
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus
} from "../api/taskApi";

import type {
    UpdateTaskInput,
    TaskStatus
} from "../types/task";

export function useTaskMutations() {

    const queryClient = useQueryClient();

    async function invalidateTasks() {

        await Promise.all([
            queryClient.invalidateQueries({
                queryKey: ["tasks"]
            }),
    
            queryClient.invalidateQueries({
                queryKey: ["dashboard"]
            })
        ]);
    }
    const createMutation = useMutation({
        mutationFn: createTask,
        onSuccess: invalidateTasks
    });

    const updateMutation = useMutation({
        mutationFn: (
            { id, input }: {
                id: number;
                input: UpdateTaskInput;
            }
        ) => updateTask(id, input),

        onSuccess: invalidateTasks
    });

    const deleteMutation = useMutation({
        mutationFn: deleteTask,
        onSuccess: invalidateTasks
    });

    const statusMutation = useMutation({
        mutationFn: (
            { id, status }: {
                id: number;
                status: TaskStatus;
            }
        ) => updateTaskStatus(id, status),

        onSuccess: invalidateTasks
    });

    return {
        createMutation,
        updateMutation,
        deleteMutation,
        statusMutation
    };
}