package com.carrental.service;

import com.carrental.dto.*;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    CustomerResponseDto registerCustomer(CustomerRegisterRequest request);
    AdminResponseDto registerAdmin(AdminRegisterRequest request);
}
