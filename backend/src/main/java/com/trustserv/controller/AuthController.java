package com.trustserv.controller;

import com.trustserv.dto.AuthRequest;
import com.trustserv.dto.AuthResponse;
import com.trustserv.dto.ProviderRegisterDto;
import com.trustserv.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register-provider")
    public ResponseEntity<AuthResponse> registerProvider(@RequestBody ProviderRegisterDto dto) {
        return ResponseEntity.ok(authService.registerProvider(dto));
    }
}
