package com.bookmyroute.service;

import com.bookmyroute.entity.Schedule;
import com.bookmyroute.exception.BusinessException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;

@Service
public class ScheduleAvailabilityService {

    private final ZoneId appZone;
    private final Clock clock;

    public ScheduleAvailabilityService(@Value("${app.time-zone:Asia/Kolkata}") String appTimeZone) {
        this.appZone = ZoneId.of(appTimeZone);
        this.clock = Clock.system(appZone);
    }

    ScheduleAvailabilityService(ZoneId appZone, Clock clock) {
        this.appZone = appZone;
        this.clock = clock;
    }

    public SearchWindow searchWindow(LocalDate travelDate) {
        LocalDate today = today();
        if (travelDate.isBefore(today)) {
            throw new BusinessException("You cannot search for buses on a past date.");
        }

        LocalDateTime endOfTravelDate = travelDate.atTime(LocalTime.MAX);
        LocalDateTime minExclusiveDeparture = travelDate.equals(today)
                ? now()
                : travelDate.atStartOfDay().minusNanos(1);

        return new SearchWindow(minExclusiveDeparture, endOfTravelDate);
    }

    public void ensureBookable(Schedule schedule) {
        if (!schedule.getDepartureTime().isAfter(now())) {
            throw new BusinessException("This bus has already departed. Please choose another available bus.");
        }
    }

    public LocalDate today() {
        return LocalDate.now(clock);
    }

    public LocalDateTime now() {
        return LocalDateTime.now(clock);
    }

    public record SearchWindow(LocalDateTime minExclusiveDeparture, LocalDateTime endInclusive) {
    }
}
