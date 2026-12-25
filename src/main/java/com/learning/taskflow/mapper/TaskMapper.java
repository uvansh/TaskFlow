package com.learning.taskflow.mapper;

import com.learning.taskflow.dto.task.CreateTaskRequest;
import com.learning.taskflow.dto.task.TaskResponse;
import com.learning.taskflow.dto.task.UpdateTaskRequest;
import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.model.Project;
import com.learning.taskflow.model.Task;
import org.springframework.stereotype.Component;

@Component
public class TaskMapper {

    public Task toEntity(
            CreateTaskRequest request,
            Project project
    ){
        Task task = new Task();

        project.addTask(task);
        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setPriority(request.priority()!=null
                ? request.priority()
                : TaskPriority.MEDIUM
        );
        task.setStatus(TaskStatus.PENDING);
        task.setDueDate(request.dueDate());

        return task;
    }

    public TaskResponse toResponse(Task task){
        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus(),
                task.getPriority(),
                task.getDueDate(),
                task.getProject().getId(),
                task.getProject().getName(),
                task.getCreatedAt(),
                task.getUpdatedAt()
        );
    }

    public void updateEntity(
            Task task,
            UpdateTaskRequest request
    ){
        task.setTitle(request.title());
        task.setDueDate(request.dueDate());
        task.setStatus(request.status());
        task.setPriority(request.priority());
        task.setDescription(request.description());
    }

}
