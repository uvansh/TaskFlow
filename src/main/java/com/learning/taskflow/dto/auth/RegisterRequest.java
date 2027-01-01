package com.learning.taskflow.dto.auth;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.nio.charset.StandardCharsets;


public record RegisterRequest(

        @NotBlank(message = "Name is required")
        @Size(max=100)
        String name,

        @NotBlank(message = "Email is required")
        @Email
        @Size(max=254)
        String email,

        @NotBlank(message = "Password is required")
        @Size(min=8, message = "Password must contain at least 8 characters")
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
