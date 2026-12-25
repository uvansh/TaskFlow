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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProjectService {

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
        if(projectRepository.existsByNameIgnoreCase(request.name())){
            throw new DuplicateResourceException("Project name already exists");
        }

        Project project = projectMapper.toEntity(request);

        Project savedProject = projectRepository.save(project);

        return projectMapper.toResponse(savedProject);
    }

    @Transactional(readOnly = true)
    public ProjectResponse getProjectById(Long id){

        return projectMapper.toResponse(findProjectOrThrow(id));
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> getAllProjects(){
        return projectRepository.findAll()
                .stream().map((project -> projectMapper.toResponse(project))).toList();
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> searchProjects(String name){
        return projectRepository.findByNameContainingIgnoreCase(name)
                .stream().map(project -> projectMapper.toResponse(project)).toList();
    }

    @Transactional
    public ProjectResponse updateProject(
            Long id,
            UpdateProjectRequest request
    ){
        Project project = findProjectOrThrow(id);
        if (projectRepository.existsByNameIgnoreCaseAndIdNot(request.name(),id)) {
            throw new DuplicateResourceException(
                    "Project name already exits"
            );
        }

        projectMapper.updateEntity(project, request);

        projectRepository.flush();

        return projectMapper.toResponse(project);
    }

    @Transactional
    public void deleteProject(Long id){
        Project project = findProjectOrThrow(id);
        if(taskRepository.existsByProject_Id(id)){
            throw new ResourceConflictException(
                    "Project contains tasks"
            );
        }

        projectRepository.delete(project);
    }

}
