import { FakexyHttpError, FakexyNetworkError } from './errors.js';

const DEFAULT_TIMEOUT = 10000;
const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (compatible; fakexy-to-json/1.0; +https://github.com/MaxioN03/fakexy-to-json)';

export interface FetchOptions {
  headers?: Record<string, string>;
  timeout?: number;
}

/**
 * Fetch HTML from a URL with timeout and custom headers.
 * @throws {FakexyNetworkError} When fetch fails or times out
 * @throws {FakexyHttpError} When response status is not ok (4xx, 5xx)
 */
export async function fetchHtml(
  url: string,
  options: FetchOptions = {},
): Promise<string> {
  const timeout = options.timeout ?? DEFAULT_TIMEOUT;
  const headers: Record<string, string> = {
    'User-Agent': DEFAULT_USER_AGENT,
    Accept: 'text/html,application/xhtml+xml',
    ...options.headers,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      headers,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new FakexyHttpError(
        `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        response.statusText,
        url,
      );
    }

    return await response.text();
  } catch (err) {
    clearTimeout(timeoutId);

    if (err instanceof FakexyHttpError) {
      throw err;
    }

    const cause = err instanceof Error ? err : new Error(String(err));
    const message =
      cause.name === 'AbortError'
        ? `Request timed out after ${timeout}ms`
        : `Network request failed: ${cause.message}`;

    throw new FakexyNetworkError(message, url, cause);
  }
}
