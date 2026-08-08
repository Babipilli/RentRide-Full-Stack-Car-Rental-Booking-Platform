package com.carrental.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsDto {
    private long totalCompanies;
    private long totalVariants;
    private long totalVehicles;
    private long totalCustomers;
    private long totalBookings;
    private long pendingBookings;
    private long approvedBookings;
    private long paidBookings;
    private long rejectedBookings;
    private BigDecimal totalRevenue;
}
