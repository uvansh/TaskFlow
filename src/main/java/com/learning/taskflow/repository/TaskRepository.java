package com.learning.taskflow.repository;

import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.model.Task;
import org.jspecify.annotations.NonNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long>, JpaSpecificationExecutor<Task> {
    List<Task> findAllByStatus(TaskStatus status);
    List<Task> findAllByPriority(TaskPriority priority);
    List<Task> findAllByStatusAndPriority(TaskStatus status, TaskPriority priority);
    List<Task> findAllByTitleContainingIgnoreCase(String title);
    List<Task> findAllByProject_Id(Long projectId);
    List<Task> findAllByDueDate(LocalDateTime time);
    long countByStatus(TaskStatus status);
    long countByDueDateBeforeAndStatusNot(
            LocalDateTime date,
            TaskStatus status
    );

    boolean existsByProject_Id(Long projectId);

    @Override
    @EntityGraph(attributePaths = "project")
    Page<Task> findAll(
            @NonNull Specification<Task> spec,
            @NonNull Pageable pageable
    );

    Optional<Task> findByIdAndProject_Owner_Id(
            Long id,
            Long ownerId
    );

    List<Task> findAllByProject_Owner_Id(
            Long ownerId
    );

    List<Task> findAllByProject_IdAndProject_Owner_Id(
            Long projectId,
            Long ownerId
    );

    List<Task> findAllByTitleContainingIgnoreCaseAndProject_Owner_Id(
            String title,
            Long ownerId
    );

    long countByProject_Owner_Id(Long ownerId);

    long countByProject_Owner_IdAndStatus(
            Long ownerId,
            TaskStatus status
    );

    long countByProject_Owner_IdAndDueDateBeforeAndStatusNot(
            Long ownerId,
            LocalDateTime date,
            TaskStatus status
    );
}
