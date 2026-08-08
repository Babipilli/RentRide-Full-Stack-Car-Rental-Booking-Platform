package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.ApproveBookingRequest;
import com.carrental.dto.BookingRequestDto;
import com.carrental.dto.BookingResponseDto;
import com.carrental.security.CustomUserDetails;
import com.carrental.service.BookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "6. Booking Module", description = "Customer Booking requests & Admin Booking Approval Management")
public class BookingController {

    private final BookingService bookingService;

    // --- CUSTOMER BOOKING ENDPOINTS ---

    @PostMapping("/customer/bookings")
    @PreAuthorize("hasRole('CUSTOMER')")
    @Operation(summary = "Create Rental Booking", description = "Customer submits a booking request for a variant and date range")
    public ResponseEntity<ApiResponse<BookingResponseDto>> createBooking(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody BookingRequestDto bookingRequest) {
        BookingResponseDto created = bookingService.createBooking(userDetails.getId(), bookingRequest);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Booking request submitted successfully", created));
    }

    @PutMapping("/customer/bookings/{id}/cancel")
    @PreAuthorize("hasRole('CUSTOMER')")
    @Operation(summary = "Cancel Booking", description = "Customer cancels booking before payment is completed")
    public ResponseEntity<ApiResponse<BookingResponseDto>> cancelBooking(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id) {
        BookingResponseDto cancelled = bookingService.cancelBooking(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Booking cancelled successfully", cancelled));
    }

    @GetMapping("/customer/bookings")
    @PreAuthorize("hasRole('CUSTOMER')")
    @Operation(summary = "Get Customer Bookings", description = "Retrieves all bookings made by the logged-in customer")
    public ResponseEntity<ApiResponse<List<BookingResponseDto>>> getCustomerBookings(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<BookingResponseDto> bookings = bookingService.getCustomerBookings(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.success("Customer bookings retrieved", bookings));
    }

    @GetMapping("/customer/bookings/{id}")
    @PreAuthorize("hasRole('CUSTOMER')")
    @Operation(summary = "Get Customer Booking Details", description = "Retrieves specific booking details for customer")
    public ResponseEntity<ApiResponse<BookingResponseDto>> getCustomerBookingById(
            @PathVariable Long id) {
        BookingResponseDto booking = bookingService.getBookingById(id);
        return ResponseEntity.ok(ApiResponse.success("Booking details retrieved", booking));
    }

    // --- ADMIN BOOKING ENDPOINTS ---

    @GetMapping("/admin/bookings")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "View All Bookings", description = "Admin lists all customer bookings across the system")
    public ResponseEntity<ApiResponse<List<BookingResponseDto>>> getAllBookings() {
        return ResponseEntity.ok(ApiResponse.success("All system bookings list", bookingService.getAllBookings()));
    }

    @GetMapping("/admin/bookings/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "View Booking Details", description = "Admin views booking, customer, license, and vehicle details")
    public ResponseEntity<ApiResponse<BookingResponseDto>> getBookingByIdForAdmin(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Booking details", bookingService.getBookingById(id)));
    }

    @PutMapping("/admin/bookings/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Approve Booking & Assign Vehicle", description = "Admin approves booking and assigns an available physical vehicle")
    public ResponseEntity<ApiResponse<BookingResponseDto>> approveBooking(
            @PathVariable Long id,
            @Valid @RequestBody ApproveBookingRequest request) {
        BookingResponseDto approved = bookingService.approveBooking(id, request);
        return ResponseEntity.ok(ApiResponse.success("Booking approved and vehicle assigned", approved));
    }

    @PutMapping("/admin/bookings/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Reject Booking", description = "Admin rejects booking request")
    public ResponseEntity<ApiResponse<BookingResponseDto>> rejectBooking(@PathVariable Long id) {
        BookingResponseDto rejected = bookingService.rejectBooking(id);
        return ResponseEntity.ok(ApiResponse.success("Booking rejected", rejected));
    }
}
