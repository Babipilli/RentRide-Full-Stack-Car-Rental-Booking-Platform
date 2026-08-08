package com.carrental.repository;

import com.carrental.constant.VehicleStatus;
import com.carrental.entity.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByVariantId(Long variantId);
    List<Vehicle> findByVariantIdAndAvailabilityStatus(Long variantId, VehicleStatus status);
    Optional<Vehicle> findByRegistrationNumber(String registrationNumber);
    boolean existsByRegistrationNumber(String registrationNumber);
}
