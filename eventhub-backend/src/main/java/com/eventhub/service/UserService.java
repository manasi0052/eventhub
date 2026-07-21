package com.eventhub.service;

import com.eventhub.dto.RegisterRequest;
import com.eventhub.dto.ProfileRequest;
import com.eventhub.dto.UserResponse;
import java.util.List;

public interface UserService {
    UserResponse registerUser(RegisterRequest request);
    UserResponse getUserProfile(String email);
    UserResponse updateUserProfile(String email, ProfileRequest request);
    List<UserResponse> getAllUsers();
}
