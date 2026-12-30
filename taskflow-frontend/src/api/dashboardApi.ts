import type { DashboardResponse } from "../types/dashboard";
import apiClient from "./apiClient";

export async function getDashboardStats(): Promise<DashboardResponse> { 
    const reponse = await apiClient.get("/dashboard");

    return reponse.data;
}