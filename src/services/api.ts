const BASE_API_URL = import.meta.env.VITE_APP__API_URL ?? 'http://localhost:8000';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
};

export const api = async <ResponseData>(
  path: string,
  { body, params, headers, ...rest }: RequestOptions = {},
): Promise<ResponseData> => {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined) {
      searchParams.set(key, String(value));
    }
  }

  const query = searchParams.toString();
  const url = `${BASE_API_URL}${path}${query ? `?${query}` : ''}`;

  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...rest,
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => null);

    throw new Error(errorBody?.message ?? `Request failed with status ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as ResponseData;
  }

  return (await res.json()) as ResponseData;
};
