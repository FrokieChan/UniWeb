package com.example.b3startup2.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.b3startup2.dto.EventRequest;
import com.example.b3startup2.model.Event;
import com.example.b3startup2.model.Registration;
import com.example.b3startup2.model.User;
import com.example.b3startup2.repository.EventRepository;
import com.example.b3startup2.repository.RegistrationRepository;
import com.example.b3startup2.repository.UserRepository;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final RegistrationRepository registrationRepository;

    public EventService(EventRepository eventRepository,
                        UserRepository userRepository,
                        RegistrationRepository registrationRepository) {
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
        this.registrationRepository = registrationRepository;
    }

    public Event createEvent(EventRequest request) {
        Event event = new Event(
                request.getTitle(),
                request.getDescription(),
                request.getLocation(),
                request.getDate(),
                request.getStartTime(),
                request.getFinishTime()
        );
        return eventRepository.save(event);
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    public Event getEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found"));
    }

    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }

    public String joinEvent(Long eventId, Long userId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Registration registration = new Registration(user, event);
        registrationRepository.save(registration);

        return "User registered for event successfully";
    }
}