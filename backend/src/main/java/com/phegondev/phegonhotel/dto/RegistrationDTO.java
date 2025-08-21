package com.phegondev.phegonhotel.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RegistrationDTO {
    String email;
    String name;
    String password;
    String role;
    String phoneNumber;
}
