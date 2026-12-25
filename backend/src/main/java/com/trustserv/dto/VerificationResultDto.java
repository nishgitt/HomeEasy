package com.trustserv.dto;

public class VerificationResultDto {
    private boolean success;
    private boolean isVerified;
    private String verificationStatus; // APPROVED, REJECTED, FLAGGED
    private Double faceSimilarity;
    private String message;
    private boolean duplicateDetected;
    private boolean flaggedForReview;
    private String failureReason;

    public VerificationResultDto() {}

    public VerificationResultDto(boolean success, boolean isVerified, String verificationStatus, Double faceSimilarity, String message, boolean duplicateDetected, boolean flaggedForReview, String failureReason) {
        this.success = success;
        this.isVerified = isVerified;
        this.verificationStatus = verificationStatus;
        this.faceSimilarity = faceSimilarity;
        this.message = message;
        this.duplicateDetected = duplicateDetected;
        this.flaggedForReview = flaggedForReview;
        this.failureReason = failureReason;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public boolean isVerified() { return isVerified; }
    public void setVerified(boolean verified) { isVerified = verified; }

    public String getVerificationStatus() { return verificationStatus; }
    public void setVerificationStatus(String verificationStatus) { this.verificationStatus = verificationStatus; }

    public Double getFaceSimilarity() { return faceSimilarity; }
    public void setFaceSimilarity(Double faceSimilarity) { this.faceSimilarity = faceSimilarity; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public boolean isDuplicateDetected() { return duplicateDetected; }
    public void setDuplicateDetected(boolean duplicateDetected) { this.duplicateDetected = duplicateDetected; }

    public boolean isFlaggedForReview() { return flaggedForReview; }
    public void setFlaggedForReview(boolean flaggedForReview) { this.flaggedForReview = flaggedForReview; }

    public String getFailureReason() { return failureReason; }
    public void setFailureReason(String failureReason) { this.failureReason = failureReason; }
}
