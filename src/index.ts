/**
 * fakexy-to-json
 *
 * Fetch and parse fakexy.com data to JSON.
 * Supports fake addresses, profiles, and credit cards by country.
 *
 * @packageDocumentation
 */

export { getAddress, parseAddressFromHtml } from './generators/address.js';
export { getProfile } from './generators/profile.js';
export { getCreditCard } from './generators/creditcard.js';

export {
  FakexyError,
  FakexyNetworkError,
  FakexyHttpError,
  FakexyParseError,
  FakexyValidationError,
} from './errors.js';

export {
  buildAddressUrl,
  buildProfileUrl,
  buildCreditCardUrl,
  SUPPORTED_COUNTRIES,
  SUPPORTED_CREDIT_CARD_BRANDS,
} from './url.js';

export type {
  AddressResult,
  PersonResult,
  CreditCardResult,
  AddressOptions,
  ProfileOptions,
  CreditCardOptions,
  BaseOptions,
} from './types.js';

export type { SupportedCountryCode, SupportedCreditCardBrand } from './url.js';
