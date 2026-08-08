package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.VehicleDto;
import com.carrental.service.VehicleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/vehicles")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "5. Vehicle Module", description = "Admin Management APIs for Physical Car Inventory")
public class VehicleController {

    private final VehicleService vehicleService;

    @PostMapping
    @Operation(summary = "Add Physical Vehicle", description = "Admin registers a physical car under a variant")
    public ResponseEntity<ApiResponse<VehicleDto>> createVehicle(@Valid @RequestBody VehicleDto vehicleDto) {
        VehicleDto created = vehicleService.createVehicle(vehicleDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Vehicle registered successfully", created));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update Vehicle", description = "Admin updates registration number or status")
    public ResponseEntity<ApiResponse<VehicleDto>> updateVehicle(@PathVariable Long id, @Valid @RequestBody VehicleDto vehicleDto) {
        VehicleDto updated = vehicleService.updateVehicle(id, vehicleDto);
        return ResponseEntity.ok(ApiResponse.success("Vehicle updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete Vehicle", description = "Admin removes physical vehicle from inventory")
    public ResponseEntity<ApiResponse<Void>> deleteVehicle(@PathVariable Long id) {
        vehicleService.deleteVehicle(id);
        return ResponseEntity.ok(ApiResponse.success("Vehicle deleted successfully"));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get Vehicle by ID", description = "Retrieves vehicle details by ID")
    public ResponseEntity<ApiResponse<VehicleDto>> getVehicleById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Vehicle details", vehicleService.getVehicleById(id)));
    }

    @GetMapping
    @Operation(summary = "View All Physical Vehicles", description = "Lists all registered physical cars")
    public ResponseEntity<ApiResponse<List<VehicleDto>>> getAllVehicles() {
        return ResponseEntity.ok(ApiResponse.success("Vehicles list", vehicleService.getAllVehicles()));
    }

    @GetMapping("/variant/{variantId}")
    @Operation(summary = "Get Vehicles by Variant ID", description = "Lists all physical units of a given variant")
    public ResponseEntity<ApiResponse<List<VehicleDto>>> getVehiclesByVariant(@PathVariable Long variantId) {
        return ResponseEntity.ok(ApiResponse.success("Variant vehicles list", vehicleService.getVehiclesByVariant(variantId)));
    }

    @GetMapping("/variant/{variantId}/available")
    @Operation(summary = "Get Available Vehicles by Variant ID", description = "Lists available unassigned physical units for approval selection")
    public ResponseEntity<ApiResponse<List<VehicleDto>>> getAvailableVehiclesByVariant(@PathVariable Long variantId) {
        return ResponseEntity.ok(ApiResponse.success("Available vehicles list", vehicleService.getAvailableVehiclesByVariant(variantId)));
    }
}
