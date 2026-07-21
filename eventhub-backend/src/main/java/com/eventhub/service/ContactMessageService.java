package com.eventhub.service;

import com.eventhub.entity.ContactMessage;
import java.util.List;

public interface ContactMessageService {
    ContactMessage saveMessage(ContactMessage message);
    List<ContactMessage> getAllMessages();
    void deleteMessage(Long id);
}
