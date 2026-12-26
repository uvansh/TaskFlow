package com.learning.taskflow.dto.task;

import com.learning.taskflow.enums.TaskPriority;
import jakarta.validation.constraints.*;

import java.time.LocalDateTime;

public record CreateTaskRequest(

        @NotBlank(message="Task title is required")
        @Size(max=150, message = "Title can not exceed 150 characters")
        String title,

        @Size(max=2000, message = "Title description can not exceed 2000 characters")
        String description,

        TaskPriority priority,

        @FutureOrPresent(message = "Due date cannot be in the past")
        LocalDateTime dueDate,

        @Positive
        Long projectId
) { }
