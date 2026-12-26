package com.learning.taskflow.repository;

import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.model.BaseModel;
import com.learning.taskflow.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.time.LocalDateTime;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long>, JpaSpecificationExecutor<Task> {
    List<Task> findAllByStatus(TaskStatus status);
    List<Task> findAllByPriority(TaskPriority priority);
    List<Task> findAllByStatusAndPriority(TaskStatus status, TaskPriority priority);
    List<Task> findAllByTitleContainingIgnoreCase(String title);
    List<Task> findAllByProject_Id(Long projectId);
    List<Task> findAllByDueDate(LocalDateTime time);
    long countAllByStatus(TaskStatus status);

    boolean existsByProject_Id(Long projectId);
}
