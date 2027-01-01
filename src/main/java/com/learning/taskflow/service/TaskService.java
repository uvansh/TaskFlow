package com.learning.taskflow.service;

import com.learning.taskflow.dto.common.PageResponse;
import com.learning.taskflow.dto.task.CreateTaskRequest;
import com.learning.taskflow.dto.task.TaskResponse;
import com.learning.taskflow.dto.task.UpdateTaskRequest;
import com.learning.taskflow.dto.task.UpdateTaskStatusRequest;
import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.exception.InvalidRequestException;
import com.learning.taskflow.exception.ResourceNotFoundException;
import com.learning.taskflow.mapper.ProjectMapper;
import com.learning.taskflow.mapper.TaskMapper;
import com.learning.taskflow.model.Project;
import com.learning.taskflow.model.Task;
import com.learning.taskflow.repository.ProjectRepository;
import com.learning.taskflow.repository.TaskRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.learning.taskflow.specification.TaskSpecification;

import java.util.List;
import java.util.Set;

@Service
public class TaskService {

    private static final Logger log = LoggerFactory.getLogger(TaskService.class);

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "id",
            "title",
            "status",
            "priority",
            "dueDate",
            "createdAt",
            "updatedAt"
    );

    private void validatePagination(
            int page,
            int size,
            String sortBy,
            String direction
    ) {

        if (page < 0) {
            throw new InvalidRequestException(
                    "Page number cannot be negative"
            );
        }

        if (size < 1 || size > 100) {
            throw new InvalidRequestException(
                    "Page size must be between 1 and 100"
            );
        }

        if (!ALLOWED_SORT_FIELDS.contains(sortBy)) {
            throw new InvalidRequestException(
                    "Invalid sorting field: " + sortBy
            );
        }

        if (!"asc".equalsIgnoreCase(direction)
                && !"desc".equalsIgnoreCase(direction)) {
            throw new InvalidRequestException(
                    "Sort direction must be asc or desc"
            );
        }
    }


    private final TaskRepository taskRepository;
    private final TaskMapper taskMapper;
    private final ProjectRepository projectRepository;
    private final ProjectMapper projectMapper;

    private Task findTaskOrThrow(Long id, Long ownerId){
        return taskRepository.findByIdAndProject_Owner_Id(id, ownerId)
                .orElseThrow(()->
                        new ResourceNotFoundException(
                                "Task not found with id: "+id
                        )
                );
    }

    private Project findOwnedProjectOrThrow(
            Long projectId,
            Long ownerId
    ) {
        return projectRepository
                .findByIdAndOwner_Id(projectId, ownerId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Project not found with id: " + projectId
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
            ProjectMapper projectMapper
    ){
        this.projectRepository = projectRepository;
        this.taskMapper = taskMapper;
        this.taskRepository = taskRepository;
        this.projectMapper = projectMapper;
    }

    @Transactional
    public TaskResponse createTask(
            CreateTaskRequest request,
            Long ownerId
    ){
        Project project = findOwnedProjectOrThrow(
                request.projectId(),
                ownerId
        );

        Task task = taskMapper.toEntity(request,project);
        Task savedTask = taskRepository.save(task);

        return taskMapper.toResponse(savedTask);
    }

    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long id, Long ownerId){

        return taskMapper.toResponse(findTaskOrThrow(id, ownerId));
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasks(){
        return taskRepository.findAll()
                .stream()
                .map(taskMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> getTasksByProject(
            Long projectId,
            Long ownerId
    ){
        findOwnedProjectOrThrow(projectId, ownerId);

        if(!projectRepository.existsById(projectId)){
            throw  new ResourceNotFoundException(
                    "Project not found with id: "+projectId
            );
        }

        return taskRepository.findAllByProject_IdAndProject_Owner_Id(projectId, ownerId)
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
            UpdateTaskRequest request,
            Long ownerId
    ){
        Task task = findTaskOrThrow(id, ownerId);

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
    public void deleteTask(Long id, Long ownerId){
        Task task = findTaskOrThrow(id, ownerId);
        task.getProject().getTasks().remove(task);

        taskRepository.delete(task);
    }

    @Transactional
    public TaskResponse updateTaskStatus(
            Long id,
            UpdateTaskStatusRequest request,
            Long ownerId
    ){
        Task task = findTaskOrThrow(id, ownerId);
        task.setStatus(request.status());

        taskRepository.flush();

        return taskMapper.toResponse(task);
    }

    @Transactional(readOnly = true)
    public PageResponse<TaskResponse> getPaginatedTasks(
            int page,
            int size,
            String sortBy,
            String direction,
            TaskStatus status,
            TaskPriority priority,
            Long projectId,
            String title,
            Long ownerId
    ){
        validatePagination(page,size,sortBy,direction);

        Sort sort = Sort.by(
                Sort.Direction.fromString(direction),
                sortBy
        );
        if(!"id".equals(sortBy)){
            sort = sort.and(Sort.by("id").ascending());
        }

        Pageable pageable = PageRequest.of(page, size, sort);

        Specification<Task> specification = TaskSpecification.filterTasks(
                status,priority,projectId,title,ownerId
        );

        Page<TaskResponse> result = taskRepository
                .findAll(specification, pageable)
                .map(taskMapper::toResponse);

        return PageResponse.from(result);
    }
}
