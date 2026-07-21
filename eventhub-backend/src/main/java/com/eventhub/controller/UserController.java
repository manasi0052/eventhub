package com.eventhub.controller;

import com.eventhub.dto.ProfileRequest;
import com.eventhub.dto.RegistrationResponse;
import com.eventhub.dto.UserResponse;
import com.eventhub.service.RegistrationService;
import com.eventhub.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private RegistrationService registrationService;

    @GetMapping("/profile")
    public ResponseEntity<UserResponse> getUserProfile(@AuthenticationPrincipal UserDetails userDetails) {
        UserResponse profile = userService.getUserProfile(userDetails.getUsername());
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/profile")
    public ResponseEntity<UserResponse> updateUserProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ProfileRequest profileRequest
    ) {
        UserResponse updatedProfile = userService.updateUserProfile(userDetails.getUsername(), profileRequest);
        return ResponseEntity.ok(updatedProfile);
    }

    @GetMapping("/my-events")
    public ResponseEntity<List<RegistrationResponse>> getMyEvents(@AuthenticationPrincipal UserDetails userDetails) {
        List<RegistrationResponse> myRegistrations = registrationService.getMyRegistrations(userDetails.getUsername());
        return ResponseEntity.ok(myRegistrations);
    }
}
