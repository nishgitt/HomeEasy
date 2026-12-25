package com.trustserv.service;

import com.trustserv.model.*;
import com.trustserv.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ServiceProviderRepository providerRepository;
    private final BookingRepository bookingRepository;
    private final ReviewRepository reviewRepository;
    private final PaymentTransactionRepository paymentRepository;
    private final VerificationLogRepository verificationLogRepository;
    private final EmergencyRequestRepository emergencyRepository;

    public DataInitializer(UserRepository userRepository, ServiceProviderRepository providerRepository,
                           BookingRepository bookingRepository, ReviewRepository reviewRepository,
                           PaymentTransactionRepository paymentRepository, VerificationLogRepository verificationLogRepository,
                           EmergencyRequestRepository emergencyRepository) {
        this.userRepository = userRepository;
        this.providerRepository = providerRepository;
        this.bookingRepository = bookingRepository;
        this.reviewRepository = reviewRepository;
        this.paymentRepository = paymentRepository;
        this.verificationLogRepository = verificationLogRepository;
        this.emergencyRepository = emergencyRepository;
    }

    @Override
    public void run(String... args) {
        if (providerRepository.count() > 0) return;

        // 1. Create Default Users (Customer & Admin)
        User admin = new User("System Administrator", "admin@trustserv.ai", "+91 99000 11223", "ADMIN", "Cyber Tower HQ", "Chennai", 13.0827, 80.2707);
        userRepository.save(admin);

        User customer = new User("Nishanth", "customer@trustserv.ai", "+91 98401 23456", "CUSTOMER", "Flat 402, Green Park Avenue", "Chennai", 13.0827, 80.2707);
        customer = userRepository.save(customer);

        // 2. Verified Service Providers
        createProvider(
                "Rajesh Kumar", "rajesh.elec@trustserv.ai", "+91 98402 11223", "Electrician",
                "Rewiring, Circuit Breaker, Switchboards, Inverter Repair, Short Circuit",
                8, 449.0, 4.9, 38, true, "APPROVED",
                "AADHAAR", "XXXX-XXXX-9142", "sha256_hash_rajesh_9142",
                0.96, 12, "Anna Nagar", "Chennai", 13.0850, 80.2100,
                "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=60",
                "Licensed Senior Electrician with 8+ years experience in domestic & industrial wiring. Certified safety standards."
        );

        createProvider(
                "Selvam Arumugam", "selvam.plumb@trustserv.ai", "+91 98403 22334", "Plumber",
                "Pipe Leakage, Tap Installation, Sanitary Fittings, Drainage Clearing, Water Heater",
                7, 399.0, 4.8, 42, true, "APPROVED",
                "AADHAAR", "XXXX-XXXX-7821", "sha256_hash_selvam_7821",
                0.94, 15, "T. Nagar", "Chennai", 13.0418, 80.2341,
                "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=500&auto=format&fit=crop&q=60",
                "Expert plumber specializing in rapid leak arrest, pipeline pressure testing, and modern sanitary installations."
        );

        createProvider(
                "Murugan Pandian", "murugan.carp@trustserv.ai", "+91 98404 33445", "Carpenter",
                "Modular Furniture, Door Locks, Wood Polish, Wardrobe Repair, Custom Shelving",
                9, 499.0, 4.9, 29, true, "APPROVED",
                "DRIVING_LICENSE", "XXXX-XXXX-4512", "sha256_hash_murugan_4512",
                0.95, 20, "Adyar", "Chennai", 13.0012, 80.2565,
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
                "Master wood craftsman with 9 years of precision carpentry, lock security repairs, and bespoke home furniture."
        );

        createProvider(
                "Deepa Swaminathan", "deepa.clean@trustserv.ai", "+91 98405 44556", "Housekeeping",
                "Deep Home Cleaning, Kitchen Sanitization, Bathroom Scrubbing, Sofa & Carpet Shampooing",
                5, 349.0, 4.8, 51, true, "APPROVED",
                "AADHAAR", "XXXX-XXXX-3367", "sha256_hash_deepa_3367",
                0.97, 10, "Velachery", "Chennai", 12.9815, 80.2180,
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60",
                "Professional hygiene specialist utilizing eco-friendly solutions and motorized scrubbers for pristine living spaces."
        );

        createProvider(
                "Karthik Narayanan", "karthik.app@trustserv.ai", "+91 98406 55667", "Appliance Repair",
                "AC Servicing, Gas Refill, Refrigerator Cooling Fix, Washing Machine PCB, Microwave",
                6, 499.0, 4.7, 34, true, "APPROVED",
                "AADHAAR", "XXXX-XXXX-6619", "sha256_hash_karthik_6619",
                0.92, 14, "Mylapore", "Chennai", 13.0368, 80.2676,
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60",
                "Certified HVAC & home appliance technician with rapid diagnostic tools for all major inverter and smart appliances."
        );

        createProvider(
                "Anand Babu", "anand.paint@trustserv.ai", "+91 98407 66778", "Painter",
                "Interior Painting, Waterproofing, Wall Stencils, Exterior Emulsion, Damp Proofing",
                8, 399.0, 4.9, 27, true, "APPROVED",
                "PASSPORT", "XXXX-XXXX-8901", "sha256_hash_anand_8901",
                0.93, 25, "Kodambakkam", "Chennai", 13.0524, 80.2255,
                "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&auto=format&fit=crop&q=60",
                "Experienced painting contractor specializing in dust-free sanding, waterproof barrier coatings, and premium finishes."
        );

        // 3. Demo Pending Verification Provider (For Live Webcam Biometric Test)
        ServiceProvider pendingProv = createProvider(
                "Manoj Verma", "manoj.verma@trustserv.ai", "+91 98408 77889", "Electrician",
                "Electrical Fittings, Inverter Wiring",
                4, 380.0, 5.0, 0, false, "PENDING",
                "AADHAAR", "Pending Verification", null,
                0.0, 20, "Guindy", "Chennai", 13.0067, 80.2021,
                "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=60",
                "Newly registered electrician ready to complete AI biometric face verification."
        );

        // 4. Flagged Provider (Low Rating / Borderline Confidence for Admin Review Queue)
        createProvider(
                "Ramesh Chandran", "ramesh.plumb@trustserv.ai", "+91 98409 88990", "Plumber",
                "General Pipe Fixing",
                2, 280.0, 2.7, 14, false, "FLAGGED",
                "AADHAAR", "XXXX-XXXX-1144", "sha256_hash_ramesh_1144",
                0.68, 35, "Tambaram", "Chennai", 12.9249, 80.1000,
                "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&auto=format&fit=crop&q=60",
                "Account automatically flagged by system due to low customer satisfaction ratings (< 3.0 threshold)."
        );

        // 5. Seed Historical Bookings and Reviews
        ServiceProvider rajesh = providerRepository.findByEmail("rajesh.elec@trustserv.ai").orElse(null);
        if (rajesh != null && customer != null) {
            Booking b1 = new Booking();
            b1.setCustomerId(customer.getId());
            b1.setCustomerName(customer.getName());
            b1.setCustomerPhone(customer.getPhone());
            b1.setProviderId(rajesh.getId());
            b1.setProviderName(rajesh.getName());
            b1.setServiceCategory(rajesh.getCategory());
            b1.setAppointmentDate("2026-10-28");
            b1.setTimeSlot("10:00 AM - 12:00 PM");
            b1.setAddress("Flat 402, Green Park Avenue, Anna Nagar");
            b1.setProblemNotes("Frequent MCB tripping in main kitchen circuit.");
            b1.setStatus("COMPLETED");
            b1.setTotalAmount(449.0);
            b1.setPaymentStatus("PAID");
            b1.setPaymentId("pay_live_89127391823");
            b1 = bookingRepository.save(b1);

            PaymentTransaction p1 = new PaymentTransaction();
            p1.setBookingId(b1.getId());
            p1.setTransactionId("pay_live_89127391823");
            p1.setAmount(449.0);
            p1.setPaymentMethod("UPI");
            p1.setStatus("SUCCESS");
            p1.setReceiptNumber("RCP-981245");
            p1.setPayerEmail(customer.getEmail());
            paymentRepository.save(p1);

            Review r1 = new Review();
            r1.setBookingId(b1.getId());
            r1.setCustomerId(customer.getId());
            r1.setCustomerName("Nishanth");
            r1.setProviderId(rajesh.getId());
            r1.setProviderName(rajesh.getName());
            r1.setRating(5);
            r1.setComment("Rajesh arrived in under 12 minutes! Fixed the MCB short circuit cleanly. Verified credentials gave great peace of mind.");
            reviewRepository.save(r1);
        }

        // 6. Seed Fraud Prevention Verification Logs (Table III from Paper)
        logFraud("Fake ID Submission", "AADHAAR", "XXXX-XXXX-9999", "sha256_fake_doc_9999", 0.41, "REJECTED", "FACE_MISMATCH");
        logFraud("Duplicate Aadhaar Re-registration", "AADHAAR", "XXXX-XXXX-9142", "sha256_hash_rajesh_9142", 0.94, "REJECTED", "DUPLICATE_ID");
        logFraud("Photo Spoofing Attempt", "DRIVING_LICENSE", "XXXX-XXXX-3311", "sha256_spoof_3311", 0.52, "REJECTED", "PHOTO_SPOOFING");

        // 7. Seed Simulated Emergency Request
        EmergencyRequest er = new EmergencyRequest();
        er.setCustomerId(customer.getId());
        er.setCustomerName(customer.getName());
        er.setCustomerPhone(customer.getPhone());
        er.setServiceCategory("Plumber");
        er.setProblemDescription("Urgent! Major pipe burst under main washbasin, water flooding living area.");
        er.setAddress("Flat 402, Green Park Avenue, Anna Nagar");
        er.setLatitude(13.0827);
        er.setLongitude(80.2707);
        er.setPriority("CRITICAL");
        er.setStatus("ALERT_BROADCAST");
        er.setBroadcastCount(4);
        er.setEtaMinutes(10);
        emergencyRepository.save(er);
    }

    private ServiceProvider createProvider(
            String name, String email, String phone, String category, String skills,
            int exp, double rate, double rating, int reviews, boolean verified, String status,
            String idType, String idNumber, String idHash, double matchScore, int respTime,
            String area, String city, double lat, double lng, String photo, String bio) {

        User u = new User(name, email, phone, "PROVIDER", area, city, lat, lng);
        u = userRepository.save(u);

        ServiceProvider p = new ServiceProvider();
        p.setUserId(u.getId());
        p.setName(name);
        p.setEmail(email);
        p.setPhone(phone);
        p.setCategory(category);
        p.setSkills(skills);
        p.setExperienceYears(exp);
        p.setHourlyRate(rate);
        p.setRating(rating);
        p.setReviewCount(reviews);
        p.setIsVerified(verified);
        p.setVerificationStatus(status);
        p.setIdType(idType);
        p.setIdNumber(idNumber);
        p.setIdHash(idHash);
        p.setFaceMatchScore(matchScore);
        p.setResponseTimeMinutes(respTime);
        p.setArea(area);
        p.setCity(city);
        p.setLatitude(lat);
        p.setLongitude(lng);
        p.setProfileImage(photo);
        p.setBio(bio);
        p.setIsAvailable(true);

        return providerRepository.save(p);
    }

    private void logFraud(String name, String idType, String maskedId, String idHash, double score, String status, String reason) {
        VerificationLog log = new VerificationLog();
        log.setProviderName(name);
        log.setIdType(idType);
        log.setIdNumberMasked(maskedId);
        log.setIdHash(idHash);
        log.setFaceSimilarityScore(score);
        log.setStatus(status);
        log.setFailureReason(reason);
        verificationLogRepository.save(log);
    }
}
