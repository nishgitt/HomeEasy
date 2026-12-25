package com.trustserv.service;

import com.trustserv.dto.VerificationRequestDto;
import com.trustserv.dto.VerificationResultDto;
import com.trustserv.model.ServiceProvider;
import com.trustserv.model.VerificationLog;
import com.trustserv.repository.ServiceProviderRepository;
import com.trustserv.repository.VerificationLogRepository;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Optional;

@Service
public class VerificationService {

    private final ServiceProviderRepository providerRepository;
    private final VerificationLogRepository verificationLogRepository;

    // Thresholds calibrated from paper IRE 1717808 Section III-A & IV-D:
    // Face match similarity threshold >= 0.75 for direct approval.
    // Euclidean distance below 0.6 treated as match.
    private static final double SIMILARITY_APPROVAL_THRESHOLD = 0.75;
    private static final double SIMILARITY_BORDERLINE_THRESHOLD = 0.60;

    public VerificationService(ServiceProviderRepository providerRepository, VerificationLogRepository verificationLogRepository) {
        this.providerRepository = providerRepository;
        this.verificationLogRepository = verificationLogRepository;
    }

    public VerificationResultDto verifyProvider(VerificationRequestDto dto) {
        Optional<ServiceProvider> provOpt = providerRepository.findById(dto.getProviderId());
        if (provOpt.isEmpty()) {
            return new VerificationResultDto(false, false, "REJECTED", 0.0, "Provider not found", false, false, "PROVIDER_NOT_FOUND");
        }

        ServiceProvider provider = provOpt.get();
        String idNumber = dto.getIdNumber() != null ? dto.getIdNumber().trim() : "";
        String idHash = hashIdNumber(idNumber);

        String maskedId = maskId(idNumber);

        // 1. Check for Duplicate ID Fraud (Table III: Same Aadhaar number submitted twice)
        Optional<ServiceProvider> existingProvWithHash = providerRepository.findByIdHash(idHash);
        if (existingProvWithHash.isPresent() && !existingProvWithHash.get().getId().equals(provider.getId())) {
            logVerification(provider.getId(), provider.getName(), dto.getIdType(), maskedId, idHash,
                    dto.getFaceSimilarity(), "REJECTED", "DUPLICATE_ID");

            return new VerificationResultDto(
                    false,
                    false,
                    "REJECTED",
                    dto.getFaceSimilarity(),
                    "Duplicate Government ID detected: This " + dto.getIdType() + " is already registered by another verified account.",
                    true,
                    false,
                    "DUPLICATE_ID"
            );
        }

        // 2. Check Anti-Spoofing / Liveness Check (Table III)
        if (dto.getLivenessPassed() != null && !dto.getLivenessPassed()) {
            logVerification(provider.getId(), provider.getName(), dto.getIdType(), maskedId, idHash,
                    dto.getFaceSimilarity(), "REJECTED", "PHOTO_SPOOFING");

            return new VerificationResultDto(
                    false,
                    false,
                    "REJECTED",
                    dto.getFaceSimilarity(),
                    "Photo spoofing detected: Live webcam motion or eye-blink check failed.",
                    false,
                    false,
                    "PHOTO_SPOOFING"
            );
        }

        // 3. AI Biometric Face Verification (Section III-A)
        double score = dto.getFaceSimilarity() != null ? dto.getFaceSimilarity() : 0.0;
        provider.setIdType(dto.getIdType());
        provider.setIdNumber(maskedId);
        provider.setIdHash(idHash);
        provider.setFaceMatchScore(score);
        if (dto.getIdDocumentImage() != null) provider.setIdDocumentImage(dto.getIdDocumentImage());
        if (dto.getSelfieImage() != null) provider.setSelfieImage(dto.getSelfieImage());

        if (score >= SIMILARITY_APPROVAL_THRESHOLD) {
            // PASS - High confidence match
            provider.setIsVerified(true);
            provider.setVerificationStatus("APPROVED");
            providerRepository.save(provider);

            logVerification(provider.getId(), provider.getName(), dto.getIdType(), maskedId, idHash,
                    score, "APPROVED", "NONE");

            return new VerificationResultDto(
                    true,
                    true,
                    "APPROVED",
                    score,
                    "Biometric face authentication successful (Confidence: " + String.format("%.1f", score * 100) + "%). Account verified!",
                    false,
                    false,
                    "NONE"
            );
        } else if (score >= SIMILARITY_BORDERLINE_THRESHOLD) {
            // BORDERLINE - Flag for manual admin review
            provider.setIsVerified(false);
            provider.setVerificationStatus("FLAGGED");
            providerRepository.save(provider);

            logVerification(provider.getId(), provider.getName(), dto.getIdType(), maskedId, idHash,
                    score, "FLAGGED", "BORDERLINE_CONFIDENCE");

            return new VerificationResultDto(
                    true,
                    false,
                    "FLAGGED",
                    score,
                    "Face match confidence (" + String.format("%.1f", score * 100) + "%) is borderline. Forwarded to Admin for manual document inspection.",
                    false,
                    true,
                    "BORDERLINE_CONFIDENCE"
            );
        } else {
            // FAIL - Face mismatch
            provider.setIsVerified(false);
            provider.setVerificationStatus("REJECTED");
            providerRepository.save(provider);

            logVerification(provider.getId(), provider.getName(), dto.getIdType(), maskedId, idHash,
                    score, "REJECTED", "FACE_MISMATCH");

            return new VerificationResultDto(
                    false,
                    false,
                    "REJECTED",
                    score,
                    "Face authentication failed (Confidence: " + String.format("%.1f", score * 100) + "%). The live selfie does not match the photo on the government ID.",
                    false,
                    false,
                    "FACE_MISMATCH"
            );
        }
    }

    public ServiceProvider adminReviewDecision(Long providerId, boolean approve, String reason) {
        ServiceProvider provider = providerRepository.findById(providerId)
                .orElseThrow(() -> new RuntimeException("Provider not found"));

        if (approve) {
            provider.setIsVerified(true);
            provider.setVerificationStatus("APPROVED");
        } else {
            provider.setIsVerified(false);
            provider.setVerificationStatus("REJECTED");
        }
        return providerRepository.save(provider);
    }

    private void logVerification(Long providerId, String providerName, String idType, String idMasked, String idHash,
                                 Double score, String status, String reason) {
        VerificationLog log = new VerificationLog();
        log.setProviderId(providerId);
        log.setProviderName(providerName);
        log.setIdType(idType);
        log.setIdNumberMasked(idMasked);
        log.setIdHash(idHash);
        log.setFaceSimilarityScore(score);
        log.setStatus(status);
        log.setFailureReason(reason);
        verificationLogRepository.save(log);
    }

    private String hashIdNumber(String idNumber) {
        if (idNumber == null || idNumber.isEmpty()) return "";
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encodedHash = digest.digest(idNumber.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : encodedHash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            return String.valueOf(idNumber.hashCode());
        }
    }

    private String maskId(String idNumber) {
        if (idNumber == null || idNumber.length() < 4) return "XXXX-XXXX-XXXX";
        int len = idNumber.length();
        String last4 = idNumber.substring(len - 4);
        return "XXXX-XXXX-" + last4;
    }
}
