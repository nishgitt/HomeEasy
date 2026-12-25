package com.trustserv.service;

import com.trustserv.dto.AuthRequest;
import com.trustserv.dto.AuthResponse;
import com.trustserv.dto.ProviderRegisterDto;
import com.trustserv.model.ServiceProvider;
import com.trustserv.model.User;
import com.trustserv.repository.ServiceProviderRepository;
import com.trustserv.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final ServiceProviderRepository providerRepository;

    public AuthService(UserRepository userRepository, ServiceProviderRepository providerRepository) {
        this.userRepository = userRepository;
        this.providerRepository = providerRepository;
    }

    public AuthResponse login(AuthRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            ServiceProvider provider = null;
            if ("PROVIDER".equalsIgnoreCase(user.getRole())) {
                provider = providerRepository.findByUserId(user.getId()).orElse(null);
            }
            String token = "jwt_" + UUID.randomUUID().toString().replace("-", "");
            return new AuthResponse(token, user, provider, "Login successful");
        }

        // Auto-provision user if demo login
        User newUser = new User(
                request.getName() != null ? request.getName() : "Demo User",
                request.getEmail(),
                request.getPhone() != null ? request.getPhone() : "+91 98765 43210",
                request.getRole() != null ? request.getRole() : "CUSTOMER",
                "12, Anna Nagar",
                request.getCity() != null ? request.getCity() : "Chennai",
                13.0827,
                80.2707
        );
        userRepository.save(newUser);
        String token = "jwt_" + UUID.randomUUID().toString().replace("-", "");
        return new AuthResponse(token, newUser, null, "User registered and logged in");
    }

    public AuthResponse registerProvider(ProviderRegisterDto dto) {
        if (userRepository.existsByEmail(dto.getEmail())) {
            User existing = userRepository.findByEmail(dto.getEmail()).get();
            ServiceProvider existingProv = providerRepository.findByUserId(existing.getId()).orElse(null);
            return new AuthResponse("jwt_" + UUID.randomUUID().toString().replace("-", ""), existing, existingProv, "Account already exists");
        }

        User user = new User(
                dto.getName(),
                dto.getEmail(),
                dto.getPhone(),
                "PROVIDER",
                dto.getArea() != null ? dto.getArea() : "Central",
                dto.getCity() != null ? dto.getCity() : "Chennai",
                dto.getLatitude() != null ? dto.getLatitude() : 13.0827,
                dto.getLongitude() != null ? dto.getLongitude() : 80.2707
        );
        user = userRepository.save(user);

        ServiceProvider provider = new ServiceProvider();
        provider.setUserId(user.getId());
        provider.setName(dto.getName());
        provider.setEmail(dto.getEmail());
        provider.setPhone(dto.getPhone());
        provider.setCategory(dto.getCategory() != null ? dto.getCategory() : "Electrician");
        provider.setSkills(dto.getSkills() != null ? dto.getSkills() : "Repairs, Maintenance");
        provider.setExperienceYears(dto.getExperienceYears() != null ? dto.getExperienceYears() : 3);
        provider.setHourlyRate(dto.getHourlyRate() != null ? dto.getHourlyRate() : 399.0);
        provider.setBio(dto.getBio() != null ? dto.getBio() : "Experienced professional dedicated to quality work.");
        provider.setCity(dto.getCity() != null ? dto.getCity() : "Chennai");
        provider.setArea(dto.getArea() != null ? dto.getArea() : "Anna Nagar");
        provider.setLatitude(dto.getLatitude() != null ? dto.getLatitude() : 13.0827);
        provider.setLongitude(dto.getLongitude() != null ? dto.getLongitude() : 80.2707);
        provider.setIsVerified(false);
        provider.setVerificationStatus("PENDING");
        provider = providerRepository.save(provider);

        String token = "jwt_" + UUID.randomUUID().toString().replace("-", "");
        return new AuthResponse(token, user, provider, "Provider registration submitted. Please complete AI face & ID verification.");
    }
}
