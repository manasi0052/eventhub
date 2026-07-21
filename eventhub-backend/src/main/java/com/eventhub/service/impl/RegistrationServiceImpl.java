package com.eventhub.service.impl;

import com.eventhub.dto.AdminDashboardStats;
import com.eventhub.dto.RegistrationResponse;
import com.eventhub.entity.Event;
import com.eventhub.entity.Registration;
import com.eventhub.entity.Role;
import com.eventhub.entity.User;
import com.eventhub.exception.BadRequestException;
import com.eventhub.exception.ResourceNotFoundException;
import com.eventhub.repository.EventRepository;
import com.eventhub.repository.RegistrationRepository;
import com.eventhub.repository.UserRepository;
import com.eventhub.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class RegistrationServiceImpl implements RegistrationService {

    @Autowired
    private RegistrationRepository registrationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EventRepository eventRepository;

    @Override
    @Transactional
    public RegistrationResponse registerForEvent(String userEmail, Long eventId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + userEmail));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + eventId));

        // Check if user is already registered and active
        boolean alreadyRegistered = registrationRepository.existsByUserAndEventAndStatus(user, event, "REGISTERED");
        if (alreadyRegistered) {
            throw new BadRequestException("You are already registered for this event!");
        }

        // Check seat availability
        if (event.getAvailableSeats() <= 0) {
            throw new BadRequestException("This event is fully booked! Capacity reached.");
        }

        // Check if registration was previously cancelled, if so we can reactivate it or create a new one
        Registration registration = registrationRepository.findByUserAndEventAndStatus(user, event, "CANCELLED")
                .orElse(null);

        if (registration != null) {
            registration.setStatus("REGISTERED");
        } else {
            registration = Registration.builder()
                    .user(user)
                    .event(event)
                    .status("REGISTERED")
                    .build();
        }

        // Decrement available seats
        event.setAvailableSeats(event.getAvailableSeats() - 1);
        eventRepository.save(event);

        Registration savedReg = registrationRepository.save(registration);
        return new RegistrationResponse(savedReg);
    }

    @Override
    @Transactional
    public RegistrationResponse cancelRegistration(String userEmail, Long registrationId) {
        Registration registration = registrationRepository.findById(registrationId)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found with id: " + registrationId));

        User currentUser = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + userEmail));

        // Check if authorization allows this cancellation (either own registration or admin)
        boolean isAdmin = currentUser.getRole() == Role.ROLE_ADMIN;
        boolean isOwner = registration.getUser().getId().equals(currentUser.getId());

        if (!isOwner && !isAdmin) {
            throw new BadRequestException("You are not authorized to cancel this registration.");
        }

        if ("CANCELLED".equals(registration.getStatus())) {
            throw new BadRequestException("This registration is already cancelled.");
        }

        // Cancel registration
        registration.setStatus("CANCELLED");

        // Increment available seats
        Event event = registration.getEvent();
        event.setAvailableSeats(event.getAvailableSeats() + 1);
        eventRepository.save(event);

        Registration savedReg = registrationRepository.save(registration);
        return new RegistrationResponse(savedReg);
    }

    @Override
    @Transactional(readOnly = true)
    public List<RegistrationResponse> getMyRegistrations(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + userEmail));

        return registrationRepository.findByUserOrderByRegistrationDateDesc(user).stream()
                .map(RegistrationResponse::new)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<RegistrationResponse> getAllRegistrations() {
        return registrationRepository.findAll(Sort.by(Sort.Direction.DESC, "registrationDate")).stream()
                .map(RegistrationResponse::new)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public AdminDashboardStats getAdminDashboardStats() {
        long totalUsers = userRepository.count();
        long totalEvents = eventRepository.count();
        long totalRegistrations = registrationRepository.countByStatus("REGISTERED");

        // Fetch recent 10 registrations
        List<RegistrationResponse> recentRegistrations = registrationRepository.findAll(
                Sort.by(Sort.Direction.DESC, "registrationDate")
        ).stream()
                .limit(10)
                .map(RegistrationResponse::new)
                .collect(Collectors.toList());

        // Get registration count grouped by category for active bookings
        List<Registration> registrations = registrationRepository.findAll();
        Map<String, Long> registrationsByCategory = registrations.stream()
                .filter(r -> "REGISTERED".equals(r.getStatus()))
                .collect(Collectors.groupingBy(
                        r -> r.getEvent().getCategory(),
                        Collectors.counting()
                ));

        return new AdminDashboardStats(totalUsers, totalEvents, totalRegistrations, recentRegistrations, registrationsByCategory);
    }
}
