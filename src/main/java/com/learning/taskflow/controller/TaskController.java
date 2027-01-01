package com.learning.taskflow.controller;


import com.learning.taskflow.dto.common.PageResponse;
import com.learning.taskflow.dto.task.CreateTaskRequest;
import com.learning.taskflow.dto.task.TaskResponse;
import com.learning.taskflow.dto.task.UpdateTaskRequest;
import com.learning.taskflow.dto.task.UpdateTaskStatusRequest;
import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.model.Task;
import com.learning.taskflow.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService){
        this.taskService = taskService;
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskResponse> updateTaskStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTaskStatusRequest request,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        return ResponseEntity.ok(
                taskService
                        .updateTaskStatus(id,request,ownerId)
        );
    }

    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAllTasks(){
        return ResponseEntity.ok(taskService.getAllTasks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTaskById(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        return ResponseEntity.ok(taskService.getTaskById(id,ownerId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<TaskResponse>> searchTasks(
            @RequestParam String title
    ){
        return ResponseEntity.ok(taskService.searchTasks(title));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTaskRequest request,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        return ResponseEntity.ok(taskService.updateTask(id,request, ownerId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable Long id,
        @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        taskService.deleteTask(id,ownerId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping
    public ResponseEntity<TaskResponse> createTask(
            @Valid @RequestBody CreateTaskRequest request,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        TaskResponse response = taskService.createTask(request, ownerId);
        return ResponseEntity
                .created(URI.create("/api/tasks/"+response.id()))
                .body(response);
    }

    @GetMapping("/paginated")
    public ResponseEntity<PageResponse<TaskResponse>> getPaginatedTasks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction,
            @RequestParam(required = false) TaskStatus status,
            @RequestParam(required = false) TaskPriority priority,
            @RequestParam(required = false) Long projectId,
            @RequestParam(required = false) String title,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());

        return ResponseEntity.ok(taskService.getPaginatedTasks(
                page, size, sortBy, direction,
                status, priority, projectId, title, ownerId
        ));
    }
}
