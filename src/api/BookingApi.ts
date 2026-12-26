import { APIRequestContext, APIResponse, expect } from '@playwright/test';

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
}

export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  async getToken(username: string, password: string): Promise<string> {
    const response = await this.request.post('auth', { data: { username, password } });
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    return body.token;
  }

  ping(): Promise<APIResponse> {
    return this.request.get('ping');
  }

  createBooking(booking: Booking): Promise<APIResponse> {
    return this.request.post('booking', { data: booking });
  }

  getBooking(id: number): Promise<APIResponse> {
    return this.request.get(`booking/${id}`);
  }

  updateBooking(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`booking/${id}`, { data: booking, headers: { Cookie: `token=${token}` } });
  }

  patchBooking(id: number, changes: Partial<Booking>, token: string): Promise<APIResponse> {
    return this.request.patch(`booking/${id}`, { data: changes, headers: { Cookie: `token=${token}` } });
  }

  deleteBooking(id: number, token?: string): Promise<APIResponse> {
    const headers: Record<string, string> = token ? { Cookie: `token=${token}` } : {};
    return this.request.delete(`booking/${id}`, { headers });
  }
}