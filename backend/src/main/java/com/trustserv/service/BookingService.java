package com.trustserv.service;

import com.trustserv.dto.BookingRequestDto;
import com.trustserv.model.Booking;
import com.trustserv.model.ServiceProvider;
import com.trustserv.repository.BookingRepository;
import com.trustserv.repository.ServiceProviderRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ServiceProviderRepository providerRepository;

    public BookingService(BookingRepository bookingRepository, ServiceProviderRepository providerRepository) {
        this.bookingRepository = bookingRepository;
        this.providerRepository = providerRepository;
    }

    public Booking createBooking(BookingRequestDto dto) {
        ServiceProvider provider = providerRepository.findById(dto.getProviderId())
                .orElseThrow(() -> new RuntimeException("Provider not found"));

        Booking b = new Booking();
        b.setCustomerId(dto.getCustomerId() != null ? dto.getCustomerId() : 1L);
        b.setCustomerName(dto.getCustomerName() != null ? dto.getCustomerName() : "Customer");
        b.setCustomerPhone(dto.getCustomerPhone() != null ? dto.getCustomerPhone() : "+91 98765 43210");
        b.setProviderId(provider.getId());
        b.setProviderName(provider.getName());
        b.setServiceCategory(dto.getServiceCategory() != null ? dto.getServiceCategory() : provider.getCategory());
        b.setAppointmentDate(dto.getAppointmentDate() != null ? dto.getAppointmentDate() : "Today");
        b.setTimeSlot(dto.getTimeSlot() != null ? dto.getTimeSlot() : "10:00 AM - 12:00 PM");
        b.setAddress(dto.getAddress() != null ? dto.getAddress() : "Customer Address");
        b.setProblemNotes(dto.getProblemNotes() != null ? dto.getProblemNotes() : "General service inspection & maintenance");
        b.setStatus("CONFIRMED"); // Auto-confirmed on checkout
        b.setTotalAmount(dto.getTotalAmount() != null ? dto.getTotalAmount() : (provider.getHourlyRate() != null ? provider.getHourlyRate() : 399.0));
        b.setPaymentStatus("PENDING");

        return bookingRepository.save(b);
    }

    public Booking updateStatus(Long bookingId, String newStatus) {
        Booking b = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        b.setStatus(newStatus);
        return bookingRepository.save(b);
    }

    public List<Booking> getCustomerBookings(Long customerId) {
        return bookingRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }

    public List<Booking> getProviderBookings(Long providerId) {
        return bookingRepository.findByProviderIdOrderByCreatedAtDesc(providerId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
}
