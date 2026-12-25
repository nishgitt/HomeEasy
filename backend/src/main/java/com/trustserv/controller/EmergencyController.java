package com.trustserv.controller;

import com.trustserv.dto.EmergencyRequestDto;
import com.trustserv.model.EmergencyRequest;
import com.trustserv.service.EmergencyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emergency")
public class EmergencyController {

    private final EmergencyService emergencyService;

    public EmergencyController(EmergencyService emergencyService) {
        this.emergencyService = emergencyService;
    }

    @PostMapping("/request")
    public ResponseEntity<EmergencyRequest> triggerEmergency(@RequestBody EmergencyRequestDto dto) {
        return ResponseEntity.ok(emergencyService.createEmergencyRequest(dto));
    }

    @PostMapping("/{id}/accept")
    public ResponseEntity<EmergencyRequest> acceptEmergency(@PathVariable Long id, @RequestParam Long providerId) {
        return ResponseEntity.ok(emergencyService.acceptEmergency(id, providerId));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<EmergencyRequest> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(emergencyService.updateStatus(id, status));
    }

    @GetMapping("/active")
    public ResponseEntity<List<EmergencyRequest>> getActiveEmergencies() {
        return ResponseEntity.ok(emergencyService.getActiveEmergencies());
    }

    @GetMapping("/broadcasts/{category}")
    public ResponseEntity<List<EmergencyRequest>> getBroadcastsForCategory(@PathVariable String category) {
        return ResponseEntity.ok(emergencyService.getBroadcastsForCategory(category));
    }
}
