package com.carrental.controller;

import com.carrental.dto.ApiResponse;
import com.carrental.dto.PaymentRequestDto;
import com.carrental.dto.PaymentResponseDto;
import com.carrental.security.CustomUserDetails;
import com.carrental.service.PaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "7. Payment Module", description = "Dummy Payment Execution & Receipt Verification APIs")
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/customer/payments/pay")
    @PreAuthorize("hasRole('CUSTOMER')")
    @Operation(summary = "Execute Payment", description = "Customer processes payment for approved booking")
    public ResponseEntity<ApiResponse<PaymentResponseDto>> processPayment(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody PaymentRequestDto paymentRequest) {
        PaymentResponseDto response = paymentService.processPayment(userDetails.getId(), paymentRequest);
        return ResponseEntity.ok(ApiResponse.success("Payment processed successfully! Booking confirmed.", response));
    }

    @GetMapping("/customer/payments/booking/{bookingId}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
    @Operation(summary = "Get Payment Receipt by Booking ID", description = "Retrieves payment transaction receipt for a booking")
    public ResponseEntity<ApiResponse<PaymentResponseDto>> getPaymentByBookingId(@PathVariable Long bookingId) {
        PaymentResponseDto response = paymentService.getPaymentByBookingId(bookingId);
        return ResponseEntity.ok(ApiResponse.success("Payment receipt details", response));
    }

    @GetMapping("/admin/payments/txn/{transactionId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get Payment by Transaction ID", description = "Admin searches payment by unique transaction ID")
    public ResponseEntity<ApiResponse<PaymentResponseDto>> getPaymentByTransactionId(@PathVariable String transactionId) {
        PaymentResponseDto response = paymentService.getPaymentByTransactionId(transactionId);
        return ResponseEntity.ok(ApiResponse.success("Transaction payment details", response));
    }
}
