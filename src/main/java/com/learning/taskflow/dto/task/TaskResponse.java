package com.learning.taskflow.dto.task;

import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.model.Project;

import java.time.LocalDateTime;

public record TaskResponse(
        Long id,
        String title,
        String description,
        TaskStatus status,
        TaskPriority priority,
        LocalDateTime dueDate,
        Long projectId,
        String projectName,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) { }
