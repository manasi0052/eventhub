package com.eventhub.dto;

import com.eventhub.entity.Registration;
import com.eventhub.entity.Event;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class RegistrationResponse {
    private Long id;
    private Long userId;
    private String userFullName;
    private String userEmail;
    private EventSummary event;
    private LocalDateTime registrationDate;
    private String status;

    public RegistrationResponse(Registration reg) {
        this.id = reg.getId();
        this.userId = reg.getUser().getId();
        this.userFullName = reg.getUser().getFullName();
        this.userEmail = reg.getUser().getEmail();
        this.event = new EventSummary(reg.getEvent());
        this.registrationDate = reg.getRegistrationDate();
        this.status = reg.getStatus();
    }

    @Data
    public static class EventSummary {
        private Long id;
        private String title;
        private String description;
        private String category;
        private String venue;
        private String eventDate;
        private String eventTime;
        private String imageUrl;

        public EventSummary(Event event) {
            this.id = event.getId();
            this.title = event.getTitle();
            this.description = event.getDescription();
            this.category = event.getCategory();
            this.venue = event.getVenue();
            this.eventDate = event.getEventDate().toString();
            this.eventTime = event.getEventTime().toString();
            this.imageUrl = event.getImageUrl();
        }
    }
}
