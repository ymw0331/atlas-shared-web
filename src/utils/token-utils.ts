// Get expiration timestamp from JWT token
export function getTokenExpiration(token: string): number | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return payload.exp ? payload.exp * 1000 : null; // Convert to ms
  } catch {
    return null;
  }
}

// Check if token expires within given minutes
export function tokenExpiresWithin(token: string, minutes: number): boolean {
  const exp = getTokenExpiration(token);
  if (!exp) return false;
  const threshold = Date.now() + minutes * 60 * 1000;
  return exp <= threshold;
}
