import * as cheerio from 'cheerio';
import { FakexyParseError } from './errors.js';

/**
 * Normalize a label to a consistent key format.
 */
function normalizeKey(label: string): string {
  return label
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[\/\-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
}

/**
 * Map common fakexy.com label variations to our canonical keys.
 */
const LABEL_MAP: Record<string, string> = {
  street: 'street',
  street_address: 'street',
  address: 'street',
  city: 'city',
  city_town: 'city',
  'city/town': 'city',
  state: 'region',
  state_province_region: 'region',
  'state/province/region': 'region',
  region: 'region',
  zip: 'zipcode',
  zip_postal_code: 'zipcode',
  'zip/postal_code': 'zipcode',
  zipcode: 'zipcode',
  postal_code: 'zipcode',
  phone: 'phone',
  phone_number: 'phone',
  country: 'country',
  latitude: 'latitude',
  longitude: 'longitude',
  full_name: 'name',
  name: 'name',
  gender: 'gender',
  birthday: 'birthday',
  birth_date: 'birthday',
  social_security_number: 'ssn',
  ssn: 'ssn',
  credit_card_brand: 'brand',
  brand: 'brand',
  credit_card_number: 'number',
  number: 'number',
  expire: 'expire',
  expiration: 'expire',
  cvv: 'cvv',
};

/**
 * Extract key-value pairs from HTML tables.
 * fakexy.com uses tables with label (th/td) and value (td) cells.
 */
export function parseTablesToObject(
  html: string,
  url?: string,
): Record<string, string> {
  const $ = cheerio.load(html);
  const result: Record<string, string> = {};

  $('table tr').each((_, row) => {
    const cells = $(row)
      .find('td, th')
      .map((__, el) => $(el).text().trim())
      .get();

    if (cells.length >= 2) {
      const label = cells[0];
      const value = cells[1];
      if (label && value) {
        const key = normalizeKey(label);
        const canonicalKey = LABEL_MAP[key] ?? key;
        result[canonicalKey] = value;
      }
    } else if (cells.length === 1) {
      // Some rows might have single cell - skip or use as key for next row
      // For now we skip
    }
  });

  if (Object.keys(result).length === 0) {
    throw new FakexyParseError(
      'Could not parse any data from the page. The site structure may have changed.',
      url,
    );
  }

  return result;
}
