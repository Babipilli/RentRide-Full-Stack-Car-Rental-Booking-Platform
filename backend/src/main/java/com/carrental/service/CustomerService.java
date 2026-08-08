package com.carrental.service;

import com.carrental.dto.CustomerResponseDto;
import com.carrental.dto.DrivingLicenseDto;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;

public interface CustomerService {
    CustomerResponseDto getCustomerById(Long id);
    CustomerResponseDto getCustomerByEmail(String email);
    CustomerResponseDto updateCustomerProfile(Long customerId, CustomerResponseDto updateDto);
    DrivingLicenseDto getDrivingLicense(Long customerId);
    DrivingLicenseDto uploadDrivingLicense(Long customerId, String licenseNumber, LocalDate expiryDate, MultipartFile licenseImage);
    List<CustomerResponseDto> getAllCustomers();
}
