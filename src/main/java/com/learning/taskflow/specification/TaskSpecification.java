package com.learning.taskflow.specification;

import com.learning.taskflow.enums.TaskPriority;
import com.learning.taskflow.enums.TaskStatus;
import com.learning.taskflow.model.Task;
import org.springframework.data.jpa.domain.Specification;

import java.util.Locale;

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
}
