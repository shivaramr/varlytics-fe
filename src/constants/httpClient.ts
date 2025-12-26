// const BASE_URL = 'http://127.0.0.1:8000/api';
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Placeholder for token retrieval (you can replace this with actual logic)
function getAuthToken(): string | null {
  // e.g., return localStorage.getItem('authToken');
  return null;
}

export interface RequestOptions<T = unknown> {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: HeadersInit;
  body?: T;
  // Add more options if needed, like queryParams, signal, etc.
}

async function httpClient<TResponse = unknown, TRequest = unknown>(
  endpoint: string,
  options: RequestOptions<TRequest> = {}
): Promise<TResponse> {
  const {
    method = 'GET',
    headers = {},
    body,
  } = options;

  const token = getAuthToken();

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
    ...(body && { body: JSON.stringify(body) }),
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Request failed with status ${response.status}`);
    }

    return await response.json() as TResponse;
  } catch (error) {
    console.error('HTTP Client Error:', error);
    throw error;
  }
}

export default httpClient;
