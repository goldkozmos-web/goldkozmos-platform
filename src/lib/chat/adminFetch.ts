import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export async function fetchAdminChat(
  input: RequestInfo | URL,
  init: RequestInit = {},
) {
  const headers = new Headers(init.headers);
  const supabase = createSupabaseBrowserClient();
  let token = "";
  try {
    const session = await supabase?.auth.getSession();
    token = session?.data.session?.access_token ?? "";
  } catch {
    // Keep cookie-based sessions working if browser storage is unavailable.
  }

  if (token) headers.set("Authorization", `Bearer ${token}`);

  const requestInit: RequestInit = {
    ...init,
    headers,
    credentials: "same-origin",
  };
  const response = await fetch(input, requestInit);

  // A stale browser token can take precedence over a valid server cookie.
  // Retry once without the bearer token so cookie-authenticated admins still
  // reach the inbox instead of falling back to the visitor chat.
  if (response.status !== 401 || !token) return response;

  const cookieHeaders = new Headers(init.headers);
  return fetch(input, {
    ...init,
    headers: cookieHeaders,
    credentials: "same-origin",
  });
}

