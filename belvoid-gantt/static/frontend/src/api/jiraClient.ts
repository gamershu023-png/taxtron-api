// Every Jira call goes through here: @forge/bridge requestJira, as the signed-in user.
import { requestJira } from '@forge/bridge';

export class JiraError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** Jira's per-field messages, by field id. */
    readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = 'JiraError';
  }
}

const MAX_RETRIES = 3;
export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Seconds from Retry-After, or exponential backoff when Jira does not say. */
function retryDelay(response: Response, attempt: number): number {
  const seconds = Number(response.headers.get('retry-after'));
  return seconds > 0 ? Math.min(seconds, 60) * 1000 : 1000 * 2 ** attempt;
}

/** Sends one request, waiting and retrying when Jira answers 429. Returns null for an empty answer. */
export async function jira<T>(method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, body?: unknown): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    const response = await requestJira(path, {
      method,
      headers: { Accept: 'application/json', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    if (response.status === 429 && attempt < MAX_RETRIES) {
      await sleep(retryDelay(response, attempt));
      continue;
    }
    const text = await response.text();
    if (response.ok) return (text === '' ? null : JSON.parse(text)) as T;
    throw toError(response.status, text);
  }
}

function toError(status: number, text: string): JiraError {
  let messages: string[] = [];
  let fields: Record<string, string> = {};
  try {
    const body = JSON.parse(text) as { errorMessages?: string[]; errors?: Record<string, string>; message?: string };
    messages = body.errorMessages ?? (body.message ? [body.message] : []);
    fields = body.errors ?? {};
  } catch {
    // Not JSON: the status has to do.
  }
  return new JiraError(status, [...messages, ...Object.values(fields)].join(' ') || `Jira answered with status ${status}`, fields);
}

export function query(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value !== undefined) search.set(key, String(value));
  return search.size > 0 ? `?${search}` : '';
}
