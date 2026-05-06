const PEARL_ID_REGEX = /^GDP\d{3}$/i;
const PEARL_ID_MATCHER = /GDP\d{3}/i;

export function normalizePearlId(input: string): string | null {
  const normalized = input.trim().toUpperCase();
  return PEARL_ID_REGEX.test(normalized) ? normalized : null;
}

export function extractPearlIdFromScan(input: string): string | null {
  const directMatch = normalizePearlId(input);
  if (directMatch) {
    return directMatch;
  }

  try {
    const parsedUrl = new URL(input);
    const urlMatch = parsedUrl.pathname.match(PEARL_ID_MATCHER)?.[0]
      ?? parsedUrl.search.match(PEARL_ID_MATCHER)?.[0]
      ?? parsedUrl.hash.match(PEARL_ID_MATCHER)?.[0];

    return urlMatch ? normalizePearlId(urlMatch) : null;
  } catch {
    const fallbackMatch = input.match(PEARL_ID_MATCHER)?.[0];
    return fallbackMatch ? normalizePearlId(fallbackMatch) : null;
  }
}

export { PEARL_ID_REGEX };