package com.learning.taskflow.dto.task;

import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public record UpdateTaskRequest(

        @NotBlank(message = "Title cannot be blank")
        @Size(max=150, message = "Title cannot exceed 150 characters")
        String title,

        @Size(max=2000, message = "Description cannot exceed 2000 characters")
        String description,

        @NotBlank(message = "Status cannot be empty")
        TaskStatus status,

        @NotBlank(message = "Priority cannot be empty")
        TaskPriority priority,

        LocalDateTime dueDate,

        @Positive
        Long projectId
) { }
