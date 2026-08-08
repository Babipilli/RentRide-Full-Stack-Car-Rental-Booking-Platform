package com.carrental.service.impl;

import com.carrental.constant.BookingStatus;
import com.carrental.constant.PaymentStatus;
import com.carrental.constant.VehicleStatus;
import com.carrental.dto.*;
import com.carrental.entity.*;
import com.carrental.exception.BadRequestException;
import com.carrental.exception.ResourceNotFoundException;
import com.carrental.repository.*;
import com.carrental.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final CustomerRepository customerRepository;
    private final VariantRepository variantRepository;
    private final VehicleRepository vehicleRepository;
    private final PaymentRepository paymentRepository;

    @Override
    @Transactional
    public BookingResponseDto createBooking(Long customerId, BookingRequestDto request) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with ID: " + customerId));

        if (customer.getDrivingLicense() == null) {
            throw new BadRequestException("Please upload your Driving License details in profile before creating a booking!");
        }

        Variant variant = variantRepository.findById(request.getVariantId())
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found with ID: " + request.getVariantId()));

        if (request.getToDate().isBefore(request.getFromDate())) {
            throw new BadRequestException("To-Date must be after or equal to From-Date!");
        }

        long daysBetween = ChronoUnit.DAYS.between(request.getFromDate(), request.getToDate()) + 1;
        int totalDays = (int) daysBetween;
        BigDecimal totalRent = variant.getRentPerDay().multiply(BigDecimal.valueOf(totalDays));

        Booking booking = Booking.builder()
                .customer(customer)
                .variant(variant)
                .vehicle(null) // Unassigned initially
                .fromDate(request.getFromDate())
                .toDate(request.getToDate())
                .totalDays(totalDays)
                .totalRent(totalRent)
                .bookingStatus(BookingStatus.PENDING)
                .paymentStatus(PaymentStatus.PENDING)
                .build();

        Booking saved = bookingRepository.save(booking);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public BookingResponseDto approveBooking(Long bookingId, ApproveBookingRequest approveRequest) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + bookingId));

        if (booking.getBookingStatus() != BookingStatus.PENDING) {
            throw new BadRequestException("Only PENDING bookings can be approved!");
        }

        Vehicle vehicle = vehicleRepository.findById(approveRequest.getVehicleId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with ID: " + approveRequest.getVehicleId()));

        if (!vehicle.getVariant().getId().equals(booking.getVariant().getId())) {
            throw new BadRequestException("Assigned vehicle does not belong to the booked variant (" + booking.getVariant().getVariantName() + ")!");
        }

        if (vehicle.getAvailabilityStatus() != VehicleStatus.AVAILABLE) {
            throw new BadRequestException("Assigned vehicle is not AVAILABLE!");
        }

        vehicle.setAvailabilityStatus(VehicleStatus.BOOKED);
        vehicleRepository.save(vehicle);

        booking.setVehicle(vehicle);
        booking.setBookingStatus(BookingStatus.APPROVED);

        Booking saved = bookingRepository.save(booking);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public BookingResponseDto rejectBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + bookingId));

        if (booking.getBookingStatus() != BookingStatus.PENDING) {
            throw new BadRequestException("Only PENDING bookings can be rejected!");
        }

        booking.setBookingStatus(BookingStatus.REJECTED);
        Booking saved = bookingRepository.save(booking);
        return mapToDto(saved);
    }

    @Override
    @Transactional
    public BookingResponseDto cancelBooking(Long customerId, Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + bookingId));

        if (!booking.getCustomer().getId().equals(customerId)) {
            throw new BadRequestException("You are not authorized to cancel this booking!");
        }

        if (booking.getPaymentStatus() == PaymentStatus.PAID) {
            throw new BadRequestException("Booking cannot be cancelled after payment has been completed!");
        }

        // Release vehicle if previously assigned
        if (booking.getVehicle() != null) {
            Vehicle vehicle = booking.getVehicle();
            vehicle.setAvailabilityStatus(VehicleStatus.AVAILABLE);
            vehicleRepository.save(vehicle);
        }

        booking.setBookingStatus(BookingStatus.DEACTIVATED);
        Booking saved = bookingRepository.save(booking);
        return mapToDto(saved);
    }

    @Override
    public BookingResponseDto getBookingById(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + bookingId));
        return mapToDto(booking);
    }

    @Override
    public List<BookingResponseDto> getCustomerBookings(Long customerId) {
        return bookingRepository.findByCustomerIdOrderByCreatedAtDesc(customerId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<BookingResponseDto> getAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private BookingResponseDto mapToDto(Booking booking) {
        Customer cust = booking.getCustomer();
        DrivingLicenseDto licenseDto = null;
        if (cust.getDrivingLicense() != null) {
            licenseDto = DrivingLicenseDto.builder()
                    .id(cust.getDrivingLicense().getId())
                    .customerId(cust.getId())
                    .licenseNumber(cust.getDrivingLicense().getLicenseNumber())
                    .expiryDate(cust.getDrivingLicense().getExpiryDate())
                    .licenseImage(cust.getDrivingLicense().getLicenseImage())
                    .build();
        }

        CustomerResponseDto customerDto = CustomerResponseDto.builder()
                .id(cust.getId())
                .firstName(cust.getFirstName())
                .lastName(cust.getLastName())
                .email(cust.getEmail())
                .contactNumber(cust.getContactNumber())
                .address(cust.getAddress())
                .city(cust.getCity())
                .pincode(cust.getPincode())
                .role(cust.getRole().name())
                .drivingLicense(licenseDto)
                .createdAt(cust.getCreatedAt())
                .build();

        Variant v = booking.getVariant();
        VariantDto variantDto = VariantDto.builder()
                .id(v.getId())
                .companyId(v.getCompany().getId())
                .companyName(v.getCompany().getCompanyName())
                .variantName(v.getVariantName())
                .description(v.getDescription())
                .image(v.getImage())
                .modelNumber(v.getModelNumber())
                .modelYear(v.getModelYear())
                .fuelType(v.getFuelType())
                .ac(v.getAc())
                .seatingCapacity(v.getSeatingCapacity())
                .rentPerDay(v.getRentPerDay())
                .createdAt(v.getCreatedAt())
                .build();

        VehicleDto vehicleDto = null;
        if (booking.getVehicle() != null) {
            Vehicle veh = booking.getVehicle();
            vehicleDto = VehicleDto.builder()
                    .id(veh.getId())
                    .variantId(veh.getVariant().getId())
                    .variantName(veh.getVariant().getVariantName())
                    .companyName(veh.getVariant().getCompany().getCompanyName())
                    .registrationNumber(veh.getRegistrationNumber())
                    .availabilityStatus(veh.getAvailabilityStatus())
                    .createdAt(veh.getCreatedAt())
                    .build();
        }

        PaymentResponseDto paymentDto = null;
        Optional<Payment> paymentOpt = paymentRepository.findByBookingId(booking.getId());
        if (paymentOpt.isPresent()) {
            Payment p = paymentOpt.get();
            String maskedCard = "**** **** **** " + p.getCardNumber().substring(p.getCardNumber().length() - 4);
            paymentDto = PaymentResponseDto.builder()
                    .id(p.getId())
                    .bookingId(booking.getId())
                    .transactionId(p.getTransactionId())
                    .cardHolderName(p.getCardHolderName())
                    .maskedCardNumber(maskedCard)
                    .amount(p.getAmount())
                    .transactionTime(p.getTransactionTime())
                    .paymentStatus(p.getPaymentStatus())
                    .build();
        }

        return BookingResponseDto.builder()
                .id(booking.getId())
                .customer(customerDto)
                .variant(variantDto)
                .vehicle(vehicleDto)
                .fromDate(booking.getFromDate())
                .toDate(booking.getToDate())
                .totalDays(booking.getTotalDays())
                .totalRent(booking.getTotalRent())
                .bookingStatus(booking.getBookingStatus())
                .paymentStatus(booking.getPaymentStatus())
                .payment(paymentDto)
                .createdAt(booking.getCreatedAt())
                .build();
    }
}
