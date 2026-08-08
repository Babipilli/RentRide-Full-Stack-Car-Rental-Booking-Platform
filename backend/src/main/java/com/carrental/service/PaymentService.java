package com.carrental.service;

import com.carrental.dto.PaymentRequestDto;
import com.carrental.dto.PaymentResponseDto;

public interface PaymentService {
    PaymentResponseDto processPayment(Long customerId, PaymentRequestDto paymentRequest);
    PaymentResponseDto getPaymentByBookingId(Long bookingId);
    PaymentResponseDto getPaymentByTransactionId(String transactionId);
}
