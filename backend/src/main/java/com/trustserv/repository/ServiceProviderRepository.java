package com.trustserv.repository;

import com.trustserv.model.ServiceProvider;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceProviderRepository extends JpaRepository<ServiceProvider, Long> {
    List<ServiceProvider> findByCategory(String category);
    List<ServiceProvider> findByIsVerifiedTrue();
    List<ServiceProvider> findByVerificationStatus(String verificationStatus);
    Optional<ServiceProvider> findByIdHash(String idHash);
    Optional<ServiceProvider> findByEmail(String email);
    Optional<ServiceProvider> findByUserId(Long userId);
    List<ServiceProvider> findByRatingLessThan(Double rating);
}
