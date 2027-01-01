package com.learning.taskflow.dto.auth;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.validation.constraints.*;

import java.nio.charset.StandardCharsets;

public record LoginRequest(

        @NotBlank
        @Email
        String email,

        @NotBlank
        String password
) {
        @JsonIgnore
        @AssertTrue(message = "Password must not exceed 72 bytes")
        public boolean isPasswordLengthValid(){
                return password==null ||
                        password.getBytes(StandardCharsets.UTF_8)
                                .length<=72;
        }
}
