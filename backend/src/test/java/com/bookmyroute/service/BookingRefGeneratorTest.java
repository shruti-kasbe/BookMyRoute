package com.bookmyroute.service;

import com.bookmyroute.entity.Booking;
import com.bookmyroute.repository.BookingRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BookingRefGeneratorTest {

    @Mock
    private BookingRepository bookingRepository;

    @Test
    void generateStartsAtOneWhenNoBookingExistsForToday() {
        String prefix = todayPrefix();
        when(bookingRepository.findTopByBookingRefStartingWithOrderByBookingRefDesc(eq(prefix)))
                .thenReturn(Optional.empty());

        String bookingRef = new BookingRefGenerator(bookingRepository).generate();

        assertThat(bookingRef).isEqualTo(prefix + "00001");
    }

    @Test
    void generateContinuesAfterLatestBookingForToday() {
        String prefix = todayPrefix();
        Booking latest = new Booking();
        latest.setBookingRef(prefix + "00041");
        when(bookingRepository.findTopByBookingRefStartingWithOrderByBookingRefDesc(eq(prefix)))
                .thenReturn(Optional.of(latest));

        String bookingRef = new BookingRefGenerator(bookingRepository).generate();

        assertThat(bookingRef).isEqualTo(prefix + "00042");
    }

    private String todayPrefix() {
        return "BMR-" + LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd")) + "-";
    }
}
