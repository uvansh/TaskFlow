import type { CreateTaskInput, Task, TaskFilters, TaskStatus, UpdateTaskInput } from "../types/task";
import type { PageResponse } from "../types/page";
import apiClient from "./apiClient";


export async function getTasks(): Promise<Task[]> { 
    const response = await apiClient.get<Task[]>("/tasks");

    return response.data;
}

export async function deleteTask(id: number): Promise<void> {
    await apiClient.delete(`/tasks/${id}`);
}

// For updating task status
export async function updateTaskStatus(
    id: number,
    status: TaskStatus
  ): Promise<Task> { 
    const response = await apiClient.patch<Task>(
        `/tasks/${id}/status`,
        { status }
    );

    return response.data;
}

export async function createTask(

    input: CreateTaskInput
): Promise<Task> { 

    const response = await apiClient.post<Task>("/tasks",input)

    return response.data;
}

export async function updateTask(
    id: number,
    input: UpdateTaskInput
): Promise<Task> {

    const response = await apiClient.put<Task>(
        `/tasks/${id}`,
        input
    );

    return response.data;
}

export async function getPaginatedTasks(
    page: number,
    size: number,
    filters: TaskFilters
): Promise<PageResponse<Task>> { 

    const response = await apiClient.get<PageResponse<Task>>(
        "/tasks/paginated",
        {
            params: {
                page,
                size,
                ...filters
            }
        }
    );
    return response.data;
}