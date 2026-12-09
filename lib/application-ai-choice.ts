import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * The job seeker's account-level choice whether their applications may be AI-assessed (L15, decision 2026-11-22).
 * Stored in the auth user's metadata, like the indicator preferences, so no schema change is needed.
 * Each application still records its own consent when it is sent; this choice only fills it in.
 */
export const APPLICATION_AI_CHOICE_KEY = "application_ai_consent";

export function readApplicationAiChoice(metadata: unknown): boolean {
  return typeof metadata === "object" && metadata !== null && (metadata as Record<string, unknown>)[APPLICATION_AI_CHOICE_KEY] === true;
}

export async function saveApplicationAiChoice(client: SupabaseClient, value: boolean): Promise<boolean> {
  const { data, error } = await client.auth.updateUser({ data: { [APPLICATION_AI_CHOICE_KEY]: value } });
  if (error || !data.user) throw new Error("AI-valet kunde inte sparas. Försök igen.");
  const saved = readApplicationAiChoice(data.user.user_metadata);
  if (saved !== value) throw new Error("AI-valet kunde inte bekräftas. Ladda om sidan och kontrollera valet.");
  return saved;
}
