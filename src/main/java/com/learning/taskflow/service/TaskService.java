package com.learning.taskflow.service;

import com.learning.taskflow.dto.task.CreateTaskRequest;
import com.learning.taskflow.dto.task.TaskResponse;
import com.learning.taskflow.exception.ResourceNotFoundException;
import com.learning.taskflow.mapper.TaskMapper;
import com.learning.taskflow.model.Project;
import com.learning.taskflow.repository.ProjectRepository;
import com.learning.taskflow.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final TaskMapper taskMapper;
    private final ProjectRepository projectRepository;

    public TaskService(
            TaskRepository taskRepository,
            TaskMapper taskMapper,
            ProjectRepository projectRepository
    ){
        this.projectRepository = projectRepository;
        this.taskMapper = taskMapper;
        this.taskRepository = taskRepository;
    }

    @Transactional
    public TaskResponse createTask(
            CreateTaskRequest request
    ){
        Project project = projectRepository
                .findById(request.projectId())
                .orElseThrow(()->
                        new ResourceNotFoundException(
                                "Project not found with id: "
                                + request.projectId()
                        )
                );

    }
}
