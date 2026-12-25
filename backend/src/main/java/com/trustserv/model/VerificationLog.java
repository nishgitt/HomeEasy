package com.trustserv.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "verification_logs")
public class VerificationLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long providerId;
    private String providerName;

    private String idType;
    private String idNumberMasked;
    private String idHash;

    private Double faceSimilarityScore; // 0.0 - 1.0
    private String status; // APPROVED, REJECTED, FLAGGED
    private String failureReason; // "FACE_MISMATCH", "DUPLICATE_ID", "PHOTO_SPOOFING", "NONE"

    private LocalDateTime detectedAt = LocalDateTime.now();

    public VerificationLog() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getProviderId() { return providerId; }
    public void setProviderId(Long providerId) { this.providerId = providerId; }

    public String getProviderName() { return providerName; }
    public void setProviderName(String providerName) { this.providerName = providerName; }

    public String getIdType() { return idType; }
    public void setIdType(String idType) { this.idType = idType; }

    public String getIdNumberMasked() { return idNumberMasked; }
    public void setIdNumberMasked(String idNumberMasked) { this.idNumberMasked = idNumberMasked; }

    public String getIdHash() { return idHash; }
    public void setIdHash(String idHash) { this.idHash = idHash; }

    public Double getFaceSimilarityScore() { return faceSimilarityScore; }
    public void setFaceSimilarityScore(Double faceSimilarityScore) { this.faceSimilarityScore = faceSimilarityScore; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getFailureReason() { return failureReason; }
    public void setFailureReason(String failureReason) { this.failureReason = failureReason; }

    public LocalDateTime getDetectedAt() { return detectedAt; }
    public void setDetectedAt(LocalDateTime detectedAt) { this.detectedAt = detectedAt; }
}
