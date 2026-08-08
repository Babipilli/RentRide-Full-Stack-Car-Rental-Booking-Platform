package com.carrental.service.impl;

import com.carrental.constant.Role;
import com.carrental.dto.*;
import com.carrental.entity.Admin;
import com.carrental.entity.Customer;
import com.carrental.exception.BadRequestException;
import com.carrental.repository.AdminRepository;
import com.carrental.repository.CustomerRepository;
import com.carrental.security.CustomUserDetails;
import com.carrental.security.JwtUtils;
import com.carrental.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final CustomerRepository customerRepository;
    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateToken(authentication);

        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        String name = userDetails.getUsername();

        // Retrieve display name
        Optional<Admin> adminOpt = adminRepository.findByEmail(userDetails.getUsername());
        if (adminOpt.isPresent()) {
            name = adminOpt.get().getName();
        } else {
            Optional<Customer> customerOpt = customerRepository.findByEmail(userDetails.getUsername());
            if (customerOpt.isPresent()) {
                name = customerOpt.get().getFirstName() + " " + customerOpt.get().getLastName();
            }
        }

        return AuthResponse.builder()
                .token(jwt)
                .type("Bearer")
                .userId(userDetails.getId())
                .name(name)
                .email(userDetails.getUsername())
                .role(userDetails.getRole().name())
                .build();
    }

    @Override
    public CustomerResponseDto registerCustomer(CustomerRegisterRequest request) {
        if (customerRepository.existsByEmail(request.getEmail()) || adminRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email address is already in use!");
        }

        Customer customer = Customer.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .contactNumber(request.getContactNumber())
                .address(request.getAddress())
                .city(request.getCity())
                .pincode(request.getPincode())
                .role(Role.ROLE_CUSTOMER)
                .build();

        Customer saved = customerRepository.save(customer);

        return CustomerResponseDto.builder()
                .id(saved.getId())
                .firstName(saved.getFirstName())
                .lastName(saved.getLastName())
                .email(saved.getEmail())
                .contactNumber(saved.getContactNumber())
                .address(saved.getAddress())
                .city(saved.getCity())
                .pincode(saved.getPincode())
                .role(saved.getRole().name())
                .createdAt(saved.getCreatedAt())
                .build();
    }

    @Override
    public AdminResponseDto registerAdmin(AdminRegisterRequest request) {
        if (adminRepository.existsByEmail(request.getEmail()) || customerRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email address is already in use!");
        }

        Admin admin = Admin.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.ROLE_ADMIN)
                .build();

        Admin saved = adminRepository.save(admin);

        return AdminResponseDto.builder()
                .id(saved.getId())
                .name(saved.getName())
                .email(saved.getEmail())
                .role(saved.getRole().name())
                .createdAt(saved.getCreatedAt())
                .build();
    }
}
