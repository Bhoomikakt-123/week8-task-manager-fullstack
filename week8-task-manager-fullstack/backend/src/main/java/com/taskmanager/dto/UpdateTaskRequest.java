package com.taskmanager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public record UpdateTaskRequest(
        @NotBlank String title,
        String description,
        @NotNull String priority,
        String status,
        LocalDateTime dueDate,
        Long assigneeId) {}
