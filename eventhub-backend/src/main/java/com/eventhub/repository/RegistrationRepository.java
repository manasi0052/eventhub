package com.eventhub.repository;

import com.eventhub.entity.Registration;
import com.eventhub.entity.User;
import com.eventhub.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    List<Registration> findByUserOrderByRegistrationDateDesc(User user);
    
    List<Registration> findByEvent(Event event);
    
    Boolean existsByUserAndEventAndStatus(User user, Event event, String status);
    
    Optional<Registration> findByUserAndEventAndStatus(User user, Event event, String status);
    
    long countByStatus(String status);
}
