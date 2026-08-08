package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.CustomerResponseDto;
import com.carrental.dto.DashboardStatsDto;
import com.carrental.service.CustomerService;
import com.carrental.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "8. Admin Dashboard Module", description = "Admin Dashboard Statistics & Customer Records Management")
public class AdminController {

    private final DashboardService dashboardService;
    private final CustomerService customerService;

    @GetMapping("/dashboard/stats")
    @Operation(summary = "Get Admin Dashboard Statistics", description = "Aggregates total counts and metrics for admin dashboard")
    public ResponseEntity<ApiResponse<DashboardStatsDto>> getDashboardStats() {
        DashboardStatsDto stats = dashboardService.getAdminDashboardStats();
        return ResponseEntity.ok(ApiResponse.success("Dashboard metrics retrieved", stats));
    }

    @GetMapping("/customers")
    @Operation(summary = "View All Customers", description = "Lists all registered customers in system")
    public ResponseEntity<ApiResponse<List<CustomerResponseDto>>> getAllCustomers() {
        List<CustomerResponseDto> customers = customerService.getAllCustomers();
        return ResponseEntity.ok(ApiResponse.success("Customers list retrieved", customers));
    }

    @GetMapping("/customers/{id}")
    @Operation(summary = "Get Customer Details & License", description = "Admin views customer details and driving license")
    public ResponseEntity<ApiResponse<CustomerResponseDto>> getCustomerById(@PathVariable Long id) {
        CustomerResponseDto customer = customerService.getCustomerById(id);
        return ResponseEntity.ok(ApiResponse.success("Customer details", customer));
    }
}
