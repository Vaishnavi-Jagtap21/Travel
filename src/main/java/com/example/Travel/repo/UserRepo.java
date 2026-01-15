package com.example.Travel.repo;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Travel.entity.User;

public interface UserRepo extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByResetToken(String resetToken);
}
