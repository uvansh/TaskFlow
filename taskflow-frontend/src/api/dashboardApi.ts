import type { DashboardResponse } from "../types/dashboard";

const BASE_URL = "http://localhost:8080/api";

export async function getDashboardStats(): Promise<DashboardResponse> { 
    const reponse = await fetch(`${BASE_URL}/dashboard`);

    if (!reponse.ok) { 
        throw new Error("Failed to fetch dashboard statistics");
    }
    return await reponse.json();
}