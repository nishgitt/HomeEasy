package com.trustserv.dto;

import com.trustserv.model.ServiceProvider;
import java.util.List;

public class RecommendationDto {
    private ServiceProvider provider;
    private Double compositeScore; // 0.0 - 100.0
    private Integer matchPercentage;
    private List<String> badges; // e.g. ["Highly Rated Nearby", "Fast Responder", "Identity Verified"]
    private Double distanceKm;
    private String recommendationReason;

    public RecommendationDto() {}

    public RecommendationDto(ServiceProvider provider, Double compositeScore, Integer matchPercentage, List<String> badges, Double distanceKm, String recommendationReason) {
        this.provider = provider;
        this.compositeScore = compositeScore;
        this.matchPercentage = matchPercentage;
        this.badges = badges;
        this.distanceKm = distanceKm;
        this.recommendationReason = recommendationReason;
    }

    public ServiceProvider getProvider() { return provider; }
    public void setProvider(ServiceProvider provider) { this.provider = provider; }

    public Double getCompositeScore() { return compositeScore; }
    public void setCompositeScore(Double compositeScore) { this.compositeScore = compositeScore; }

    public Integer getMatchPercentage() { return matchPercentage; }
    public void setMatchPercentage(Integer matchPercentage) { this.matchPercentage = matchPercentage; }

    public List<String> getBadges() { return badges; }
    public void setBadges(List<String> badges) { this.badges = badges; }

    public Double getDistanceKm() { return distanceKm; }
    public void setDistanceKm(Double distanceKm) { this.distanceKm = distanceKm; }

    public String getRecommendationReason() { return recommendationReason; }
    public void setRecommendationReason(String recommendationReason) { this.recommendationReason = recommendationReason; }
}
