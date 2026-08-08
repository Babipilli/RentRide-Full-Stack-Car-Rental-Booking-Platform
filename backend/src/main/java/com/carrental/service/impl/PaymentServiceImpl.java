package com.carrental.service.impl;

import com.carrental.constant.BookingStatus;
import com.carrental.constant.PaymentStatus;
import com.carrental.dto.PaymentRequestDto;
import com.carrental.dto.PaymentResponseDto;
import com.carrental.entity.Booking;
import com.carrental.entity.Payment;
import com.carrental.exception.BadRequestException;
import com.carrental.exception.ResourceNotFoundException;
import com.carrental.repository.BookingRepository;
import com.carrental.repository.PaymentRepository;
import com.carrental.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    @Override
    @Transactional
    public PaymentResponseDto processPayment(Long customerId, PaymentRequestDto request) {
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + request.getBookingId()));

        if (!booking.getCustomer().getId().equals(customerId)) {
            throw new BadRequestException("You are not authorized to pay for this booking!");
        }

        if (booking.getBookingStatus() != BookingStatus.APPROVED) {
            throw new BadRequestException("Payment can only be processed for APPROVED bookings!");
        }

        if (booking.getPaymentStatus() == PaymentStatus.PAID) {
            throw new BadRequestException("Payment has already been completed for this booking!");
        }

        String transactionId = "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Payment payment = Payment.builder()
                .booking(booking)
                .transactionId(transactionId)
                .cardHolderName(request.getCardHolderName())
                .cardNumber(request.getCardNumber())
                .expiry(request.getExpiry())
                .cvv(request.getCvv())
                .amount(booking.getTotalRent())
                .transactionTime(LocalDateTime.now())
                .paymentStatus(PaymentStatus.PAID)
                .build();

        Payment saved = paymentRepository.save(payment);

        booking.setPaymentStatus(PaymentStatus.PAID);
        booking.setBookingStatus(BookingStatus.PAID_AND_CONFIRMED);
        bookingRepository.save(booking);

        return mapToDto(saved);
    }

    @Override
    public PaymentResponseDto getPaymentByBookingId(Long bookingId) {
        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment record not found for booking ID: " + bookingId));
        return mapToDto(payment);
    }

    @Override
    public PaymentResponseDto getPaymentByTransactionId(String transactionId) {
        Payment payment = paymentRepository.findByTransactionId(transactionId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment record not found for transaction ID: " + transactionId));
        return mapToDto(payment);
    }

    private PaymentResponseDto mapToDto(Payment payment) {
        String cardNum = payment.getCardNumber();
        String maskedCard = "**** **** **** " + cardNum.substring(Math.max(0, cardNum.length() - 4));

        return PaymentResponseDto.builder()
                .id(payment.getId())
                .bookingId(payment.getBooking().getId())
                .transactionId(payment.getTransactionId())
                .cardHolderName(payment.getCardHolderName())
                .maskedCardNumber(maskedCard)
                .amount(payment.getAmount())
                .transactionTime(payment.getTransactionTime())
                .paymentStatus(payment.getPaymentStatus())
                .build();
    }
}
