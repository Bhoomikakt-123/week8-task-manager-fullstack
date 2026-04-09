package com.taskmanager.service;

import com.taskmanager.dto.WebSocketMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class WebSocketService {
    private final SimpMessagingTemplate messagingTemplate;

    public void sendTaskEvent(String type, Object payload) {
        messagingTemplate.convertAndSend("/topic/tasks", new WebSocketMessage(type, payload));
    }
}
