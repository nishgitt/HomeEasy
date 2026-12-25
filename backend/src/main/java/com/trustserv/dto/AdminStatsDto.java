package com.trustserv.dto;

public class AdminStatsDto {
    private long totalBookings;
    private long verifiedProviders;
    private long pendingVerifications;
    private long flaggedProviders;
    private long fraudAttemptsBlocked;
    private long emergencyRequestsCount;
    private double avgResponseTimeSeconds;
    private double overallSatisfaction;
    private double faceVerificationAccuracy;

    public AdminStatsDto() {}

    public long getTotalBookings() { return totalBookings; }
    public void setTotalBookings(long totalBookings) { this.totalBookings = totalBookings; }

    public long getVerifiedProviders() { return verifiedProviders; }
    public void setVerifiedProviders(long verifiedProviders) { this.verifiedProviders = verifiedProviders; }

    public long getPendingVerifications() { return pendingVerifications; }
    public void setPendingVerifications(long pendingVerifications) { this.pendingVerifications = pendingVerifications; }

    public long getFlaggedProviders() { return flaggedProviders; }
    public void setFlaggedProviders(long flaggedProviders) { this.flaggedProviders = flaggedProviders; }

    public long getFraudAttemptsBlocked() { return fraudAttemptsBlocked; }
    public void setFraudAttemptsBlocked(long fraudAttemptsBlocked) { this.fraudAttemptsBlocked = fraudAttemptsBlocked; }

    public long getEmergencyRequestsCount() { return emergencyRequestsCount; }
    public void setEmergencyRequestsCount(long emergencyRequestsCount) { this.emergencyRequestsCount = emergencyRequestsCount; }

    public double getAvgResponseTimeSeconds() { return avgResponseTimeSeconds; }
    public void setAvgResponseTimeSeconds(double avgResponseTimeSeconds) { this.avgResponseTimeSeconds = avgResponseTimeSeconds; }

    public double getOverallSatisfaction() { return overallSatisfaction; }
    public void setOverallSatisfaction(double overallSatisfaction) { this.overallSatisfaction = overallSatisfaction; }

    public double getFaceVerificationAccuracy() { return faceVerificationAccuracy; }
    public void setFaceVerificationAccuracy(double faceVerificationAccuracy) { this.faceVerificationAccuracy = faceVerificationAccuracy; }
}
