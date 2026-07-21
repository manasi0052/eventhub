package com.eventhub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ProfileRequest {
    @NotBlank
    @Size(min = 3, max = 100)
    private String fullName;

    private String phone;

    private String password; // Optional - only updated if non-empty
}
