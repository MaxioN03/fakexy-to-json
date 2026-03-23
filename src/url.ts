const BASE_URL = 'https://www.fakexy.com/';

/**
 * Supported country codes for fakexy.com generators.
 * Based on the site's URL structure.
 */
export const SUPPORTED_COUNTRIES = [
  'ar',
  'au',
  'bd',
  'be',
  'br',
  'ca',
  'cn',
  'cz',
  'fr',
  'de',
  'gr',
  'hu',
  'in',
  'id',
  'ir',
  'it',
  'jp',
  'my',
  'mx',
  'np',
  'nl',
  'ng',
  'pe',
  'ph',
  'pl',
  'pt',
  'ro',
  'ru',
  'sa',
  'sg',
  'kr',
  'es',
  'se',
  'th',
  'tr',
  'ug',
  'ua',
  'uk',
  'us',
  'vn',
] as const;

export type SupportedCountryCode = (typeof SUPPORTED_COUNTRIES)[number];

/**
 * Supported credit card brands.
 */
export const SUPPORTED_CREDIT_CARD_BRANDS = [
  'visa',
  'mastercard',
  'amex',
  'discover',
] as const;

export type SupportedCreditCardBrand =
  (typeof SUPPORTED_CREDIT_CARD_BRANDS)[number];

/**
 * Build URL for address generator.
 */
export function buildAddressUrl(
  countryCode?: string,
  stateCode?: string,
): string {
  const code = (countryCode ?? 'us').toLowerCase();
  if (stateCode) {
    // US and UK use regional URLs: us-fake-address-generator-ca, uk-fake-address-generator-south-humberside
    return `${BASE_URL}${code}-fake-address-generator-${stateCode.toLowerCase()}`;
  }
  return `${BASE_URL}fake-address-generator-${code}`;
}

/**
 * Build URL for profile/name generator.
 */
export function buildProfileUrl(
  countryCode?: string,
  stateCode?: string,
): string {
  const code = (countryCode ?? 'us').toLowerCase();
  if (stateCode) {
    return `${BASE_URL}${code}-fake-name-generator-${stateCode.toLowerCase()}`;
  }
  return `${BASE_URL}fake-name-generator-${code}`;
}

/**
 * Build URL for credit card generator.
 */
export function buildCreditCardUrl(brand?: string): string {
  const b = (brand ?? 'visa').toLowerCase();
  return `${BASE_URL}fake-creditcard-generator-${b}`;
}
