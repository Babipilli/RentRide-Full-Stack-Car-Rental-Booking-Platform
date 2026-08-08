package com.carrental.service.impl;

import com.carrental.dto.CustomerResponseDto;
import com.carrental.dto.DrivingLicenseDto;
import com.carrental.entity.Customer;
import com.carrental.entity.DrivingLicense;
import com.carrental.exception.BadRequestException;
import com.carrental.exception.ResourceNotFoundException;
import com.carrental.repository.CustomerRepository;
import com.carrental.repository.DrivingLicenseRepository;
import com.carrental.service.CustomerService;
import com.carrental.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;
    private final DrivingLicenseRepository drivingLicenseRepository;
    private final FileStorageService fileStorageService;

    @Override
    public CustomerResponseDto getCustomerById(Long id) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with ID: " + id));
        return mapToCustomerResponseDto(customer);
    }

    @Override
    public CustomerResponseDto getCustomerByEmail(String email) {
        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with email: " + email));
        return mapToCustomerResponseDto(customer);
    }

    @Override
    @Transactional
    public CustomerResponseDto updateCustomerProfile(Long customerId, CustomerResponseDto updateDto) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with ID: " + customerId));

        customer.setFirstName(updateDto.getFirstName());
        customer.setLastName(updateDto.getLastName());
        customer.setContactNumber(updateDto.getContactNumber());
        customer.setAddress(updateDto.getAddress());
        customer.setCity(updateDto.getCity());
        customer.setPincode(updateDto.getPincode());

        Customer saved = customerRepository.save(customer);
        return mapToCustomerResponseDto(saved);
    }

    @Override
    public DrivingLicenseDto getDrivingLicense(Long customerId) {
        DrivingLicense license = drivingLicenseRepository.findByCustomerId(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Driving License not found for customer ID: " + customerId));
        return mapToDrivingLicenseDto(license);
    }

    @Override
    @Transactional
    public DrivingLicenseDto uploadDrivingLicense(Long customerId, String licenseNumber, LocalDate expiryDate, MultipartFile licenseImage) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with ID: " + customerId));

        DrivingLicense license = drivingLicenseRepository.findByCustomerId(customerId)
                .orElseGet(() -> DrivingLicense.builder().customer(customer).build());

        if (!licenseNumber.equals(license.getLicenseNumber()) && drivingLicenseRepository.existsByLicenseNumber(licenseNumber)) {
            throw new BadRequestException("Driving License Number already exists in system!");
        }

        license.setLicenseNumber(licenseNumber);
        license.setExpiryDate(expiryDate);

        if (licenseImage != null && !licenseImage.isEmpty()) {
            String imagePath = fileStorageService.storeFile(licenseImage, "licenses");
            license.setLicenseImage(imagePath);
        }

        DrivingLicense saved = drivingLicenseRepository.save(license);
        return mapToDrivingLicenseDto(saved);
    }

    @Override
    public List<CustomerResponseDto> getAllCustomers() {
        return customerRepository.findAll().stream()
                .map(this::mapToCustomerResponseDto)
                .collect(Collectors.toList());
    }

    private CustomerResponseDto mapToCustomerResponseDto(Customer customer) {
        DrivingLicenseDto licenseDto = null;
        if (customer.getDrivingLicense() != null) {
            licenseDto = mapToDrivingLicenseDto(customer.getDrivingLicense());
        }

        return CustomerResponseDto.builder()
                .id(customer.getId())
                .firstName(customer.getFirstName())
                .lastName(customer.getLastName())
                .email(customer.getEmail())
                .contactNumber(customer.getContactNumber())
                .address(customer.getAddress())
                .city(customer.getCity())
                .pincode(customer.getPincode())
                .role(customer.getRole().name())
                .drivingLicense(licenseDto)
                .createdAt(customer.getCreatedAt())
                .build();
    }

    private DrivingLicenseDto mapToDrivingLicenseDto(DrivingLicense license) {
        return DrivingLicenseDto.builder()
                .id(license.getId())
                .customerId(license.getCustomer().getId())
                .licenseNumber(license.getLicenseNumber())
                .expiryDate(license.getExpiryDate())
                .licenseImage(license.getLicenseImage())
                .build();
    }
}
