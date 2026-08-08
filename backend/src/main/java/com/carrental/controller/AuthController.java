package com.carrental.controller;

import com.carrental.dto.*;
import com.carrental.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "1. Authentication Module", description = "Endpoints for Customer Registration, Admin Registration, and User Login")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    @Operation(summary = "User Login", description = "Authenticates Admin or Customer and returns JWT token")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }

    @PostMapping("/register/customer")
    @Operation(summary = "Customer Registration", description = "Registers a new customer account")
    public ResponseEntity<ApiResponse<CustomerResponseDto>> registerCustomer(@Valid @RequestBody CustomerRegisterRequest request) {
        CustomerResponseDto response = authService.registerCustomer(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Customer registered successfully", response));
    }

    @PostMapping("/admin/create")
    @Operation(summary = "Admin Registration", description = "Admin creates another Admin account")
    public ResponseEntity<ApiResponse<AdminResponseDto>> registerAdmin(@Valid @RequestBody AdminRegisterRequest request) {
        AdminResponseDto response = authService.registerAdmin(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Admin registered successfully", response));
    }
}
