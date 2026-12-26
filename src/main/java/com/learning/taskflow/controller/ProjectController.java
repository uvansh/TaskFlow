package com.learning.taskflow.controller;

import com.learning.taskflow.dto.project.CreateProjectRequest;
import com.learning.taskflow.dto.project.ProjectResponse;
import com.learning.taskflow.dto.project.UpdateProjectRequest;
import com.learning.taskflow.dto.task.TaskResponse;
import com.learning.taskflow.service.ProjectService;
import com.learning.taskflow.service.TaskService;
import jakarta.validation.Valid;
import org.apache.coyote.Response;
import org.springframework.http.ResponseEntity;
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
            @Valid @RequestBody CreateProjectRequest request
    ){
        ProjectResponse response = projectService.createProject(request);

        return ResponseEntity
                .created(URI.create("/api/projects/" + response.id()))
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<ProjectResponse>> getProjects(){
        List<ProjectResponse> projects = projectService.getAllProjects();

        return ResponseEntity.ok(projects);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProjectResponse> getProjectById(
            @PathVariable Long id
    ){
        return ResponseEntity.ok(projectService.getProjectById(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProjectResponse>> searchProjects(
            @RequestBody String name
    ){
        return ResponseEntity.ok(projectService.searchProjects(name));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProjectResponse> updateProject(
            @PathVariable Long id,
            @RequestBody UpdateProjectRequest request
    ){
        ProjectResponse project = projectService.updateProject(id,request);

        return ResponseEntity.ok(project);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(
            @PathVariable Long id
    ){
        projectService.deleteProject(id);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/tasks")
    public ResponseEntity<List<TaskResponse>> getProjectTasks(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                taskService.getTasksByProject(id)
        );
    }
}
