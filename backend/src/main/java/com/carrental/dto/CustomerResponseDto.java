package com.carrental.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerResponseDto {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String contactNumber;
    private String address;
    private String city;
    private String pincode;
    private String role;
    private DrivingLicenseDto drivingLicense;
    private LocalDateTime createdAt;
}
