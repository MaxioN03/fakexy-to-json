import { fetchHtml } from '../fetch.js';
import { parseTablesToObject } from '../parse.js';
import { buildCreditCardUrl } from '../url.js';
import type { CreditCardOptions, CreditCardResult } from '../types.js';

function mapRawToCreditCard(raw: Record<string, string>): CreditCardResult {
  return {
    brand: raw.brand ?? raw.credit_card_brand ?? '',
    number: raw.number ?? raw.credit_card_number ?? '',
    expire: raw.expire ?? raw.expiration ?? '',
    cvv: raw.cvv ?? '',
  };
}

/**
 * Fetches a fake credit card from fakexy.com.
 *
 * @param options - Card brand (visa, mastercard, etc.)
 * @returns Parsed credit card with brand, number, expire, cvv
 * @throws {FakexyNetworkError} When the request fails
 * @throws {FakexyHttpError} When the server returns an error status
 * @throws {FakexyParseError} When the page structure has changed
 */
export async function getCreditCard(
  options?: CreditCardOptions,
): Promise<CreditCardResult> {
  const url = buildCreditCardUrl(options?.brand);
  const html = await fetchHtml(url, {
    headers: options?.headers,
    timeout: options?.timeout,
  });
  const raw = parseTablesToObject(html, url);
  return mapRawToCreditCard(raw);
}
