package com.carrental.dto;

import com.carrental.constant.VehicleStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VehicleDto {
    private Long id;

    @NotNull(message = "Variant ID is required")
    private Long variantId;

    private String variantName;
    private String companyName;

    @NotBlank(message = "Registration number is required")
    private String registrationNumber;

    private VehicleStatus availabilityStatus;
    private LocalDateTime createdAt;
}
