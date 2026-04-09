package com.taskmanager.repository;

import com.taskmanager.model.entity.Priority;
import com.taskmanager.model.entity.Task;
import com.taskmanager.model.entity.TaskStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
    Page<Task> findByStatusAndPriority(TaskStatus status, Priority priority, Pageable pageable);
    Page<Task> findByStatus(TaskStatus status, Pageable pageable);
    Page<Task> findByPriority(Priority priority, Pageable pageable);
    Page<Task> findAll(Pageable pageable);
}
