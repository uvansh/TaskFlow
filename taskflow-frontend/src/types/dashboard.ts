export interface DashboardResponse { 
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    inProgressTasks: number;
    overdueTasks: number;
    totalProjects: number;
    completionPercentage: number;
}