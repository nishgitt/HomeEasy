package com.trustserv.controller;

import com.trustserv.dto.AdminStatsDto;
import com.trustserv.model.ServiceProvider;
import com.trustserv.model.VerificationLog;
import com.trustserv.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/stats")
    public ResponseEntity<AdminStatsDto> getStats() {
        return ResponseEntity.ok(adminService.getSystemStats());
    }

    @GetMapping("/pending")
    public ResponseEntity<List<ServiceProvider>> getPendingProviders() {
        return ResponseEntity.ok(adminService.getPendingAndFlaggedProviders());
    }

    @GetMapping("/logs")
    public ResponseEntity<List<VerificationLog>> getLogs() {
        return ResponseEntity.ok(adminService.getVerificationLogs());
    }

    @PutMapping("/provider/{id}/status")
    public ResponseEntity<ServiceProvider> updateProviderStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam boolean isVerified) {
        return ResponseEntity.ok(adminService.setProviderStatus(id, status, isVerified));
    }
}
