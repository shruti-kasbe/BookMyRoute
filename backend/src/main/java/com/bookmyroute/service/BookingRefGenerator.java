package com.bookmyroute.service;

import com.bookmyroute.entity.Booking;
import com.bookmyroute.repository.BookingRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
public class BookingRefGenerator {

    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final String PREFIX = "BMR-";
    private static final int SEQUENCE_WIDTH = 5;

    private final BookingRepository bookingRepository;

    public BookingRefGenerator(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public synchronized String generate() {
        String date = LocalDate.now().format(DATE_FORMAT);
        String prefix = PREFIX + date + "-";
        long nextSequence = bookingRepository.findTopByBookingRefStartingWithOrderByBookingRefDesc(prefix)
                .map(Booking::getBookingRef)
                .map(ref -> ref.substring(prefix.length()))
                .map(this::parseSequence)
                .orElse(0L) + 1L;

        return prefix + String.format("%0" + SEQUENCE_WIDTH + "d", nextSequence);
    }

    private long parseSequence(String sequence) {
        try {
            return Long.parseLong(sequence);
        } catch (NumberFormatException ex) {
            return 0L;
        }
    }
}
