package com.trustserv.controller;

import com.trustserv.dto.PaymentRequestDto;
import com.trustserv.dto.PaymentResponseDto;
import com.trustserv.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/process")
    public ResponseEntity<PaymentResponseDto> processPayment(@RequestBody PaymentRequestDto dto) {
        return ResponseEntity.ok(paymentService.processPayment(dto));
    }
}
