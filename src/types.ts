/**
 * Base options shared by all generators.
 */
export interface BaseOptions {
  /** Custom HTTP headers (e.g. User-Agent, Cookie for Cloudflare workarounds) */
  headers?: Record<string, string>;
  /** Request timeout in milliseconds */
  timeout?: number;
}

/**
 * Options for address generator.
 */
export interface AddressOptions extends BaseOptions {
  /** Two-letter country code (e.g. 'us', 'uk', 'de') */
  countryCode?: string;
  /** State/region code for countries that support it (e.g. 'ca', 'mi' for US) */
  stateCode?: string;
}

/**
 * Options for profile/name generator.
 */
export interface ProfileOptions extends BaseOptions {
  /** Two-letter country code (e.g. 'us', 'uk') */
  countryCode?: string;
  /** State code for US (e.g. 'ca', 'mi') */
  stateCode?: string;
}

/**
 * Options for credit card generator.
 */
export interface CreditCardOptions extends BaseOptions {
  /** Card brand: 'visa', 'mastercard', etc. */
  brand?: string;
}

/**
 * Person/profile result from fakexy.com.
 */
export interface PersonResult {
  name: string;
  gender: string;
  birthday: string;
  ssn: string;
}

/**
 * Credit card result from fakexy.com.
 */
export interface CreditCardResult {
  brand: string;
  number: string;
  expire: string;
  cvv: string;
}

/**
 * Address result from fakexy.com.
 */
export interface AddressResult {
  street: string;
  city: string;
  region: string;
  zipcode: string;
  phone: string;
  country: string;
  latitude?: string;
  longitude?: string;
  person?: PersonResult;
  creditcard?: CreditCardResult;
}
