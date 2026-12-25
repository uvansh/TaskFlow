package com.learning.taskflow.dto.project;

public record CreateProjectRequest(
        String name,
        String description
) { }
