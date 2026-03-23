import { fetchHtml } from '../fetch.js';
import { parseTablesToObject } from '../parse.js';
import { buildProfileUrl } from '../url.js';
import type { PersonResult, ProfileOptions } from '../types.js';

function mapRawToPerson(raw: Record<string, string>): PersonResult {
  return {
    name: raw.name ?? raw.full_name ?? '',
    gender: raw.gender ?? '',
    birthday: raw.birthday ?? raw.birth_date ?? '',
    ssn: raw.ssn ?? raw.social_security_number ?? '',
  };
}

/**
 * Fetches a fake person profile from fakexy.com.
 *
 * @param options - Country code and optional state (for US)
 * @returns Parsed profile with name, gender, birthday, SSN
 * @throws {FakexyNetworkError} When the request fails
 * @throws {FakexyHttpError} When the server returns an error status
 * @throws {FakexyParseError} When the page structure has changed
 */
export async function getProfile(
  options?: ProfileOptions,
): Promise<PersonResult> {
  const url = buildProfileUrl(options?.countryCode, options?.stateCode);
  const html = await fetchHtml(url, {
    headers: options?.headers,
    timeout: options?.timeout,
  });
  const raw = parseTablesToObject(html, url);
  return mapRawToPerson(raw);
}
