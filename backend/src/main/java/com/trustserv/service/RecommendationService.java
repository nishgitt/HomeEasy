package com.trustserv.service;

import com.trustserv.dto.RecommendationDto;
import com.trustserv.model.ServiceProvider;
import com.trustserv.repository.ServiceProviderRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecommendationService {

    private final ServiceProviderRepository providerRepository;

    public RecommendationService(ServiceProviderRepository providerRepository) {
        this.providerRepository = providerRepository;
    }

    public List<RecommendationDto> getRecommendations(String category, Double customerLat, Double customerLng, String sortBy) {
        List<ServiceProvider> providers;
        if (category != null && !category.equalsIgnoreCase("all") && !category.trim().isEmpty()) {
            providers = providerRepository.findByCategory(category);
        } else {
            providers = providerRepository.findAll();
        }

        double userLat = customerLat != null ? customerLat : 13.0827; // Default Chennai
        double userLng = customerLng != null ? customerLng : 80.2707;

        List<RecommendationDto> dtos = new ArrayList<>();

        for (ServiceProvider p : providers) {
            double pLat = p.getLatitude() != null ? p.getLatitude() : userLat + 0.02;
            double pLng = p.getLongitude() != null ? p.getLongitude() : userLng + 0.02;

            double distanceKm = calculateHaversineDistance(userLat, userLng, pLat, pLng);

            // Compute Component Scores (0 to 100)
            double ratingScore = (p.getRating() != null ? p.getRating() / 5.0 : 0.8) * 100.0;
            double proximityScore = Math.max(0.0, 100.0 - (distanceKm * 5.0)); // decays with distance
            double experienceScore = Math.min(100.0, (p.getExperienceYears() != null ? p.getExperienceYears() : 1) * 12.0);
            double responseScore = Math.max(0.0, 100.0 - ((p.getResponseTimeMinutes() != null ? p.getResponseTimeMinutes() : 20) * 2.5));
            double verificationScore = Boolean.TRUE.equals(p.getIsVerified()) ? 100.0 : 20.0;

            // Hybrid Weighted Composite Relevance Formula (Section III-B & Section V-B)
            // w1=0.30 (Rating), w2=0.25 (Proximity), w3=0.15 (Experience), w4=0.15 (Response Time), w5=0.15 (Biometric Verification)
            double composite = (ratingScore * 0.30)
                    + (proximityScore * 0.25)
                    + (experienceScore * 0.15)
                    + (responseScore * 0.15)
                    + (verificationScore * 0.15);

            int matchPercentage = (int) Math.min(99, Math.max(65, Math.round(composite)));

            // Build Human-Readable Explainability Badges (Section III-B)
            List<String> badges = new ArrayList<>();
            if (Boolean.TRUE.equals(p.getIsVerified())) {
                badges.add("Biometrically Verified");
            }
            if (p.getRating() != null && p.getRating() >= 4.7) {
                badges.add("Highly Rated in Your Area");
            }
            if (distanceKm <= 3.5) {
                badges.add("Nearby (< " + String.format("%.1f", distanceKm) + " km)");
            }
            if (p.getResponseTimeMinutes() != null && p.getResponseTimeMinutes() <= 15) {
                badges.add("Fast Responder (<15 min)");
            }
            if (p.getReviewCount() != null && p.getReviewCount() > 10) {
                badges.add("Frequently Booked by Users");
            }

            String reason;
            if (badges.contains("Highly Rated in Your Area") && badges.contains("Fast Responder (<15 min)")) {
                reason = "Top rated nearby with exceptional response speed";
            } else if (distanceKm <= 3.0) {
                reason = "Closest verified professional to your location";
            } else if (p.getRating() != null && p.getRating() >= 4.8) {
                reason = "Consistently recommended for stellar 5-star customer ratings";
            } else {
                reason = "Trusted match based on your preferences & service category";
            }

            dtos.add(new RecommendationDto(p, composite, matchPercentage, badges, Math.round(distanceKm * 10.0) / 10.0, reason));
        }

        // Sorting
        if ("distance".equalsIgnoreCase(sortBy)) {
            dtos.sort(Comparator.comparingDouble(RecommendationDto::getDistanceKm));
        } else if ("rating".equalsIgnoreCase(sortBy)) {
            dtos.sort((a, b) -> Double.compare(
                    b.getProvider().getRating() != null ? b.getProvider().getRating() : 0,
                    a.getProvider().getRating() != null ? a.getProvider().getRating() : 0));
        } else if ("price_asc".equalsIgnoreCase(sortBy)) {
            dtos.sort((a, b) -> Double.compare(
                    a.getProvider().getHourlyRate() != null ? a.getProvider().getHourlyRate() : 0,
                    b.getProvider().getHourlyRate() != null ? b.getProvider().getHourlyRate() : 0));
        } else {
            // Default: Composite Relevance Score Descending
            dtos.sort((a, b) -> Double.compare(b.getCompositeScore(), a.getCompositeScore()));
        }

        return dtos;
    }

    private double calculateHaversineDistance(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; // Earth radius in km
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}
