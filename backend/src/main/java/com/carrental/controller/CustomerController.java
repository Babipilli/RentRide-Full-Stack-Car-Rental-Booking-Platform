package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.CustomerResponseDto;
import com.carrental.dto.DrivingLicenseDto;
import com.carrental.security.CustomUserDetails;
import com.carrental.service.CustomerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('CUSTOMER')")
@Tag(name = "2. Customer Profile Module", description = "Customer Profile Management & Driving License Upload APIs")
public class CustomerController {

    private final CustomerService customerService;

    @GetMapping("/profile")
    @Operation(summary = "Get Customer Profile", description = "Retrieves profile and license details of logged-in customer")
    public ResponseEntity<ApiResponse<CustomerResponseDto>> getProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        CustomerResponseDto profile = customerService.getCustomerById(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.success("Profile details retrieved", profile));
    }

    @PutMapping("/profile")
    @Operation(summary = "Update Customer Profile", description = "Updates contact details and address of logged-in customer")
    public ResponseEntity<ApiResponse<CustomerResponseDto>> updateProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody CustomerResponseDto updateDto) {
        CustomerResponseDto updated = customerService.updateCustomerProfile(userDetails.getId(), updateDto);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", updated));
    }

    @GetMapping("/license")
    @Operation(summary = "Get Driving License", description = "Fetches customer's uploaded driving license details")
    public ResponseEntity<ApiResponse<DrivingLicenseDto>> getDrivingLicense(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        DrivingLicenseDto license = customerService.getDrivingLicense(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.success("Driving license details", license));
    }

    @PostMapping(value = "/license", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload Driving License", description = "Uploads driving license number, expiry date, and image file")
    public ResponseEntity<ApiResponse<DrivingLicenseDto>> uploadDrivingLicense(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam("licenseNumber") String licenseNumber,
            @RequestParam("expiryDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate expiryDate,
            @RequestPart(value = "licenseImage", required = false) MultipartFile licenseImage) {
        DrivingLicenseDto uploaded = customerService.uploadDrivingLicense(
                userDetails.getId(), licenseNumber, expiryDate, licenseImage);
        return ResponseEntity.ok(ApiResponse.success("Driving license uploaded successfully", uploaded));
    }
}
