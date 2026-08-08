package com.carrental.service;

import com.carrental.dto.ApproveBookingRequest;
import com.carrental.dto.BookingRequestDto;
import com.carrental.dto.BookingResponseDto;

import java.util.List;

public interface BookingService {
    BookingResponseDto createBooking(Long customerId, BookingRequestDto bookingRequest);
    BookingResponseDto approveBooking(Long bookingId, ApproveBookingRequest approveRequest);
    BookingResponseDto rejectBooking(Long bookingId);
    BookingResponseDto cancelBooking(Long customerId, Long bookingId);
    BookingResponseDto getBookingById(Long bookingId);
    List<BookingResponseDto> getCustomerBookings(Long customerId);
    List<BookingResponseDto> getAllBookings();
}
