package com.learning.taskflow.service;

import com.learning.taskflow.dto.task.CreateTaskRequest;
import com.learning.taskflow.dto.task.TaskResponse;
import com.learning.taskflow.dto.task.UpdateTaskRequest;
import com.learning.taskflow.dto.task.UpdateTaskStatusRequest;
import com.learning.taskflow.exception.ResourceNotFoundException;
import com.learning.taskflow.mapper.ProjectMapper;
import com.learning.taskflow.mapper.TaskMapper;
import com.learning.taskflow.model.Project;
import com.learning.taskflow.model.Task;
import com.learning.taskflow.repository.ProjectRepository;
import com.learning.taskflow.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final TaskMapper taskMapper;
    private final ProjectRepository projectRepository;
    private final ProjectMapper projectMapper;

    private Task findTaskOrThrow(Long id){
        return taskRepository.findById(id)
                .orElseThrow(()->
                        new ResourceNotFoundException(
                                "Task not found with id: "+id
                        )
                );
    }

    private void reassignProject(
            Task task,
            Project newProject
    ){
        Project oldProject = task.getProject();

        if(oldProject.getId().equals(newProject.getId())){
            return;
        }

        oldProject.getTasks().remove(task);

        newProject.addTask(task);

    }

    public TaskService(
            TaskRepository taskRepository,
            TaskMapper taskMapper,
            ProjectRepository projectRepository,
            ProjectMapper projectMapper){
        this.projectRepository = projectRepository;
        this.taskMapper = taskMapper;
        this.taskRepository = taskRepository;
        this.projectMapper = projectMapper;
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

        Task task = taskMapper.toEntity(request,project);
        Task savedTask = taskRepository.save(task);

        return taskMapper.toResponse(savedTask);
    }

    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long id){

        return taskMapper.toResponse(findTaskOrThrow(id));
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasks(){
        return taskRepository.findAll()
                .stream()
                .map(taskMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> getTasksByProject(Long projectId){
        if(!projectRepository.existsById(projectId)){
            throw  new ResourceNotFoundException(
                    "Project not found with id: "+projectId
            );
        }

        return taskRepository.findAllByProject_Id(projectId)
                .stream()
                .map(taskMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> searchTasks(String title){
        return taskRepository.findAllByTitleContainingIgnoreCase(title)
                .stream()
                .map(taskMapper::toResponse)
                .toList();
    }

    @Transactional
    public TaskResponse updateTask(
            Long id,
            UpdateTaskRequest request
    ){
        Task task = findTaskOrThrow(id);

        Project newProject = projectRepository.findById(request.projectId())
                .orElseThrow(()->
                        new ResourceNotFoundException(
                                "Project not found with id: "+
                                        request.projectId()
                        )
                );

        taskMapper.updateEntity(task,request);

        reassignProject(task,newProject);

        taskRepository.flush();

        return taskMapper.toResponse(task);
    }

    @Transactional
    public void deleteTask(Long id){
        Task task = findTaskOrThrow(id);
        task.getProject().getTasks().remove(task);

        taskRepository.delete(task);
    }

    @Transactional
    public TaskResponse updateTaskStatus(
            Long id,
            UpdateTaskStatusRequest request
    ){
        Task task = findTaskOrThrow(id);
        task.setStatus(request.status());

        taskRepository.flush();

        return taskMapper.toResponse(task);
    }
}
