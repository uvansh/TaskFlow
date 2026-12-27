package com.learning.taskflow.dto.dashboard;

import com.learning.taskflow.enums.TaskStatus;

public record DashboardResponse(
        long totalTasks,
        long completedTasks,
        long pendingTasks,
        long inProgressTasks,
        long overdueTasks,
        long totalProjects,
        double completionPercentage
) { }
