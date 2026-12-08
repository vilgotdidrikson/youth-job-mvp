"use client";

import type { Session, User } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase";
import { getSupabaseErrorMessage, isNetworkError, NETWORK_ERROR_MESSAGE } from "@/lib/supabase-errors";
import type { Profile, Role } from "@/lib/types";

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

// 4xx answers (account already exists, wrong password, ...) are expected user
// input errors that the form explains, and a lost connection is not a bug;
// only log real failures as errors.
function logUnexpectedAuthError(message: string, error: { status?: number }) {
  if (error.status && error.status >= 400 && error.status < 500) return;
  if (isNetworkError(error)) {
    console.warn(message, error);
    return;
  }
  console.error(message, error);
}

export async function signUp(
  email: string,
  password: string,
  role: Role,
  applicationAiConsent = false,
): Promise<{ user: User; session: Session | null }> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.signUp({
    email: normalizeEmail(email),
    password,
    options: {
      // The auth.users trigger validates this allowlisted value and creates the
      // immutable application profile in the same database transaction.
      // application_ai_consent: the optional AI choice, see lib/application-ai-choice.ts.
      data: role === "youth" && applicationAiConsent ? { role, application_ai_consent: true } : { role },
      emailRedirectTo: typeof window !== "undefined" ? `${window.location.origin}/login` : undefined,
    },
  });

  if (error) {
    logUnexpectedAuthError("Supabase sign up failed.", error);
    throw new Error(getSupabaseErrorMessage(error, error.message));
  }

  if (!data.user?.id) {
    const unexpectedError = new Error("Supabase did not return a user during sign up.");
    console.error(unexpectedError.message);
    throw unexpectedError;
  }

  return { user: data.user, session: data.session };
}

export async function signIn(email: string, password: string): Promise<Session> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalizeEmail(email),
    password,
  });

  if (error) {
    if (error.code === "email_not_confirmed") {
      const confirmationError = new Error("Bekräfta din e-postadress innan du loggar in.");
      confirmationError.name = "EmailConfirmationRequiredError";
      throw confirmationError;
    }
    logUnexpectedAuthError("Supabase sign in failed.", error);
    throw new Error(getSupabaseErrorMessage(error, error.message));
  }

  if (!data.session) {
    const unexpectedError = new Error("Supabase did not return a session during sign in.");
    console.error(unexpectedError.message);
    throw unexpectedError;
  }

  return data.session;
}

export async function resendSignupConfirmation(email: string): Promise<void> {
  const { error } = await getSupabaseClient().auth.resend({
    type: "signup",
    email: normalizeEmail(email),
    options: { emailRedirectTo: typeof window !== "undefined" ? `${window.location.origin}/login` : undefined },
  });
  // Do not reveal whether the address exists or has already been confirmed.
  if (!error || error.code === "user_not_found") return;
  throw new Error(error.code === "over_email_send_rate_limit" || error.code === "over_request_rate_limit"
    ? "För många försök. Vänta en stund och försök igen."
    : "Kunde inte begära en ny bekräftelselänk. Försök igen om en stund.");
}

export async function requestPasswordReset(email: string): Promise<void> {
  const supabase = getSupabaseClient();
  const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/reset-password` : undefined;
  const { error } = await supabase.auth.resetPasswordForEmail(normalizeEmail(email), { redirectTo });
  if (error) throw new Error(error.code === "over_email_send_rate_limit" || error.code === "over_request_rate_limit"
    ? "För många försök. Vänta en stund och begär sedan en ny länk."
    : getSupabaseErrorMessage(error, "Kunde inte skicka återställningslänken."));
}

export async function updatePassword(password: string): Promise<void> {
  if (password.length < 8) throw new Error("Lösenordet måste innehålla minst 8 tecken.");
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw new Error(error.message);
}

export async function changePassword(currentPassword: string, newPassword: string, options?: import("./account-settings").AccountChangeOptions) {
  if (newPassword.length < 8) throw new Error("Det nya lösenordet måste innehålla minst 8 tecken.");
  const { changeAccountPassword } = await import("./account-settings");
  return changeAccountPassword(currentPassword, newPassword, options);
}

export async function signOut(): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Supabase sign out failed.", error);
    throw new Error(error.message);
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const supabase = getSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    // Without a server answer the stored session may still be valid; keep it
    // so the user is not signed out by a dropped connection.
    if (isNetworkError(error) || (error.status ?? 0) >= 500) throw new Error(NETWORK_ERROR_MESSAGE);
    // Clear the caller's UI through SessionProvider. Signing out the shared
    // client here could clear a newer account after this request's auth lock
    // has been released. The SDK owns refresh-token/storage cleanup.
    return null;
  }

  return user ?? null;
}

export async function getUserProfile(userId?: string): Promise<Profile | null> {
  const targetUserId = userId ?? (await getCurrentUser())?.id;

  if (!targetUserId) {
    return null;
  }

  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("id", targetUserId)
    .maybeSingle();

  if (error) {
    if (isNetworkError(error)) throw new Error(NETWORK_ERROR_MESSAGE);
    console.error("Failed to load the current user's profile row.", error);
    throw new Error(error.message);
  }

  return data ?? null;
}
