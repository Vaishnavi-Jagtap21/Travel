package com.example.Travel.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.Travel.entity.User;
import com.example.Travel.repo.UserRepo;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepo userRepo;
    private final BCryptPasswordEncoder encoder;

    public UserController(UserRepo userRepo, BCryptPasswordEncoder encoder) {
        this.userRepo = userRepo;
        this.encoder = encoder;
    }

    // =========================
    // ✅ REGISTER
    // =========================
    @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {

        Map<String, String> res = new HashMap<>();

        if (userRepo.findByEmail(user.getEmail()).isPresent()) {
            res.put("status", "EXISTS");
            res.put("message", "Email already exists");
            return res;
        }

        user.setPassword(encoder.encode(user.getPassword()));
        userRepo.save(user);

        res.put("status", "SUCCESS");
        res.put("message", "Account created");
        return res;
    }

    // =========================
    // ✅ LOGIN (ONLY ONE METHOD)
    // =========================
    @PostMapping("/auth")
    public Map<String, Object> login(@RequestBody User req) {

        Map<String, Object> res = new HashMap<>();

        Optional<User> optUser = userRepo.findByEmail(req.getEmail());

        if (optUser.isEmpty()) {
            res.put("status", "NO_ACCOUNT");
            return res;
        }

        User user = optUser.get();

        if (!encoder.matches(req.getPassword(), user.getPassword())) {
            res.put("status", "WRONG_PASSWORD");
            return res;
        }

        res.put("status", "SUCCESS");
        res.put("userId", user.getId());   // 🔥 IMPORTANT FOR BOOKINGS
        res.put("name", user.getName());
        return res;
    }

    // =========================
    // ✅ FORGOT PASSWORD
    // =========================
    @PostMapping("/forgot")
    public Map<String, String> forgotPassword(@RequestBody Map<String, String> request) {

        String email = request.get("email");
        Map<String, String> res = new HashMap<>();

        Optional<User> optUser = userRepo.findByEmail(email);
        if (optUser.isEmpty()) {
            res.put("status", "NO_ACCOUNT");
            return res;
        }

        User user = optUser.get();

        String token = UUID.randomUUID().toString();
        user.setResetToken(token);
        user.setTokenExpiry(LocalDateTime.now().plusMinutes(15));

        userRepo.save(user);

        res.put("status", "SUCCESS");
        res.put("token", token); // ⚠ demo only (email in real apps)
        return res;
    }

    // =========================
    // ✅ RESET PASSWORD
    // =========================
    @PostMapping("/reset")
    public Map<String, String> resetPassword(@RequestBody Map<String, String> req) {

        String token = req.get("token");
        String newPassword = req.get("password");

        Map<String, String> res = new HashMap<>();

        Optional<User> optUser = userRepo.findByResetToken(token);

        if (optUser.isEmpty()) {
            res.put("status", "INVALID");
            res.put("message", "Invalid token");
            return res;
        }

        User user = optUser.get();

        if (user.getTokenExpiry() == null ||
            user.getTokenExpiry().isBefore(LocalDateTime.now())) {

            res.put("status", "EXPIRED");
            res.put("message", "Token expired");
            return res;
        }

        user.setPassword(encoder.encode(newPassword));
        user.setResetToken(null);
        user.setTokenExpiry(null);

        userRepo.save(user);

        res.put("status", "SUCCESS");
        res.put("message", "Password reset successful");
        return res;
    }
}
