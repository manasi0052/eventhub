package com.eventhub.service;

import com.eventhub.dto.EventRequest;
import com.eventhub.entity.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.time.LocalDate;
import java.util.List;

public interface EventService {
    Event createEvent(EventRequest request);
    Event updateEvent(Long id, EventRequest request);
    void deleteEvent(Long id);
    Event getEventById(Long id);
    Page<Event> getAllEvents(String search, String category, LocalDate startDate, LocalDate endDate, Pageable pageable);
    List<String> getAllCategories();
}
