package com.learning.taskflow.dto.auth;

public record AuthResponse(
        String accessToken,
        String tokenType,
        long expiresIn
) { }
