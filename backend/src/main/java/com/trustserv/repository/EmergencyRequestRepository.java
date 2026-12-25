package com.trustserv.repository;

import com.trustserv.model.EmergencyRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmergencyRequestRepository extends JpaRepository<EmergencyRequest, Long> {
    List<EmergencyRequest> findByStatusOrderByCreatedAtDesc(String status);
    List<EmergencyRequest> findByCustomerIdOrderByCreatedAtDesc(Long customerId);
    List<EmergencyRequest> findByAssignedProviderIdOrderByCreatedAtDesc(Long providerId);
    List<EmergencyRequest> findAllByOrderByCreatedAtDesc();
}
