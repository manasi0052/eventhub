package com.eventhub.controller;

import com.eventhub.dto.RegistrationResponse;
import com.eventhub.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/registrations")
public class RegistrationController {

    @Autowired
    private RegistrationService registrationService;

    @PostMapping("/{eventId}")
    public ResponseEntity<RegistrationResponse> registerForEvent(
            @PathVariable Long eventId,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        RegistrationResponse response = registrationService.registerForEvent(userDetails.getUsername(), eventId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<RegistrationResponse> cancelRegistration(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        RegistrationResponse response = registrationService.cancelRegistration(userDetails.getUsername(), id);
        return ResponseEntity.ok(response);
    }
}
