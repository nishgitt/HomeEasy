package com.trustserv.controller;

import com.trustserv.model.ServiceProvider;
import com.trustserv.repository.ServiceProviderRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/providers")
public class ProviderController {

    private final ServiceProviderRepository providerRepository;

    public ProviderController(ServiceProviderRepository providerRepository) {
        this.providerRepository = providerRepository;
    }

    @GetMapping
    public ResponseEntity<List<ServiceProvider>> getAllProviders() {
        return ResponseEntity.ok(providerRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceProvider> getProviderById(@PathVariable Long id) {
        return providerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<ServiceProvider>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(providerRepository.findByCategory(category));
    }

    @PutMapping("/{id}/availability")
    public ResponseEntity<ServiceProvider> toggleAvailability(@PathVariable Long id, @RequestParam boolean available) {
        return providerRepository.findById(id).map(p -> {
            p.setIsAvailable(available);
            return ResponseEntity.ok(providerRepository.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }
}
