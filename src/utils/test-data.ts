import type { Booking } from '../api/BookingApi';
export interface EmployeeData {
  name: string;
  firstName: string;
  lastName: string;
  errors?: number;
}

/** 9-digit unique ID (OrangeHRM allows max 10 characters) */
export function uniqueId(): string {
  const time = `${Date.now() % 100_000_000}`.padStart(8, '0');
  const random = Math.floor(Math.random() * 10);
  return `${time}${random}`;
}



/** A valid booking; pass only the fields you want to change */
export function newBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Ravi',
    lastname: `Kumar${uniqueId()}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}