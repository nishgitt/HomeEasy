package com.trustserv.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "emergency_requests")
public class EmergencyRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long customerId;
    private String customerName;
    private String customerPhone;

    @Column(nullable = false)
    private String serviceCategory; // Electrician, Plumber, Locksmith, etc.

    @Column(length = 1000, nullable = false)
    private String problemDescription;

    private Double latitude;
    private Double longitude;
    private String address;

    // ALERT_BROADCAST, ASSIGNED, EN_ROUTE, RESOLVED, CANCELLED
    private String status = "ALERT_BROADCAST";

    private Long assignedProviderId;
    private String assignedProviderName;
    private String assignedProviderPhone;

    private String priority = "CRITICAL"; // CRITICAL, HIGH
    private Integer etaMinutes = 12;
    private Integer broadcastCount = 5;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime acceptedAt;

    public EmergencyRequest() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getCustomerPhone() { return customerPhone; }
    public void setCustomerPhone(String customerPhone) { this.customerPhone = customerPhone; }

    public String getServiceCategory() { return serviceCategory; }
    public void setServiceCategory(String serviceCategory) { this.serviceCategory = serviceCategory; }

    public String getProblemDescription() { return problemDescription; }
    public void setProblemDescription(String problemDescription) { this.problemDescription = problemDescription; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Long getAssignedProviderId() { return assignedProviderId; }
    public void setAssignedProviderId(Long assignedProviderId) { this.assignedProviderId = assignedProviderId; }

    public String getAssignedProviderName() { return assignedProviderName; }
    public void setAssignedProviderName(String assignedProviderName) { this.assignedProviderName = assignedProviderName; }

    public String getAssignedProviderPhone() { return assignedProviderPhone; }
    public void setAssignedProviderPhone(String assignedProviderPhone) { this.assignedProviderPhone = assignedProviderPhone; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public Integer getEtaMinutes() { return etaMinutes; }
    public void setEtaMinutes(Integer etaMinutes) { this.etaMinutes = etaMinutes; }

    public Integer getBroadcastCount() { return broadcastCount; }
    public void setBroadcastCount(Integer broadcastCount) { this.broadcastCount = broadcastCount; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getAcceptedAt() { return acceptedAt; }
    public void setAcceptedAt(LocalDateTime acceptedAt) { this.acceptedAt = acceptedAt; }
}
