package com.example.Travel.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.Travel.entity.Booking;
import com.example.Travel.service.BookingService;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // ✅ Create booking for a user (EXISTING)
    @PostMapping("/user/{userId}")
    public Booking createBooking(
            @PathVariable Long userId,
            @RequestBody Booking booking) {

        return bookingService.createBooking(userId, booking);
    }

    // ✅ Get all bookings of a user (EXISTING)
    @GetMapping("/user/{userId}")
    public List<Booking> getBookingsByUser(@PathVariable Long userId) {
        return bookingService.getBookingsByUser(userId);
    }

    // ✅ NEW ENDPOINT (ADDED — NOTHING REMOVED)
    @PostMapping("/create/{userId}")
    public Booking createBookingNew(
            @PathVariable Long userId,
            @RequestBody Booking booking) {

        return bookingService.createBooking(userId, booking);
    }
}
