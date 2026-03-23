/**
 * Base error class for all fakexy-to-json errors.
 */
export class FakexyError extends Error {
  override name = 'FakexyError';

  constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, FakexyError.prototype);
  }
}

/**
 * Thrown when a network request fails (fetch error, timeout).
 */
export class FakexyNetworkError extends FakexyError {
  override name = 'FakexyNetworkError';

  constructor(
    message: string,
    public readonly url: string,
    public readonly cause?: Error,
  ) {
    super(message);
    Object.setPrototypeOf(this, FakexyNetworkError.prototype);
  }
}

/**
 * Thrown when the server returns an error status (403, 404, 5xx).
 */
export class FakexyHttpError extends FakexyError {
  override name = 'FakexyHttpError';

  constructor(
    message: string,
    public readonly status: number,
    public readonly statusText: string,
    public readonly url: string,
  ) {
    super(message);
    Object.setPrototypeOf(this, FakexyHttpError.prototype);
  }
}

/**
 * Thrown when the HTML structure has changed and cannot be parsed.
 */
export class FakexyParseError extends FakexyError {
  override name = 'FakexyParseError';

  constructor(
    message: string,
    public readonly url?: string,
  ) {
    super(message);
    Object.setPrototypeOf(this, FakexyParseError.prototype);
  }
}

/**
 * Thrown when options are invalid (e.g. invalid countryCode, brand).
 */
export class FakexyValidationError extends FakexyError {
  override name = 'FakexyValidationError';

  constructor(
    message: string,
    public readonly field: string,
    public readonly value: unknown,
  ) {
    super(message);
    Object.setPrototypeOf(this, FakexyValidationError.prototype);
  }
}
