/**
 * Centralised test data — never hardcode credentials or IDs in spec files.
 * Sensitive values should come from environment variables.
 */

export const users = {
  admin: {
    email:    process.env.ADMIN_EMAIL    ?? 'admin@example.com',
    password: process.env.ADMIN_PASSWORD ?? 'Admin@123',
    role:     'admin',
  },
  standard: {
    email:    process.env.USER_EMAIL    ?? 'user@example.com',
    password: process.env.USER_PASSWORD ?? 'User@123',
    role:     'user',
  },
  invalid: {
    email:    'invalid@notareal.domain',
    password: 'wrongpassword',
  },
} as const;

export const products = {
  laptop: {
    id:       'PROD-001',
    name:     'Pro Laptop 15"',
    price:    1299.99,
    category: 'electronics',
    sku:      'LAP-PRO-15',
  },
  headphones: {
    id:       'PROD-002',
    name:     'Wireless Headphones',
    price:    299.99,
    category: 'electronics',
    sku:      'HDPH-WL-BK',
  },
} as const;

export const apiEndpoints = {
  auth: {
    login:   '/api/v1/auth/login',
    logout:  '/api/v1/auth/logout',
    refresh: '/api/v1/auth/refresh',
  },
  users: {
    list:   '/api/v1/users',
    create: '/api/v1/users',
    getById: (id: number) => `/api/v1/users/${id}`,
    update:  (id: number) => `/api/v1/users/${id}`,
    delete:  (id: number) => `/api/v1/users/${id}`,
  },
  products: {
    list:   '/api/v1/products',
    getById: (id: string) => `/api/v1/products/${id}`,
  },
} as const;

export const timeouts = {
  short:  5_000,
  medium: 15_000,
  long:   30_000,
  api:    10_000,
} as const;
