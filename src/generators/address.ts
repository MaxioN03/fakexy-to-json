import { fetchHtml } from '../fetch.js';
import { parseTablesToObject } from '../parse.js';
import { buildAddressUrl } from '../url.js';
import type { AddressOptions, AddressResult } from '../types.js';

function mapRawToAddress(raw: Record<string, string>): AddressResult {
  const result: AddressResult = {
    street: raw.street ?? raw.address ?? '',
    city: raw.city ?? '',
    region: raw.region ?? raw.state ?? '',
    zipcode: raw.zipcode ?? raw.zip ?? raw.postal_code ?? '',
    phone: raw.phone ?? raw.phone_number ?? '',
    country: raw.country ?? '',
  };

  if (raw.latitude) result.latitude = raw.latitude;
  if (raw.longitude) result.longitude = raw.longitude;

  if (raw.name || raw.full_name) {
    result.person = {
      name: raw.name ?? raw.full_name ?? '',
      gender: raw.gender ?? '',
      birthday: raw.birthday ?? raw.birth_date ?? '',
      ssn: raw.ssn ?? raw.social_security_number ?? '',
    };
  }

  if (raw.brand || raw.number) {
    result.creditcard = {
      brand: raw.brand ?? raw.credit_card_brand ?? '',
      number: raw.number ?? raw.credit_card_number ?? '',
      expire: raw.expire ?? raw.expiration ?? '',
      cvv: raw.cvv ?? '',
    };
  }

  return result;
}

/**
 * Parses address HTML from fakexy.com into AddressResult.
 * Use when you have HTML from a fetch (e.g. from page context).
 */
export function parseAddressFromHtml(
  html: string,
  url?: string,
): AddressResult {
  const raw = parseTablesToObject(html, url);
  return mapRawToAddress(raw);
}

/**
 * Fetches a fake address from fakexy.com for the given country.
 *
 * @param options - Country code and optional state/region
 * @returns Parsed address with street, city, zip, phone, and optionally person/creditcard
 * @throws {FakexyNetworkError} When the request fails
 * @throws {FakexyHttpError} When the server returns an error status
 * @throws {FakexyParseError} When the page structure has changed
 */
export async function getAddress(
  options?: AddressOptions,
): Promise<AddressResult> {
  const url = buildAddressUrl(options?.countryCode, options?.stateCode);
  const html = await fetchHtml(url, {
    headers: options?.headers,
    timeout: options?.timeout,
  });
  return parseAddressFromHtml(html, url);
}
