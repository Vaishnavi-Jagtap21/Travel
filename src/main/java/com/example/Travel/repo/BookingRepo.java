package com.example.Travel.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Travel.entity.Booking;

public interface BookingRepo extends JpaRepository<Booking,Long>{

}
