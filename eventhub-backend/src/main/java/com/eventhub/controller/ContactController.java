package com.eventhub.controller;

import com.eventhub.entity.ContactMessage;
import com.eventhub.service.ContactMessageService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private ContactMessageService contactMessageService;

    @PostMapping
    public ResponseEntity<ContactMessage> submitMessage(@Valid @RequestBody ContactMessage message) {
        ContactMessage saved = contactMessageService.saveMessage(message);
        return ResponseEntity.ok(saved);
    }
}
