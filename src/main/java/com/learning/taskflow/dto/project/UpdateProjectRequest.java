package com.learning.taskflow.dto.project;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateProjectRequest(

        @NotBlank(message = "Project name is required")
        @Size(max=150, message = "Project name cannot exceed 150 characters")
        String name,

        @Size(max=1000, message = "Project description cannot exceed 1000 characters")
        String description
) { }
