package com.carrental.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ApproveBookingRequest {

    @NotNull(message = "Vehicle ID is required for approval")
    private Long vehicleId;
}
