package com.learning.taskflow.dto.task;

import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;

import java.time.LocalDateTime;

public record UpdateTaskRequest(
        String title,
        String description,
        TaskStatus status,
        TaskPriority priority,
        LocalDateTime dueDate,
        Long projectId
) { }
