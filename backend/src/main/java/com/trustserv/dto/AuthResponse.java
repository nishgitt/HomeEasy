package com.trustserv.dto;

import com.trustserv.model.ServiceProvider;
import com.trustserv.model.User;

public class AuthResponse {
    private String token;
    private User user;
    private ServiceProvider provider;
    private String message;

    public AuthResponse() {}

    public AuthResponse(String token, User user, ServiceProvider provider, String message) {
        this.token = token;
        this.user = user;
        this.provider = provider;
        this.message = message;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public ServiceProvider getProvider() { return provider; }
    public void setProvider(ServiceProvider provider) { this.provider = provider; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
