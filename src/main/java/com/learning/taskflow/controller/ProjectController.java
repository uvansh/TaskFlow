package com.learning.taskflow.controller;

import com.learning.taskflow.dto.project.CreateProjectRequest;
import com.learning.taskflow.dto.project.ProjectResponse;
import com.learning.taskflow.dto.project.UpdateProjectRequest;
import com.learning.taskflow.dto.task.TaskResponse;
import com.learning.taskflow.service.ProjectService;
import com.learning.taskflow.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    private final ProjectService projectService;
    private final TaskService taskService;

    public ProjectController(
            ProjectService projectService,
            TaskService taskService
    ){
        this.projectService = projectService;
        this.taskService = taskService;
    }

    @PostMapping
    public ResponseEntity<ProjectResponse> createProject(
            @Valid @RequestBody CreateProjectRequest request,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        ProjectResponse response = projectService.createProject(request, ownerId);

        return ResponseEntity
                .created(URI.create("/api/projects/" + response.id()))
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<ProjectResponse>> getProjects(
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());

        List<ProjectResponse> projects = projectService.getAllProjects(ownerId);

        return ResponseEntity.ok(projects);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProjectResponse> getProjectById(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        return ResponseEntity.ok(projectService.getProjectById(id, ownerId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProjectResponse>> searchProjects(
            @Valid @RequestBody String name
    ){
        return ResponseEntity.ok(projectService.searchProjects(name));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProjectResponse> updateProject(
            @PathVariable Long id,
            @Valid @RequestBody UpdateProjectRequest request,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());
        ProjectResponse project = projectService.updateProject(id,request, ownerId);

        return ResponseEntity.ok(project);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt
    ){
        Long ownerId = Long.valueOf(jwt.getSubject());

        projectService.deleteProject(id, ownerId);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/tasks")
    public ResponseEntity<List<TaskResponse>> getProjectTasks(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt
    ) {
        Long ownerId = Long.valueOf(jwt.getSubject());
        return ResponseEntity.ok(
                taskService.getTasksByProject(id, ownerId)
        );
    }
}
