package com.carrental.repository;

import com.carrental.entity.DrivingLicense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DrivingLicenseRepository extends JpaRepository<DrivingLicense, Long> {
    Optional<DrivingLicense> findByCustomerId(Long customerId);
    boolean existsByLicenseNumber(String licenseNumber);
}
