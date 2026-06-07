
import { emitUnauthorized } from "./auth-events";

export interface FetchOptions extends RequestInit {
  accessToken?: string | null;
}

export async function fetchWithAuth(
  url: string,
  options: FetchOptions = {}
): Promise<Response> {
  const { accessToken, headers, ...restOptions } = options;

  const token = accessToken ?? sessionStorage.getItem("access_token");

  const authHeaders: HeadersInit = {
    ...headers,
  };

  if (token) {
    (authHeaders as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...restOptions,
    headers: authHeaders,
  });

  if (response.status === 401) {
    emitUnauthorized();
  }

  return response;
}

export function getWithAuth(url: string, options: FetchOptions = {}): Promise<Response> {
  return fetchWithAuth(url, { ...options, method: "GET" });
}

export function postWithAuth(url: string, body: unknown, options: FetchOptions = {}): Promise<Response> {
  return fetchWithAuth(url, {
    ...options,
    method: "POST",
    headers: { "Content-Type": "application/json", ...options.headers },
    body: JSON.stringify(body),
  });
}

export function putWithAuth(url: string, body: unknown, options: FetchOptions = {}): Promise<Response> {
  return fetchWithAuth(url, {
    ...options,
    method: "PUT",
    headers: { "Content-Type": "application/json", ...options.headers },
    body: JSON.stringify(body),
  });
}

export function deleteWithAuth(url: string, options: FetchOptions = {}): Promise<Response> {
  return fetchWithAuth(url, { ...options, method: "DELETE" });
}
