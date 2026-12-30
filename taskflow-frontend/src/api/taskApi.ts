import type { CreateTaskInput, Task, TaskFilters, TaskStatus, UpdateTaskInput } from "../types/task";
import type { PageResponse } from "../types/page";

const BASE_URL = "http://localhost:8080/api";

export async function getTasks(): Promise<Task[]> { 
    const response = await fetch(`${BASE_URL}/tasks`)

    if (!response.ok) { 
        throw new Error("Failed to fetch tasks");
    }

    return await response.json();
}

export async function deleteTasks(id: number): Promise<void> { 
    const resopnse = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "DELETE"
    });

    if (!resopnse.ok) { 
        throw new Error("Failed to delete task");
    }
}

// For updating task status
export async function updateTaskStatus(
    id: number,
    status: TaskStatus
  ): Promise<Task> { 
      const response = await fetch(
          `${BASE_URL}/tasks/${id}/status`,
          {
              method: "PATCH",
              headers: {
                  "Content-Type": "application/json"
              },
              body: JSON.stringify({ status })
          }
      );
      if (!response.ok) { 
          throw new Error("Failed to update task status");
      }

      return await response.json();
}

export async function createTask(

    input: CreateTaskInput
): Promise<Task> { 

    const response = await fetch(`${BASE_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
    });

    if (!response.ok) { 
        throw new Error("Failed to create task");
    }
    return await response.json();
}

export async function updateTask(
    id: number,
    input: UpdateTaskInput
): Promise<Task> {

    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);

        throw new Error(
            error?.message || "Failed to update task"
        );
    }

    return await response.json();
}

export async function getPaginatedTasks(
    page: number,
    size: number,
    filters: TaskFilters
): Promise<PageResponse<Task>> { 

    const params = new URLSearchParams({
        page: String(page),
        size: String(size),
        sortBy: filters.sortBy??"createdAt",
        direction: filters.direction
    });

    if (filters.title) {
        params.set("title", filters.title);
    }

    if (filters.status) {
        params.set("status", filters.status);
    }

    if (filters.priority) {
        params.set("priority", filters.priority);
    }

    if (filters.projectId !== undefined) {
        params.set("projectId", String(filters.projectId));
    }

    const response = await fetch(
        `${BASE_URL}/tasks/paginated?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch tasks");
    }

    return await response.json();

}
