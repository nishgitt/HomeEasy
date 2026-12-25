package com.trustserv.dto;

public class VerificationRequestDto {
    private Long providerId;
    private String idType; // AADHAAR, DRIVING_LICENSE, PASSPORT
    private String idNumber;
    private String idDocumentImage; // base64 or URL
    private String selfieImage; // base64 captured from live webcam
    private Double faceSimilarity; // 0.0 - 1.0 calculated from Face-API
    private Boolean livenessPassed; // Anti-spoofing check

    public VerificationRequestDto() {}

    public Long getProviderId() { return providerId; }
    public void setProviderId(Long providerId) { this.providerId = providerId; }

    public String getIdType() { return idType; }
    public void setIdType(String idType) { this.idType = idType; }

    public String getIdNumber() { return idNumber; }
    public void setIdNumber(String idNumber) { this.idNumber = idNumber; }

    public String getIdDocumentImage() { return idDocumentImage; }
    public void setIdDocumentImage(String idDocumentImage) { this.idDocumentImage = idDocumentImage; }

    public String getSelfieImage() { return selfieImage; }
    public void setSelfieImage(String selfieImage) { this.selfieImage = selfieImage; }

    public Double getFaceSimilarity() { return faceSimilarity; }
    public void setFaceSimilarity(Double faceSimilarity) { this.faceSimilarity = faceSimilarity; }

    public Boolean getLivenessPassed() { return livenessPassed; }
    public void setLivenessPassed(Boolean livenessPassed) { this.livenessPassed = livenessPassed; }
}
