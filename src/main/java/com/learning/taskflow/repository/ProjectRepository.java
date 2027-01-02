package com.learning.taskflow.repository;

import com.learning.taskflow.model.Project;
import com.learning.taskflow.model.User;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByNameContainingIgnoreCase(String keyword);
    boolean existsByNameIgnoreCase(String name);

    boolean existsByNameIgnoreCaseAndIdNot(String name, Long id);

    Optional<Project> findByIdAndOwner_Id(
            Long id,
            Long ownerId
    );

    List<Project> findAllByOwner_Id(
            Long ownerId
    );

    List<Project> findByOwner_IdAndNameContainingIgnoreCase(
            Long ownerId,
            String name
    );

    boolean existsByNameIgnoreCaseAndOwner_Id(
            String name,
            Long ownerId
    );

    long countByOwner_Id(Long ownerId);

    boolean existsByNameIgnoreCaseAndOwner_IdAndIdNot(
            String name,
            Long ownerId,
            Long id
    );

    Long owner(User owner);

    Long owner(User owner);
}
