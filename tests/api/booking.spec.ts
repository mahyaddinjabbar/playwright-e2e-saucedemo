import { test, expect } from '../../src/fixtures';
import {
  type AuthResponse,
  type Booking,
  type CreateBookingResponse,
} from '../../src/api/BookingApiClient';
import { API_AUTH, BOOKINGS, NON_EXISTENT_BOOKING_ID } from '../../src/data/booking-data';

// Schema-shape matcher for a booking object — asserts field presence and types
// without pinning values, so it composes with exact-value assertions where needed.
const bookingShape = {
  firstname: expect.any(String),
  lastname: expect.any(String),
  totalprice: expect.any(Number),
  depositpaid: expect.any(Boolean),
  bookingdates: {
    checkin: expect.any(String),
    checkout: expect.any(String),
  },
  additionalneeds: expect.any(String),
};

test.describe('Booking API', () => {
  test('valid credentials return an auth token', async ({ bookingApi }) => {
    const response = await bookingApi.createToken(API_AUTH.valid.username, API_AUTH.valid.password);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as AuthResponse;
    expect(body).toEqual({ token: expect.any(String) });
    expect(body.token?.length).toBeGreaterThan(0);
  });

  test('a created booking can be retrieved with the same data', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(BOOKINGS.standard);
    expect(createResponse.status()).toBe(200);

    const created = (await createResponse.json()) as CreateBookingResponse;
    expect(created).toEqual({
      bookingid: expect.any(Number),
      booking: bookingShape,
    });
    expect(created.booking).toEqual(BOOKINGS.standard);

    const getResponse = await bookingApi.getBooking(created.bookingid);
    expect(getResponse.status()).toBe(200);

    const fetched = (await getResponse.json()) as Booking;
    expect(fetched).toEqual(BOOKINGS.standard);
  });

  test('a booking can be updated with a valid token', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as CreateBookingResponse;

    const token = await bookingApi.getValidToken(API_AUTH.valid.username, API_AUTH.valid.password);
    const updateResponse = await bookingApi.updateBooking(bookingid, BOOKINGS.updated, token);
    expect(updateResponse.status()).toBe(200);

    const updated = (await updateResponse.json()) as Booking;
    expect(updated).toEqual(bookingShape);
    expect(updated).toEqual(BOOKINGS.updated);
  });

  test('a booking can be deleted and is gone afterwards', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as CreateBookingResponse;

    const token = await bookingApi.getValidToken(API_AUTH.valid.username, API_AUTH.valid.password);
    const deleteResponse = await bookingApi.deleteBooking(bookingid, token);
    // restful-booker quirk: successful DELETE responds 201, not 200/204.
    expect(deleteResponse.status()).toBe(201);

    const getResponse = await bookingApi.getBooking(bookingid);
    expect(getResponse.status()).toBe(404);
  });

  test('invalid credentials do not yield a token', async ({ bookingApi }) => {
    const response = await bookingApi.createToken(
      API_AUTH.invalid.username,
      API_AUTH.invalid.password,
    );
    // restful-booker quirk: bad credentials still respond 200, with a reason instead of a token.
    expect(response.status()).toBe(200);

    const body = (await response.json()) as AuthResponse;
    expect(body).toEqual({ reason: 'Bad credentials' });
    expect(body.token).toBeUndefined();
  });

  test('updating a booking with an invalid token is forbidden', async ({ bookingApi }) => {
    const createResponse = await bookingApi.createBooking(BOOKINGS.standard);
    const { bookingid } = (await createResponse.json()) as CreateBookingResponse;

    const updateResponse = await bookingApi.updateBooking(
      bookingid,
      BOOKINGS.updated,
      'not-a-real-token',
    );
    expect(updateResponse.status()).toBe(403);
  });

  test('requesting a non-existent booking id returns 404', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking(NON_EXISTENT_BOOKING_ID);
    expect(response.status()).toBe(404);
  });
});
