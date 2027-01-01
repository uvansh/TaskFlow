package com.learning.taskflow.dto.auth;

import com.learning.taskflow.enums.UserRole;

import java.time.LocalDateTime;

public record UserResponse(
        Long id,
        String name,
        String email,
        UserRole role,
        LocalDateTime createdAt
) { }