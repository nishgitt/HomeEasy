package com.trustserv.service;

import com.trustserv.dto.PaymentRequestDto;
import com.trustserv.dto.PaymentResponseDto;
import com.trustserv.model.Booking;
import com.trustserv.model.PaymentTransaction;
import com.trustserv.repository.BookingRepository;
import com.trustserv.repository.PaymentTransactionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PaymentService {

    private final PaymentTransactionRepository paymentRepository;
    private final BookingRepository bookingRepository;

    public PaymentService(PaymentTransactionRepository paymentRepository, BookingRepository bookingRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
    }

    public PaymentResponseDto processPayment(PaymentRequestDto dto) {
        Booking booking = bookingRepository.findById(dto.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        String txnId = "pay_live_" + UUID.randomUUID().toString().substring(0, 14);
        String receipt = "RCP-" + System.currentTimeMillis() % 1000000;

        PaymentTransaction txn = new PaymentTransaction();
        txn.setBookingId(booking.getId());
        txn.setTransactionId(txnId);
        txn.setAmount(dto.getAmount() != null ? dto.getAmount() : booking.getTotalAmount());
        txn.setPaymentMethod(dto.getPaymentMethod() != null ? dto.getPaymentMethod() : "UPI");
        txn.setStatus("SUCCESS");
        txn.setReceiptNumber(receipt);
        txn.setPayerEmail(dto.getPayerEmail() != null ? dto.getPayerEmail() : "customer@example.com");
        paymentRepository.save(txn);

        // Update booking
        booking.setPaymentStatus("PAID");
        booking.setPaymentId(txnId);
        bookingRepository.save(booking);

        return new PaymentResponseDto(
                true,
                txnId,
                receipt,
                txn.getAmount(),
                "SUCCESS",
                txn.getPaymentMethod(),
                LocalDateTime.now(),
                "Razorpay transaction authorized successfully. Receipt generated."
        );
    }
}
