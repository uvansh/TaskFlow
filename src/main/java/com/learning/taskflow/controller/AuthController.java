package com.learning.taskflow.controller;

import com.learning.taskflow.dto.auth.AuthResponse;
import com.learning.taskflow.dto.auth.LoginRequest;
import com.learning.taskflow.dto.auth.RegisterRequest;
import com.learning.taskflow.dto.auth.UserResponse;
import com.learning.taskflow.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(
            @Valid @RequestBody RegisterRequest request
    ){
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(authService.register(request));
    }

    @GetMapping("/csrf")
    public CsrfToken csrf(CsrfToken token){
        return token;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request
    ){
        try{
            return ResponseEntity.ok(
                    authService.login(request)
            );
        } catch(BadCredentialsException ex){
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .build();
        }
    }
}