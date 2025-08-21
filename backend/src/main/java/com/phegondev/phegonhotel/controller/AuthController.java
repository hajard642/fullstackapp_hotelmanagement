package com.phegondev.phegonhotel.controller;
import com.phegondev.phegonhotel.dto.LoginRequest;
import com.phegondev.phegonhotel.dto.RegistrationDTO;
import com.phegondev.phegonhotel.dto.Response;
import com.phegondev.phegonhotel.service.interfac.IUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired
    private IUserService userService;
    @PostMapping("/register")
    public ResponseEntity<Response> register(@RequestBody RegistrationDTO user) {
        Response response = userService.register(user);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<Response> login(@RequestBody LoginRequest loginRequest) {
        Response response = userService.login(loginRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}







