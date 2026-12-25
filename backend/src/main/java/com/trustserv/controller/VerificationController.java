package com.trustserv.controller;

import com.trustserv.dto.VerificationRequestDto;
import com.trustserv.dto.VerificationResultDto;
import com.trustserv.model.ServiceProvider;
import com.trustserv.service.VerificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/verification")
public class VerificationController {

    private final VerificationService verificationService;

    public VerificationController(VerificationService verificationService) {
        this.verificationService = verificationService;
    }

    @PostMapping("/verify")
    public ResponseEntity<VerificationResultDto> verifyProvider(@RequestBody VerificationRequestDto dto) {
        return ResponseEntity.ok(verificationService.verifyProvider(dto));
    }

    @PostMapping("/admin-review")
    public ResponseEntity<ServiceProvider> adminReview(
            @RequestParam Long providerId,
            @RequestParam boolean approve,
            @RequestParam(required = false, defaultValue = "") String reason) {
        return ResponseEntity.ok(verificationService.adminReviewDecision(providerId, approve, reason));
    }
}
