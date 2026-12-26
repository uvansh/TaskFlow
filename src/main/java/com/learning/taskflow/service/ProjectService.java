package com.learning.taskflow.service;

import com.learning.taskflow.dto.project.CreateProjectRequest;
import com.learning.taskflow.dto.project.ProjectResponse;
import com.learning.taskflow.dto.project.UpdateProjectRequest;
import com.learning.taskflow.exception.DuplicateResourceException;
import com.learning.taskflow.exception.ResourceConflictException;
import com.learning.taskflow.exception.ResourceNotFoundException;
import com.learning.taskflow.mapper.ProjectMapper;
import com.learning.taskflow.model.Project;
import com.learning.taskflow.repository.ProjectRepository;
import com.learning.taskflow.repository.TaskRepository;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import org.slf4j.Logger;

@Service
public class ProjectService {

    private static final Logger log = LoggerFactory.getLogger(ProjectService.class);

    private final ProjectRepository projectRepository;
    private final ProjectMapper projectMapper;
    private final TaskRepository taskRepository;

    private Project findProjectOrThrow(Long id){
        return projectRepository.findById(id)
                .orElseThrow(()->
                        new ResourceNotFoundException(
                                "Project not found with id: "+id
                        )
                );
    }

    public ProjectService(ProjectRepository projectRepository,
                          ProjectMapper projectMapper,
                          TaskRepository taskRepository
    ){
        this.projectRepository = projectRepository;
        this.projectMapper = projectMapper;
        this.taskRepository = taskRepository;
    }

    @Transactional
    public ProjectResponse createProject(
            CreateProjectRequest request
    ){

        log.info("Creating project: {}",request);

        if(projectRepository.existsByNameIgnoreCase(request.name())){
            log.error("Project name already exists with {}",request.name());
            throw new DuplicateResourceException("Project name already exists");
        }

        Project project = projectMapper.toEntity(request);

        Project savedProject = projectRepository.save(project);

        return projectMapper.toResponse(savedProject);
    }

    @Transactional(readOnly = true)
    public ProjectResponse getProjectById(Long id){
        log.info("Retrieving project with id: {}",id);

        return projectMapper.toResponse(findProjectOrThrow(id));
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> getAllProjects(){
        log.info("Retrieving all projects.");

        return projectRepository.findAll()
                .stream()
                .map((projectMapper::toResponse)).toList();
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
            UpdateProjectRequest request
    ){
        log.info("Updating task with id {} as request {}",id,request);

        Project project = findProjectOrThrow(id);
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
    public void deleteProject(Long id){
        log.info("Deleted project with id {} ",id);

        Project project = findProjectOrThrow(id);

        if(taskRepository.existsByProject_Id(id)){
            log.error("Project contains tasks");
            throw new ResourceConflictException(
                    "Project contains tasks"
            );
        }

        projectRepository.delete(project);
    }

}
