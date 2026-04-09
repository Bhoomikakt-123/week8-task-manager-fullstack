package com.taskmanager.service;

import com.taskmanager.dto.CreateTaskRequest;
import com.taskmanager.dto.TaskDto;
import com.taskmanager.dto.UpdateTaskRequest;
import com.taskmanager.dto.UserDto;
import com.taskmanager.model.entity.*;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final WebSocketService webSocketService;

    public Page<TaskDto> getTasks(String status, String priority, Long assigneeId, Pageable pageable, User currentUser) {
        Page<Task> page;
        if (status != null && priority != null) {
            page = taskRepository.findByStatusAndPriority(TaskStatus.valueOf(status), Priority.valueOf(priority), pageable);
        } else if (status != null) {
            page = taskRepository.findByStatus(TaskStatus.valueOf(status), pageable);
        } else if (priority != null) {
            page = taskRepository.findByPriority(Priority.valueOf(priority), pageable);
        } else {
            page = taskRepository.findAll(pageable);
        }
        return page.map(this::toDto);
    }

    public TaskDto getTaskById(Long id) {
        return toDto(findTask(id));
    }

    @Transactional
    public TaskDto createTask(CreateTaskRequest request, User currentUser) {
        User assignee = request.assigneeId() != null ? userRepository.findById(request.assigneeId()).orElse(null) : null;
        Task task = Task.builder()
                .title(request.title())
                .description(request.description())
                .priority(Priority.valueOf(request.priority()))
                .status(TaskStatus.TODO)
                .dueDate(request.dueDate())
                .assignee(assignee)
                .createdBy(currentUser)
                .build();
        Task saved = taskRepository.save(task);
        TaskDto dto = toDto(saved);
        webSocketService.sendTaskEvent("TASK_CREATED", dto);
        return dto;
    }

    @Transactional
    public TaskDto updateTask(Long id, UpdateTaskRequest request, User currentUser) {
        Task task = findTask(id);
        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setPriority(Priority.valueOf(request.priority()));
        task.setDueDate(request.dueDate());
        if (request.status() != null) task.setStatus(TaskStatus.valueOf(request.status()));
        if (request.assigneeId() != null) {
            task.setAssignee(userRepository.findById(request.assigneeId()).orElse(null));
        }
        TaskDto dto = toDto(taskRepository.save(task));
        webSocketService.sendTaskEvent("TASK_UPDATED", dto);
        return dto;
    }

    @Transactional
    public void deleteTask(Long id, User currentUser) {
        taskRepository.delete(findTask(id));
        webSocketService.sendTaskEvent("TASK_DELETED", id);
    }

    @Transactional
    public TaskDto updateTaskStatus(Long id, String status, User currentUser) {
        Task task = findTask(id);
        task.setStatus(TaskStatus.valueOf(status));
        TaskDto dto = toDto(taskRepository.save(task));
        webSocketService.sendTaskEvent("TASK_UPDATED", dto);
        return dto;
    }

    private Task findTask(Long id) {
        return taskRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Task not found"));
    }

    private TaskDto toDto(Task task) {
        return new TaskDto(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus().name(),
                task.getPriority().name(),
                task.getDueDate(),
                task.getCreatedAt(),
                task.getUpdatedAt(),
                task.getAssignee() == null ? null : toUserDto(task.getAssignee()),
                toUserDto(task.getCreatedBy())
        );
    }

    private UserDto toUserDto(User user) {
        return new UserDto(user.getId(), user.getName(), user.getEmail(), user.getRole().name());
    }
}
