package com.eventhub.service;

import com.eventhub.dto.RegistrationResponse;
import com.eventhub.dto.AdminDashboardStats;
import java.util.List;

public interface RegistrationService {
    RegistrationResponse registerForEvent(String userEmail, Long eventId);
    RegistrationResponse cancelRegistration(String userEmail, Long registrationId);
    List<RegistrationResponse> getMyRegistrations(String userEmail);
    List<RegistrationResponse> getAllRegistrations();
    AdminDashboardStats getAdminDashboardStats();
}
