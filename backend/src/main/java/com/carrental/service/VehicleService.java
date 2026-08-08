package com.carrental.service;

import com.carrental.dto.VehicleDto;

import java.util.List;

public interface VehicleService {
    VehicleDto createVehicle(VehicleDto vehicleDto);
    VehicleDto updateVehicle(Long id, VehicleDto vehicleDto);
    void deleteVehicle(Long id);
    VehicleDto getVehicleById(Long id);
    List<VehicleDto> getAllVehicles();
    List<VehicleDto> getVehiclesByVariant(Long variantId);
    List<VehicleDto> getAvailableVehiclesByVariant(Long variantId);
}
