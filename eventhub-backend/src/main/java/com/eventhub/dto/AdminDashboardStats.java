package com.eventhub.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
public class AdminDashboardStats {
    private long totalUsers;
    private long totalEvents;
    private long totalRegistrations;
    private List<RegistrationResponse> recentRegistrations;
    private Map<String, Long> registrationsByCategory;
}
