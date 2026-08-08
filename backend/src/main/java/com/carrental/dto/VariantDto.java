package com.carrental.dto;

import com.carrental.constant.AcOption;
import com.carrental.constant.FuelType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VariantDto {
    private Long id;

    @NotNull(message = "Company ID is required")
    private Long companyId;

    private String companyName;

    @NotBlank(message = "Variant name is required")
    private String variantName;

    private String description;
    private String image;

    @NotBlank(message = "Model number is required")
    private String modelNumber;

    @NotNull(message = "Model year is required")
    @Min(value = 1990, message = "Invalid model year")
    private Integer modelYear;

    @NotNull(message = "Fuel type is required")
    private FuelType fuelType;

    @NotNull(message = "AC option is required")
    private AcOption ac;

    @NotNull(message = "Seating capacity is required")
    @Min(value = 1, message = "Seating capacity must be at least 1")
    private Integer seatingCapacity;

    @NotNull(message = "Rent per day is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Rent per day must be positive")
    private BigDecimal rentPerDay;

    private LocalDateTime createdAt;
}
