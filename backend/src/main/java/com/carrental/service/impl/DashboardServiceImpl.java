package com.carrental.service.impl;

import com.carrental.constant.BookingStatus;
import com.carrental.dto.DashboardStatsDto;
import com.carrental.repository.*;
import com.carrental.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final CompanyRepository companyRepository;
    private final VariantRepository variantRepository;
    private final VehicleRepository vehicleRepository;
    private final CustomerRepository customerRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;

    @Override
    public DashboardStatsDto getAdminDashboardStats() {
        long totalCompanies = companyRepository.count();
        long totalVariants = variantRepository.count();
        long totalVehicles = vehicleRepository.count();
        long totalCustomers = customerRepository.count();
        long totalBookings = bookingRepository.count();

        long pendingBookings = bookingRepository.countByBookingStatus(BookingStatus.PENDING);
        long approvedBookings = bookingRepository.countByBookingStatus(BookingStatus.APPROVED);
        long paidBookings = bookingRepository.countByBookingStatus(BookingStatus.PAID_AND_CONFIRMED);
        long rejectedBookings = bookingRepository.countByBookingStatus(BookingStatus.REJECTED);

        BigDecimal totalRevenue = paymentRepository.calculateTotalRevenue();
        if (totalRevenue == null) {
            totalRevenue = BigDecimal.ZERO;
        }

        return DashboardStatsDto.builder()
                .totalCompanies(totalCompanies)
                .totalVariants(totalVariants)
                .totalVehicles(totalVehicles)
                .totalCustomers(totalCustomers)
                .totalBookings(totalBookings)
                .pendingBookings(pendingBookings)
                .approvedBookings(approvedBookings)
                .paidBookings(paidBookings)
                .rejectedBookings(rejectedBookings)
                .totalRevenue(totalRevenue)
                .build();
    }
}
