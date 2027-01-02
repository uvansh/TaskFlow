package com.learning.taskflow.service;

import com.learning.taskflow.dto.dashboard.DashboardResponse;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.repository.ProjectRepository;
import com.learning.taskflow.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
public class DashboardService {

    private final TaskRepository taskRepository;
    private final ProjectRepository projectRepository;

    public DashboardService(TaskRepository taskRepository,
                            ProjectRepository projectRepository
    ){
        this.taskRepository = taskRepository;
        this.projectRepository = projectRepository;
    }


    @Transactional(readOnly = true)
    public DashboardResponse getDashboardStatus(Long ownerId){
        long totalTasks = taskRepository.countByProject_Owner_Id(ownerId);
        long completedTasks = taskRepository.countByProject_Owner_IdAndStatus(ownerId, TaskStatus.COMPLETED);
        long pendingTasks = taskRepository.countByProject_Owner_IdAndStatus(ownerId, TaskStatus.PENDING);
        long inProgressTasks = taskRepository.countByProject_Owner_IdAndStatus(ownerId, TaskStatus.IN_PROGRESS);
        long overdueTasks = taskRepository.countByProject_Owner_IdAndDueDateBeforeAndStatusNot(
                ownerId,
                LocalDate.now().atStartOfDay(),
                TaskStatus.COMPLETED
        );
        long totalProjects = projectRepository.countByOwner_Id(ownerId);
        double completionPercentage = totalTasks == 0
                ? 0.0
                : (completedTasks*100.0)/totalTasks;

        return new DashboardResponse(
                totalTasks,
                completedTasks,
                pendingTasks,
                inProgressTasks,
                overdueTasks,
                totalProjects,
                completionPercentage
        );
    }

}
