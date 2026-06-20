import { test, expect } from '@playwright/test';
import { APIClient }     from '@utils/APIClient';
import { apiEndpoints }  from '@data/testData';

/**
 * API Tests — Users endpoint
 * Uses reqres.in as a public demo API for CI runs.
 * Replace BASE_URL in your .env files to point at your real service.
 */
test.describe('API — Users', () => {
  let client: APIClient;

  test.beforeEach(async ({ request }) => {
    client = new APIClient(request, process.env.API_BASE_URL ?? 'https://reqres.in');
  });

  test('@smoke GET /api/users returns 200 with valid schema', async () => {
    const { response, body } = await client.get<{
      page:         number;
      per_page:     number;
      total:        number;
      total_pages:  number;
      data:         Array<{ id: number; email: string; first_name: string; last_name: string }>;
    }>('/api/users?page=1');

    expect(response.status()).toBe(200);
    expect(body.data).toBeDefined();
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    // Schema assertions
    const user = body.data[0];
    expect(typeof user.id).toBe('number');
    expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(typeof user.first_name).toBe('string');
  });

  test('@regression GET /api/users/:id returns correct user', async () => {
    const userId = 2;
    const { response, body } = await client.get<{ data: { id: number; email: string } }>(
      `/api/users/${userId}`
    );

    expect(response.status()).toBe(200);
    expect(body.data.id).toBe(userId);
  });

  test('@regression GET /api/users/:id with invalid id returns 404', async () => {
    const { response } = await client.get('/api/users/9999');
    expect(response.status()).toBe(404);
  });

  test('@regression POST /api/users creates user and returns 201', async () => {
    const payload = { name: 'Awadhesh Jha', job: 'Senior QA Engineer' };

    const { response, body } = await client.post<{
      id:        string;
      name:      string;
      job:       string;
      createdAt: string;
    }>('/api/users', payload);

    expect(response.status()).toBe(201);
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body.id).toBeDefined();
    expect(new Date(body.createdAt).getTime()).not.toBeNaN();
  });

  test('@regression PUT /api/users/:id updates user and returns 200', async () => {
    const payload = { name: 'Updated Name', job: 'Lead SDET' };
    const { response, body } = await client.put<{ name: string; job: string; updatedAt: string }>(
      '/api/users/2',
      payload
    );

    expect(response.status()).toBe(200);
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body.updatedAt).toBeDefined();
  });

  test('@regression DELETE /api/users/:id returns 204', async () => {
    const { response } = await client.delete('/api/users/2');
    expect(response.status()).toBe(204);
  });

  test('@regression response time is within SLA', async () => {
    const start = Date.now();
    const { response } = await client.get('/api/users?page=1');
    const duration = Date.now() - start;

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(2000); // 2s SLA
  });

  test('@regression POST /api/login returns auth token', async () => {
    const { response, body } = await client.post<{ token: string }>('/api/login', {
      email:    'eve.holt@reqres.in',
      password: 'cityslicka',
    });

    expect(response.status()).toBe(200);
    expect(body.token).toBeDefined();
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('@regression POST /api/login missing password returns 400', async () => {
    const { response, body } = await client.post<{ error: string }>('/api/login', {
      email: 'eve.holt@reqres.in',
    });

    expect(response.status()).toBe(400);
    expect(body.error).toMatch(/missing password/i);
  });
});
