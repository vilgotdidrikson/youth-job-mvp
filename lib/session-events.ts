import type { AuthChangeEvent, User } from "@supabase/supabase-js";

/** A token rotation or a tab-resume SIGNED_IN emits a fresh User object for the
 * same account; keep the previous reference so page effects that depend on
 * `user` don't re-run and clobber in-progress form state. */
export function sessionUserForEvent(previous: User | null, incoming: User | null, event?: AuthChangeEvent): User | null {
  if ((event === "TOKEN_REFRESHED" || event === "SIGNED_IN") && previous && incoming?.id === previous.id) return previous;
  return incoming;
}
