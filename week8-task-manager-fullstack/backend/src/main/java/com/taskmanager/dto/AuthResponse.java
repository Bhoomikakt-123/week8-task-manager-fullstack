package com.taskmanager.dto;

public record AuthResponse(String accessToken, String refreshToken, UserDto user) {}
