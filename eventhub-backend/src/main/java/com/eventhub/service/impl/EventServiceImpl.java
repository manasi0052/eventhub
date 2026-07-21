package com.eventhub.service.impl;

import com.eventhub.dto.EventRequest;
import com.eventhub.entity.Event;
import com.eventhub.exception.BadRequestException;
import com.eventhub.exception.ResourceNotFoundException;
import com.eventhub.repository.EventRepository;
import com.eventhub.service.EventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
public class EventServiceImpl implements EventService {

    @Autowired
    private EventRepository eventRepository;

    @Override
    @Transactional
    public Event createEvent(EventRequest request) {
        Event event = Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .venue(request.getVenue())
                .eventDate(request.getEventDate())
                .eventTime(request.getEventTime())
                .capacity(request.getCapacity())
                .availableSeats(request.getCapacity()) // Initially all seats are available
                .imageUrl(request.getImageUrl())
                .build();

        return eventRepository.save(event);
    }

    @Override
    @Transactional
    public Event updateEvent(Long id, EventRequest request) {
        Event existingEvent = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));

        int bookedSeats = existingEvent.getCapacity() - existingEvent.getAvailableSeats();
        if (request.getCapacity() < bookedSeats) {
            throw new BadRequestException("New capacity (" + request.getCapacity() + 
                    ") cannot be less than already booked seats (" + bookedSeats + ").");
        }

        existingEvent.setTitle(request.getTitle());
        existingEvent.setDescription(request.getDescription());
        existingEvent.setCategory(request.getCategory());
        existingEvent.setVenue(request.getVenue());
        existingEvent.setEventDate(request.getEventDate());
        existingEvent.setEventTime(request.getEventTime());
        existingEvent.setCapacity(request.getCapacity());
        existingEvent.setAvailableSeats(request.getCapacity() - bookedSeats);
        existingEvent.setImageUrl(request.getImageUrl());

        return eventRepository.save(existingEvent);
    }

    @Override
    @Transactional
    public void deleteEvent(Long id) {
        if (!eventRepository.existsById(id)) {
            throw new ResourceNotFoundException("Event not found with id: " + id);
        }
        eventRepository.deleteById(id);
    }

    @Override
    public Event getEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));
    }

    @Override
    public Page<Event> getAllEvents(String search, String category, LocalDate startDate, LocalDate endDate, Pageable pageable) {
        return eventRepository.searchEvents(search, category, startDate, endDate, pageable);
    }

    @Override
    public List<String> getAllCategories() {
        return eventRepository.findAllCategories();
    }
}
