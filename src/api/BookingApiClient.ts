import { type APIRequestContext, type APIResponse } from '@playwright/test';


// API client for the restful-booker service.
// Wraps Playwright's built-in APIRequestContext — endpoints and payload shapes
// live here, never in test files (the API-layer equivalent of a Page Object).
// Methods return the raw APIResponse so tests can assert on status codes,
// including negative cases.

export type BookingDates = {
  checkin: string;
  checkout: string;
};

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
};

export type AuthResponse = {
  token?: string;
  reason?: string;
};

export type CreateBookingResponse = {
  bookingid: number;
  booking: Booking;
};

export class BookingApiClient {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async createToken(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', { data: { username, password } });
  }

  /** Convenience wrapper for tests that just need a valid token to proceed. */
  async getValidToken(username: string, password: string): Promise<string> {
    const response = await this.createToken(username, password);
    const body = (await response.json()) as AuthResponse;
    if (!body.token) {
      throw new Error(`Expected an auth token but got: ${JSON.stringify(body)}`);
    }
    return body.token;
  }

  async createBooking(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  async getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`/booking/${bookingId}`);
  }

  // restful-booker authorizes mutations via a token cookie, not a Bearer header.
  async updateBooking(bookingId: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${bookingId}`, {
      data: booking,
      headers: { Cookie: `token=${token}` },
    });
  }

  async deleteBooking(bookingId: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
  }
}
