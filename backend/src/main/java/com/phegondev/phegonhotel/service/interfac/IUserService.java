package com.phegondev.phegonhotel.service.interfac;

import com.phegondev.phegonhotel.dto.LoginRequest;
import com.phegondev.phegonhotel.dto.RegistrationDTO;
import com.phegondev.phegonhotel.dto.Response;

public interface IUserService {
    Response register(RegistrationDTO user);

    Response login(LoginRequest loginRequest);

    Response getAllUsers();

    Response getUserBookingHistory(String userId);

    Response deleteUser(String userId);

    Response getUserById(String userId);

    Response getMyInfo(String email);

}