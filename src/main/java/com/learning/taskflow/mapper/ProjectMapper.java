package com.learning.taskflow.mapper;

import com.learning.taskflow.dto.project.CreateProjectRequest;
import com.learning.taskflow.dto.project.ProjectResponse;
import com.learning.taskflow.dto.project.UpdateProjectRequest;
import com.learning.taskflow.model.Project;
import org.springframework.stereotype.Component;

@Component
public class ProjectMapper {

    public Project toEntity(CreateProjectRequest request){
        Project project = new Project();

        project.setName(request.name());
        project.setDescription(request.description());

        return project;
    }

    public ProjectResponse toResponse(Project project){
        return new ProjectResponse(
                project.getId(),
                project.getName(),
                project.getDescription(),
                project.getCreatedAt(),
                project.getUpdatedAt()
        );
    }

    public void updateEntity(
            Project project,
            UpdateProjectRequest request
    ){
        project.setName(request.name());
        project.setDescription(request.description());
    }
}
