package com.trustserv.service;

import com.trustserv.dto.EmergencyRequestDto;
import com.trustserv.model.EmergencyRequest;
import com.trustserv.model.ServiceProvider;
import com.trustserv.repository.EmergencyRequestRepository;
import com.trustserv.repository.ServiceProviderRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class EmergencyService {

    private final EmergencyRequestRepository emergencyRepository;
    private final ServiceProviderRepository providerRepository;

    // Configurable emergency radius (default 5.0 km from Paper Section VII-D)
    private static final double EMERGENCY_RADIUS_KM = 8.0;

    public EmergencyService(EmergencyRequestRepository emergencyRepository, ServiceProviderRepository providerRepository) {
        this.emergencyRepository = emergencyRepository;
        this.providerRepository = providerRepository;
    }

    public EmergencyRequest createEmergencyRequest(EmergencyRequestDto dto) {
        EmergencyRequest req = new EmergencyRequest();
        req.setCustomerId(dto.getCustomerId());
        req.setCustomerName(dto.getCustomerName() != null ? dto.getCustomerName() : "Emergency Caller");
        req.setCustomerPhone(dto.getCustomerPhone() != null ? dto.getCustomerPhone() : "+91 98765 43210");
        req.setServiceCategory(dto.getServiceCategory());
        req.setProblemDescription(dto.getProblemDescription());
        req.setLatitude(dto.getLatitude() != null ? dto.getLatitude() : 13.0827);
        req.setLongitude(dto.getLongitude() != null ? dto.getLongitude() : 80.2707);
        req.setAddress(dto.getAddress() != null ? dto.getAddress() : "Current Location");
        req.setPriority("CRITICAL");
        req.setStatus("ALERT_BROADCAST");

        // Broadcast to all verified, available providers in matching category
        List<ServiceProvider> verified = providerRepository.findByCategory(dto.getServiceCategory());
        int respondersCount = 0;
        for (ServiceProvider p : verified) {
            if (Boolean.TRUE.equals(p.getIsVerified()) && Boolean.TRUE.equals(p.getIsAvailable())) {
                respondersCount++;
            }
        }
        req.setBroadcastCount(Math.max(3, respondersCount));
        req.setEtaMinutes(10);

        return emergencyRepository.save(req);
    }

    public EmergencyRequest acceptEmergency(Long emergencyId, Long providerId) {
        EmergencyRequest req = emergencyRepository.findById(emergencyId)
                .orElseThrow(() -> new RuntimeException("Emergency request not found"));

        if (!"ALERT_BROADCAST".equals(req.getStatus())) {
            throw new RuntimeException("This emergency request has already been assigned to another provider.");
        }

        ServiceProvider provider = providerRepository.findById(providerId)
                .orElseThrow(() -> new RuntimeException("Provider not found"));

        req.setStatus("ASSIGNED");
        req.setAssignedProviderId(provider.getId());
        req.setAssignedProviderName(provider.getName());
        req.setAssignedProviderPhone(provider.getPhone());
        req.setAcceptedAt(LocalDateTime.now());
        req.setEtaMinutes(Math.max(5, provider.getResponseTimeMinutes() != null ? provider.getResponseTimeMinutes() : 12));

        return emergencyRepository.save(req);
    }

    public EmergencyRequest updateStatus(Long emergencyId, String status) {
        EmergencyRequest req = emergencyRepository.findById(emergencyId)
                .orElseThrow(() -> new RuntimeException("Emergency request not found"));
        req.setStatus(status);
        return emergencyRepository.save(req);
    }

    public List<EmergencyRequest> getActiveEmergencies() {
        return emergencyRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<EmergencyRequest> getBroadcastsForCategory(String category) {
        return emergencyRepository.findByStatusOrderByCreatedAtDesc("ALERT_BROADCAST");
    }
}
