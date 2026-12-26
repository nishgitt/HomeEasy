package com.trustserv.service;

import com.resend.Resend;
import com.resend.core.exception.ResendException;
import com.resend.services.emails.model.CreateEmailOptions;
import com.resend.services.emails.model.CreateEmailResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);
    private static final String DEFAULT_FROM = "onboarding@resend.dev";

    private final Resend resend;

    public EmailService() {
        String apiKey = System.getenv("RESEND_API_KEY");
        if (apiKey == null || apiKey.isBlank()) {
            log.warn("RESEND_API_KEY is not set. Email sending is disabled until it is configured.");
            this.resend = null;
        } else {
            this.resend = new Resend(apiKey);
        }
    }

    public String sendEmail(String to, String subject, String htmlBody) {
        if (resend == null) {
            log.error("Cannot send email to {}: RESEND_API_KEY is not configured.", to);
            return null;
        }

        CreateEmailOptions params = CreateEmailOptions.builder()
                .from(DEFAULT_FROM)
                .to(to)
                .subject(subject)
                .html(htmlBody)
                .build();

        try {
            CreateEmailResponse response = resend.emails().send(params);
            String emailId = response != null ? response.getId() : null;
            log.info("Email sent successfully to {} (id={})", to, emailId);
            return emailId;
        } catch (ResendException e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage(), e);
            return null;
        }
    }
}
