package com.learning.taskflow.specification;

import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.model.Task;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.Locale;
import jakarta.persistence.criteria.Predicate;

import java.util.List;

public class TaskSpecification {
    public static Specification<Task> hasStatus(TaskStatus status){
        return (root,query,criteriaBuilder)->
                criteriaBuilder.equal(
                        root.get("status"),
                        status
                );
    }

    public static Specification<Task> hasPriority(TaskPriority priority){
        return(root,query,criteriaBuilder)->
                criteriaBuilder.equal(
                        root.get("priority"),
                        priority
                );
    }

    public static Specification<Task> belongsToOwner(
            Long ownerId
    ) {

        return (root, query, cb) ->
                cb.equal(
                        root.get("project")
                                .get("owner")
                                .get("id"),
                        ownerId
                );
    }

    public static Specification<Task> belongsToProject(Long projectId){
        return (root,query,criteriaBuilder)->
                criteriaBuilder.equal(
                        root.get("project").get("id"),
                        projectId
                );
    }

    public static Specification<Task> titleContains(String title){
        return (root,query,criteriaBuilder)->
                criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("title")),
                        "%"+title.toLowerCase(Locale.ROOT)+"%"
                );
    }

    public static Specification<Task> filterTasks(
            TaskStatus status,
            TaskPriority priority,
            Long projectId,
            String title,
            Long ownerId
    ) {

        Specification<Task> spec = belongsToOwner(ownerId);

        if (status != null) {
            spec = spec.and(hasStatus(status));
        }

        if (priority != null) {
            spec = spec.and(hasPriority(priority));
        }

        if (projectId != null) {
            spec = spec.and(belongsToProject(projectId));
        }

        if (title != null && !title.isBlank()) {
            spec = spec.and(titleContains(title));
        }

        return spec;
    }
}
