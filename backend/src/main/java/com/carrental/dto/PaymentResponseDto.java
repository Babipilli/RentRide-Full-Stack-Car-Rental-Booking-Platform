package com.carrental.dto;

import com.carrental.constant.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentResponseDto {
    private Long id;
    private Long bookingId;
    private String transactionId;
    private String cardHolderName;
    private String maskedCardNumber;
    private BigDecimal amount;
    private LocalDateTime transactionTime;
    private PaymentStatus paymentStatus;
}
