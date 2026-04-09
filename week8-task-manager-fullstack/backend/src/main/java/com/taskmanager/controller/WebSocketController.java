package com.taskmanager.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WebSocketController {
    @GetMapping("/api/ws/ping")
    public String ping() {
        return "WebSocket endpoint is configured at /ws";
    }
}
