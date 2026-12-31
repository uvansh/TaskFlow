import {
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    createProject,
    updateProject,
    deleteProject
} from "../api/projectApi";

import type { UpdateProjectInput } from "../types/project";

export function useProjectMutations() {

    const queryClient = useQueryClient();

    async function invalidateProjects() {

        await Promise.all([
            queryClient.invalidateQueries({
                queryKey: ["projects"]
            }),

            queryClient.invalidateQueries({
                queryKey: ["tasks"]
            }),

            queryClient.invalidateQueries({
                queryKey: ["dashboard"]
            })
        ]);
    }

    const createMutation = useMutation({
        mutationFn: createProject,
        onSuccess: invalidateProjects
    });

    const updateMutation = useMutation({
        mutationFn: (
            { id, input }: {
                id: number;
                input: UpdateProjectInput;
            }
        ) => updateProject(id, input),

        onSuccess: invalidateProjects
    });

    const deleteMutation = useMutation({
        mutationFn: deleteProject,
        onSuccess: invalidateProjects
    });

    return {
        createMutation,
        updateMutation,
        deleteMutation
    };
}