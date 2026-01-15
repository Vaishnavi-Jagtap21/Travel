package com.example.Travel.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Travel.entity.Booking;
import com.example.Travel.entity.User;
import com.example.Travel.repo.BookingRepo;
import com.example.Travel.repo.UserRepo;

@Service
public class BookingService {

    private final BookingRepo bookingRepo;
    private final UserRepo userRepo;

    public BookingService(BookingRepo bookingRepo, UserRepo userRepo) {
        this.bookingRepo = bookingRepo;
        this.userRepo = userRepo;
    }

    // ✅ Create booking for user (FIXED)
 // ✅ FIXED VERSION
    public Booking createBooking(Long userId, Booking booking) {

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        booking.setBookingStatus("CONFIRMED");

        // ✅ Correct relationship handling
        booking.getUsers().add(user);
        user.getBookings().add(booking);

        // ✅ Save ONLY owning side
        return bookingRepo.save(booking);
    }


    // ✅ Get all bookings of a user (NO CHANGE)
    public List<Booking> getBookingsByUser(Long userId) {

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return user.getBookings();
    }
}
