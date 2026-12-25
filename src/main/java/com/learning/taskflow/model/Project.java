package com.learning.taskflow.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.util.ArrayList;
import java.util.List;

@Entity
@EntityListeners(AuditingEntityListener.class)
public class Project extends BaseModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Max(value = 100, message = "Name can not exceed 100 characters")
    @NotBlank(message="Name cannot be empty")
    private String name;

    @Max(value=1000, message = "Description cannot exceed 1000 characters.")
    private String description;

    @OneToMany(mappedBy = "project",fetch = FetchType.LAZY)
    private List<Task> tasks = new ArrayList<>();

    public Project() {
    }

    public void addTask(Task task){
        tasks.add(task);
        task.setProject(this);
    }

    public List<Task> getTasks() {
        return tasks;
    }

    public void setTasks(List<Task> tasks) {
        this.tasks = tasks;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
