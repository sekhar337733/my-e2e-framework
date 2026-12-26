import { test, expect } from '../../src/fixtures';
import { env } from '../../src/config/env';
import { newBooking } from '../../src/utils/test-data';

test.describe('Booking API', () => {

  test('health check @api', async ({ bookingApi }) => {
    const response = await bookingApi.ping();
    expect(response.status()).toBe(201);
  });

  test('create and get a booking @api', async ({ bookingApi }) => {
    const booking = newBooking();

    const created = await bookingApi.createBooking(booking);
    expect(created.status()).toBe(200);
    const body = await created.json();
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toEqual(booking);

    const fetched = await bookingApi.getBooking(body.bookingid);
    expect(fetched.status()).toBe(200);
    expect(await fetched.json()).toEqual(booking);
  });

  test('update a booking with PUT @api', async ({ bookingApi }) => {
    const token = await bookingApi.getToken(env.bookerUser, env.bookerPass);
    const { bookingid } = await (await bookingApi.createBooking(newBooking())).json();

    const updated = newBooking({ firstname: 'Updated', totalprice: 300 });
    const response = await bookingApi.updateBooking(bookingid, updated, token);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(updated);
  });

  test('partially update a booking with PATCH @api', async ({ bookingApi }) => {
    const token = await bookingApi.getToken(env.bookerUser, env.bookerPass);
    const original = newBooking();
    const { bookingid } = await (await bookingApi.createBooking(original)).json();

    const response = await bookingApi.patchBooking(bookingid, { additionalneeds: 'Dinner' }, token);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.additionalneeds).toBe('Dinner');
    expect(body.firstname).toBe(original.firstname);      // other fields unchanged
  });

  test('delete a booking, then it is gone @api', async ({ bookingApi }) => {
    const token = await bookingApi.getToken(env.bookerUser, env.bookerPass);
    const { bookingid } = await (await bookingApi.createBooking(newBooking())).json();

    const deleted = await bookingApi.deleteBooking(bookingid, token);
    expect(deleted.status()).toBe(201);                    // this API returns 201, not 204

    const fetched = await bookingApi.getBooking(bookingid);
    expect(fetched.status()).toBe(404);
  });

  // ❌ Negative tests
  test('delete without token is forbidden @api', async ({ bookingApi }) => {
    const { bookingid } = await (await bookingApi.createBooking(newBooking())).json();

    const response = await bookingApi.deleteBooking(bookingid);   // no token
    expect(response.status()).toBe(403);
  });

  test('wrong password gives no token @api', async ({ request }) => {
    const response = await request.post('auth', { data: { username: 'admin', password: 'wrong' } });
    const body = await response.json();

    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });

  test('get a booking that does not exist @api', async ({ bookingApi }) => {
    const response = await bookingApi.getBooking(999999999);
    expect(response.status()).toBe(404);
  });
});