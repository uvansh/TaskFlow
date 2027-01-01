package com.learning.taskflow.mapper;

import com.learning.taskflow.dto.auth.UserResponse;
import com.learning.taskflow.model.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    public UserResponse toResponse(User user){
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getCreatedAt()
        );
    }
}