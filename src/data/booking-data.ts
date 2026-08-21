/**
 * Centralized test data for the restful-booker API tests.
 * The admin credentials are the public demo ones documented by the API itself
 * (https://restful-booker.herokuapp.com/apidoc/index.html).
 */

import { type Booking } from '../api/BookingApiClient';

export const API_AUTH = {
  valid: { username: 'admin', password: 'password123' },
  invalid: { username: 'not_a_real_admin', password: 'wrong_password' },
} as const;

export const BOOKINGS: Record<'standard' | 'updated', Booking> = {
  standard: {
    firstname: 'Jane',
    lastname: 'Doe',
    totalprice: 250,
    depositpaid: true,
    bookingdates: { checkin: '2026-09-01', checkout: '2026-09-05' },
    additionalneeds: 'Breakfast',
  },
  updated: {
    firstname: 'Janet',
    lastname: 'Smith',
    totalprice: 375,
    depositpaid: false,
    bookingdates: { checkin: '2026-10-10', checkout: '2026-10-15' },
    additionalneeds: 'Late checkout',
  },
};

/** An id far above anything the demo API will ever hand out. */
export const NON_EXISTENT_BOOKING_ID = 999999999;
