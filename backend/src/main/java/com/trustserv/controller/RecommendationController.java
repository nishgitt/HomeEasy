package com.trustserv.controller;

import com.trustserv.dto.RecommendationDto;
import com.trustserv.service.RecommendationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping
    public ResponseEntity<List<RecommendationDto>> getRecommendations(
            @RequestParam(required = false, defaultValue = "all") String category,
            @RequestParam(required = false, defaultValue = "13.0827") Double lat,
            @RequestParam(required = false, defaultValue = "80.2707") Double lng,
            @RequestParam(required = false, defaultValue = "hybrid") String sortBy) {

        return ResponseEntity.ok(recommendationService.getRecommendations(category, lat, lng, sortBy));
    }
}
