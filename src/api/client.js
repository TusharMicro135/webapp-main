export const PLACEHOLDER_API_BASE_URL = 'https://placeholder.invalid';

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${PLACEHOLDER_API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error('Placeholder API request failed; no production service is configured.');
  }

  return response.json();
}
