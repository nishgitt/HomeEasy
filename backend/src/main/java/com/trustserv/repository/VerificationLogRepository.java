package com.trustserv.repository;

import com.trustserv.model.VerificationLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VerificationLogRepository extends JpaRepository<VerificationLog, Long> {
    List<VerificationLog> findAllByOrderByDetectedAtDesc();
    List<VerificationLog> findByStatusOrderByDetectedAtDesc(String status);
    long countByStatus(String status);
}
