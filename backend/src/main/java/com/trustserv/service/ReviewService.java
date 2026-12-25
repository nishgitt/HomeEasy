package com.trustserv.service;

import com.trustserv.dto.ReviewRequestDto;
import com.trustserv.model.Booking;
import com.trustserv.model.Review;
import com.trustserv.model.ServiceProvider;
import com.trustserv.repository.BookingRepository;
import com.trustserv.repository.ReviewRepository;
import com.trustserv.repository.ServiceProviderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ServiceProviderRepository providerRepository;
    private final BookingRepository bookingRepository;

    public ReviewService(ReviewRepository reviewRepository, ServiceProviderRepository providerRepository, BookingRepository bookingRepository) {
        this.reviewRepository = reviewRepository;
        this.providerRepository = providerRepository;
        this.bookingRepository = bookingRepository;
    }

    public Review addReview(ReviewRequestDto dto) {
        ServiceProvider provider = providerRepository.findById(dto.getProviderId())
                .orElseThrow(() -> new RuntimeException("Provider not found"));

        Review review = new Review();
        review.setBookingId(dto.getBookingId());
        review.setCustomerId(dto.getCustomerId() != null ? dto.getCustomerId() : 1L);
        review.setCustomerName("Verified Customer");
        review.setProviderId(provider.getId());
        review.setProviderName(provider.getName());
        review.setRating(dto.getRating() != null ? dto.getRating() : 5);
        review.setComment(dto.getComment() != null ? dto.getComment() : "Great service and professional work.");
        review = reviewRepository.save(review);

        // Aggregate Ratings
        List<Review> allReviews = reviewRepository.findByProviderIdOrderByCreatedAtDesc(provider.getId());
        double sum = 0.0;
        for (Review r : allReviews) {
            sum += r.getRating();
        }
        double avg = Math.round((sum / allReviews.size()) * 10.0) / 10.0;
        provider.setRating(avg);
        provider.setReviewCount(allReviews.size());

        // Paper Section III-E: "Providers with average ratings below 3.0 are flagged for admin review."
        if (avg < 3.0) {
            provider.setVerificationStatus("FLAGGED");
        }

        providerRepository.save(provider);

        // Mark booking as completed if not already
        if (dto.getBookingId() != null) {
            bookingRepository.findById(dto.getBookingId()).ifPresent(b -> {
                b.setStatus("COMPLETED");
                bookingRepository.save(b);
            });
        }

        return review;
    }

    public List<Review> getProviderReviews(Long providerId) {
        return reviewRepository.findByProviderIdOrderByCreatedAtDesc(providerId);
    }
}
