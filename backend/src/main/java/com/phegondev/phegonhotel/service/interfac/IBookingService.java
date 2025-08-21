package com.phegondev.phegonhotel.service.interfac;

import com.phegondev.phegonhotel.dto.Response;
import com.phegondev.phegonhotel.entity.Booking;

public interface IBookingService {

    Response saveBooking(Long roomId, Long userId, Booking bookingRequest);

    Response findBookingByConfirmationCode(String confirmationCode);

    Response getAllBookings();

    Response cancelBooking(Long bookingId);

}