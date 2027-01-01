package com.learning.taskflow.service;

import com.learning.taskflow.dto.auth.AuthResponse;
import com.learning.taskflow.dto.auth.LoginRequest;
import com.learning.taskflow.dto.auth.RegisterRequest;
import com.learning.taskflow.dto.auth.UserResponse;
import com.learning.taskflow.enums.UserRole;
import com.learning.taskflow.exception.DuplicateResourceException;
import com.learning.taskflow.exception.ResourceNotFoundException;
import com.learning.taskflow.mapper.UserMapper;
import com.learning.taskflow.model.User;
import com.learning.taskflow.repository.UserRepository;
import com.learning.taskflow.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Value("${app.jwt.expiration}")
    private long expiration;

    public AuthResponse login(LoginRequest request){

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        email,
                        request.password()
                )
        );

        User user = userRepository
                .findByEmailIgnoreCase(authentication.getName())
                .orElseThrow(()->
                        new ResourceNotFoundException(
                                "User not found"
                        )
                );
        String token = jwtService.generateToken(user);

        return new AuthResponse(
                token,
                "Bearer",
                expiration
        );
    }

    @Transactional
    public UserResponse register(RegisterRequest request){

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if(userRepository.existsByEmailIgnoreCase(email)){
            throw new DuplicateResourceException(
                    "Email is already registered"
            );
        }
        User user = new User();

        user.setName(request.name().trim());
        user.setEmail(email);
        user.setPasswordHash(
                passwordEncoder.encode(request.password())
        );
        user.setRole(UserRole.USER);
        User savedUser = userRepository.save(user);

        return userMapper.toResponse(savedUser);
    }
}