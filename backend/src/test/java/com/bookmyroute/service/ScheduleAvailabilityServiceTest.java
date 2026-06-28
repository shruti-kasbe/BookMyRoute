package com.bookmyroute.service;

import com.bookmyroute.entity.Schedule;
import com.bookmyroute.exception.BusinessException;
import org.junit.jupiter.api.Test;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class ScheduleAvailabilityServiceTest {

    private static final ZoneId APP_ZONE = ZoneId.of("Asia/Kolkata");
    private static final Clock CLOCK = Clock.fixed(
            Instant.parse("2026-06-19T11:00:00Z"),
            APP_ZONE
    );

    private final ScheduleAvailabilityService service =
            new ScheduleAvailabilityService(APP_ZONE, CLOCK);

    @Test
    void searchWindowForTodayStartsAfterCurrentAppTime() {
        ScheduleAvailabilityService.SearchWindow window =
                service.searchWindow(LocalDate.of(2026, 6, 19));

        assertThat(window.minExclusiveDeparture()).isEqualTo(LocalDateTime.of(2026, 6, 19, 16, 30));
        assertThat(window.endInclusive()).isEqualTo(LocalDate.of(2026, 6, 19).atTime(23, 59, 59, 999_999_999));
    }

    @Test
    void searchWindowForFutureDateIncludesWholeDay() {
        ScheduleAvailabilityService.SearchWindow window =
                service.searchWindow(LocalDate.of(2026, 6, 20));

        assertThat(window.minExclusiveDeparture()).isEqualTo(LocalDate.of(2026, 6, 20).atStartOfDay().minusNanos(1));
        assertThat(window.endInclusive()).isEqualTo(LocalDate.of(2026, 6, 20).atTime(23, 59, 59, 999_999_999));
    }

    @Test
    void searchWindowRejectsPastDate() {
        assertThatThrownBy(() -> service.searchWindow(LocalDate.of(2026, 6, 18)))
                .isInstanceOf(BusinessException.class)
                .hasMessage("You cannot search for buses on a past date.");
    }

    @Test
    void ensureBookableRejectsDepartureAtCurrentTime() {
        Schedule schedule = new Schedule();
        schedule.setDepartureTime(LocalDateTime.of(2026, 6, 19, 16, 30));

        assertThatThrownBy(() -> service.ensureBookable(schedule))
                .isInstanceOf(BusinessException.class)
                .hasMessage("This bus has already departed. Please choose another available bus.");
    }
}
