package com.trustserv.dto;

import java.time.LocalDateTime;

public class PaymentResponseDto {
    private boolean success;
    private String transactionId;
    private String receiptNumber;
    private Double amount;
    private String status;
    private String paymentMethod;
    private LocalDateTime timestamp;
    private String message;

    public PaymentResponseDto() {}

    public PaymentResponseDto(boolean success, String transactionId, String receiptNumber, Double amount, String status, String paymentMethod, LocalDateTime timestamp, String message) {
        this.success = success;
        this.transactionId = transactionId;
        this.receiptNumber = receiptNumber;
        this.amount = amount;
        this.status = status;
        this.paymentMethod = paymentMethod;
        this.timestamp = timestamp;
        this.message = message;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }

    public String getReceiptNumber() { return receiptNumber; }
    public void setReceiptNumber(String receiptNumber) { this.receiptNumber = receiptNumber; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
