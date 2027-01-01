package com.learning.taskflow.service;

import com.learning.taskflow.dto.project.CreateProjectRequest;
import com.learning.taskflow.dto.project.ProjectResponse;
import com.learning.taskflow.dto.project.UpdateProjectRequest;
import com.learning.taskflow.exception.DuplicateResourceException;
import com.learning.taskflow.exception.ResourceConflictException;
import com.learning.taskflow.exception.ResourceNotFoundException;
import com.learning.taskflow.mapper.ProjectMapper;
import com.learning.taskflow.model.Project;
import com.learning.taskflow.model.User;
import com.learning.taskflow.repository.ProjectRepository;
import com.learning.taskflow.repository.TaskRepository;
import com.learning.taskflow.repository.UserRepository;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import org.slf4j.Logger;

@Service
public class ProjectService {

    private static final Logger log = LoggerFactory.getLogger(ProjectService.class);
    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final ProjectMapper projectMapper;
    private final TaskRepository taskRepository;

    private Project findProjectOrThrow(
            Long id,
            Long ownerId
    ){
        return projectRepository
                .findByIdAndOwner_Id(id,ownerId)
                .orElseThrow(()->
                        new ResourceNotFoundException(
                                "Project not found with id: "+id
                        )
                );
    }

    public ProjectService(UserRepository userRepository, ProjectRepository projectRepository,
                          ProjectMapper projectMapper,
                          TaskRepository taskRepository
    ){
        this.userRepository = userRepository;
        this.projectRepository = projectRepository;
        this.projectMapper = projectMapper;
        this.taskRepository = taskRepository;
    }

    @Transactional
    public ProjectResponse createProject(
            CreateProjectRequest request,
            Long ownerId
    ){
        log.info("Creating project: {}",request);

        if(projectRepository.existsByNameIgnoreCaseAndOwner_Id(
                request.name(),
                ownerId
        )){
            log.error("Project name already exists with {}",request.name());
            throw new DuplicateResourceException("Project name already exists");
        }

        User owner = userRepository.findById(ownerId)
                .orElseThrow(()->
                        new ResourceNotFoundException("User not found")
                );

        Project project = projectMapper.toEntity(request);

        project.setOwner(owner);

        return projectMapper
                .toResponse(
                        projectRepository.save(project)
                );
    }

    @Transactional(readOnly = true)
    public ProjectResponse getProjectById(
            Long id,
            Long ownerId
    ){
        log.info("Retrieving project with id: {}",id);

        return projectMapper.toResponse(findProjectOrThrow(id, ownerId));
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> getAllProjects(
            Long ownerId
    ){
        log.info("Retrieving all projects.");

        return projectRepository.findAllByOwner_Id(ownerId)
                .stream()
                .map((projectMapper::toResponse))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> searchProjects(String name){
        log.info("Searching project with name: {}",name );

        return projectRepository.findByNameContainingIgnoreCase(name)
                .stream()
                .map(projectMapper::toResponse).toList();
    }

    @Transactional
    public ProjectResponse updateProject(
            Long id,
            UpdateProjectRequest request,
            Long ownerId
    ){
        log.info("Updating task with id {} as request {}",id,request);

        Project project = findProjectOrThrow(id, ownerId);
        if (projectRepository.existsByNameIgnoreCaseAndIdNot(request.name(),id)) {
            log.error("Project name already exists");
            throw new DuplicateResourceException(
                    "Project name already exists"
            );
        }

        projectMapper.updateEntity(project, request);

        projectRepository.flush();

        return projectMapper.toResponse(project);
    }

    @Transactional
    public void deleteProject(
            Long id,
            Long ownerId
    ){
        log.info("Deleted project with id {} ",id);

        Project project = findProjectOrThrow(id, ownerId);

        if(taskRepository.existsByProject_Id(id)){
            log.error("Project contains tasks");
            throw new ResourceConflictException(
                    "Project contains tasks"
            );
        }

        projectRepository.delete(project);
    }

}
