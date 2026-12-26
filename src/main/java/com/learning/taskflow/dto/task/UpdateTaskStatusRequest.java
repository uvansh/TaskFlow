package com.learning.taskflow.dto.task;

import com.learning.taskflow.enums.TaskStatus;

public record UpdateTaskStatusRequest(
        TaskStatus status
) { }
