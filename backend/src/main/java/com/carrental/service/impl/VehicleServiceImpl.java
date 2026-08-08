package com.carrental.service.impl;

import com.carrental.constant.VehicleStatus;
import com.carrental.dto.VehicleDto;
import com.carrental.entity.Variant;
import com.carrental.entity.Vehicle;
import com.carrental.exception.BadRequestException;
import com.carrental.exception.ResourceNotFoundException;
import com.carrental.repository.VariantRepository;
import com.carrental.repository.VehicleRepository;
import com.carrental.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VehicleServiceImpl implements VehicleService {

    private final VehicleRepository vehicleRepository;
    private final VariantRepository variantRepository;

    @Override
    public VehicleDto createVehicle(VehicleDto vehicleDto) {
        if (vehicleRepository.existsByRegistrationNumber(vehicleDto.getRegistrationNumber())) {
            throw new BadRequestException("Vehicle with registration number '" + vehicleDto.getRegistrationNumber() + "' already exists!");
        }

        Variant variant = variantRepository.findById(vehicleDto.getVariantId())
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found with ID: " + vehicleDto.getVariantId()));

        Vehicle vehicle = Vehicle.builder()
                .variant(variant)
                .registrationNumber(vehicleDto.getRegistrationNumber())
                .availabilityStatus(vehicleDto.getAvailabilityStatus() != null ? vehicleDto.getAvailabilityStatus() : VehicleStatus.AVAILABLE)
                .build();

        Vehicle saved = vehicleRepository.save(vehicle);
        return mapToDto(saved);
    }

    @Override
    public VehicleDto updateVehicle(Long id, VehicleDto vehicleDto) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with ID: " + id));

        if (!vehicle.getRegistrationNumber().equalsIgnoreCase(vehicleDto.getRegistrationNumber())
                && vehicleRepository.existsByRegistrationNumber(vehicleDto.getRegistrationNumber())) {
            throw new BadRequestException("Registration number '" + vehicleDto.getRegistrationNumber() + "' is already in use!");
        }

        Variant variant = variantRepository.findById(vehicleDto.getVariantId())
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found with ID: " + vehicleDto.getVariantId()));

        vehicle.setVariant(variant);
        vehicle.setRegistrationNumber(vehicleDto.getRegistrationNumber());
        if (vehicleDto.getAvailabilityStatus() != null) {
            vehicle.setAvailabilityStatus(vehicleDto.getAvailabilityStatus());
        }

        Vehicle saved = vehicleRepository.save(vehicle);
        return mapToDto(saved);
    }

    @Override
    public void deleteVehicle(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with ID: " + id));
        vehicleRepository.delete(vehicle);
    }

    @Override
    public VehicleDto getVehicleById(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with ID: " + id));
        return mapToDto(vehicle);
    }

    @Override
    public List<VehicleDto> getAllVehicles() {
        return vehicleRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<VehicleDto> getVehiclesByVariant(Long variantId) {
        return vehicleRepository.findByVariantId(variantId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<VehicleDto> getAvailableVehiclesByVariant(Long variantId) {
        return vehicleRepository.findByVariantIdAndAvailabilityStatus(variantId, VehicleStatus.AVAILABLE).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private VehicleDto mapToDto(Vehicle vehicle) {
        return VehicleDto.builder()
                .id(vehicle.getId())
                .variantId(vehicle.getVariant().getId())
                .variantName(vehicle.getVariant().getVariantName())
                .companyName(vehicle.getVariant().getCompany().getCompanyName())
                .registrationNumber(vehicle.getRegistrationNumber())
                .availabilityStatus(vehicle.getAvailabilityStatus())
                .createdAt(vehicle.getCreatedAt())
                .build();
    }
}
