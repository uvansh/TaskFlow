package com.learning.taskflow.dto.task;

import com.learning.taskflow.enums.TaskPriority;

import java.time.LocalDateTime;

public record CreateTaskRequest(
        String title,
        String description,
        TaskPriority priority,
        LocalDateTime dueDate,
        Long projectId
) { }
