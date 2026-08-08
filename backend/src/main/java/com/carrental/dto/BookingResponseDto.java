package com.carrental.dto;

import com.carrental.constant.BookingStatus;
import com.carrental.constant.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponseDto {
    private Long id;
    private CustomerResponseDto customer;
    private VariantDto variant;
    private VehicleDto vehicle;
    private LocalDate fromDate;
    private LocalDate toDate;
    private Integer totalDays;
    private BigDecimal totalRent;
    private BookingStatus bookingStatus;
    private PaymentStatus paymentStatus;
    private PaymentResponseDto payment;
    private LocalDateTime createdAt;
}
