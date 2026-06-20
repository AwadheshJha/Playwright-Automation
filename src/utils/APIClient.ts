import { APIRequestContext, APIResponse } from '@playwright/test';

export interface RequestOptions {
  headers?: Record<string, string>;
  params?:  Record<string, string | number>;
  timeout?: number;
}

/**
 * APIClient — thin wrapper around Playwright's APIRequestContext
 * Centralises auth headers, base-URL resolution, and response logging.
 */
export class APIClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
    private token?: string
  ) {}

  private get authHeaders(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  setToken(token: string): void {
    this.token = token;
  }

  private buildUrl(endpoint: string): string {
    return endpoint.startsWith('http') ? endpoint : `${this.baseUrl}${endpoint}`;
  }

  async get<T>(endpoint: string, options: RequestOptions = {}): Promise<{ response: APIResponse; body: T }> {
    const response = await this.request.get(this.buildUrl(endpoint), {
      headers: { ...this.authHeaders, ...options.headers },
      params:  options.params,
      timeout: options.timeout,
    });
    const body = await response.json() as T;
    return { response, body };
  }

  async post<T>(endpoint: string, data: unknown, options: RequestOptions = {}): Promise<{ response: APIResponse; body: T }> {
    const response = await this.request.post(this.buildUrl(endpoint), {
      data,
      headers: { ...this.authHeaders, ...options.headers },
      timeout: options.timeout,
    });
    const body = await response.json() as T;
    return { response, body };
  }

  async put<T>(endpoint: string, data: unknown, options: RequestOptions = {}): Promise<{ response: APIResponse; body: T }> {
    const response = await this.request.put(this.buildUrl(endpoint), {
      data,
      headers: { ...this.authHeaders, ...options.headers },
      timeout: options.timeout,
    });
    const body = await response.json() as T;
    return { response, body };
  }

  async patch<T>(endpoint: string, data: unknown, options: RequestOptions = {}): Promise<{ response: APIResponse; body: T }> {
    const response = await this.request.patch(this.buildUrl(endpoint), {
      data,
      headers: { ...this.authHeaders, ...options.headers },
      timeout: options.timeout,
    });
    const body = await response.json() as T;
    return { response, body };
  }

  async delete<T>(endpoint: string, options: RequestOptions = {}): Promise<{ response: APIResponse; body: T }> {
    const response = await this.request.delete(this.buildUrl(endpoint), {
      headers: { ...this.authHeaders, ...options.headers },
      timeout: options.timeout,
    });
    const body = response.status() !== 204 ? (await response.json() as T) : ({} as T);
    return { response, body };
  }
}
