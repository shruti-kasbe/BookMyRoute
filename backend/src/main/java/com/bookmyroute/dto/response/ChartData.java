package com.bookmyroute.dto.response;

import java.math.BigDecimal;

public class ChartData {
    private String date;
    private String name;
    private BigDecimal revenue;
    private long bookings;

    public ChartData() {
    }

    public ChartData(String date, String name, BigDecimal revenue, long bookings) {
        this.date = date;
        this.name = name;
        this.revenue = revenue;
        this.bookings = bookings;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getRevenue() {
        return revenue;
    }

    public void setRevenue(BigDecimal revenue) {
        this.revenue = revenue;
    }

    public long getBookings() {
        return bookings;
    }

    public void setBookings(long bookings) {
        this.bookings = bookings;
    }
}
