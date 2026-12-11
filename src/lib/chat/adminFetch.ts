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

  return fetch(input, {
    ...init,
    headers,
    credentials: "same-origin",
  });
}
