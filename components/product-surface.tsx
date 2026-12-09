"use client";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/hooks/use-session";
import { getSupabaseClient } from "@/lib/supabase";
import { PageLoading } from "@/components/page-loading";

function RegistrationGate({ children, destination }: { children: ReactNode; destination: string }) {
  const router = useRouter();
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getSupabaseClient().rpc("get_my_registration_step").abortSignal(controller.signal).then(({ data, error }) => {
      if (controller.signal.aborted) return;
      if (error || !data) setState("error");
      else if (data === "complete") setState("ready");
      else router.replace(destination);
    }, () => { if (!controller.signal.aborted) setState("error"); });
    return () => controller.abort();
  }, [attempt, destination, router]);

  if (state === "ready") return children;
  if (state === "error") return <main className="mobile-shell">
    <p role="alert">Registreringsstatus kunde inte hämtas.</p>
    <button className="secondary-btn" onClick={() => { setState("loading"); setAttempt(current => current + 1); }}>Försök igen</button>
  </main>;
  return <PageLoading label="Hämtar kontouppgifter…" />;
}

export function ProductSurface({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { user, profile } = useSession();
  const page = path.split("/")[1] || "home";
  const marketing = ["home", "pricing", "features", "privacy", "velaris-preview"].includes(page);
  const companyWorkspace = page === "company" && path !== "/company/onboarding";
  const youthWorkspace = ["swipe", "applications", "jobb"].includes(page);
  const registration = profile?.role === "company" && companyWorkspace ? "/company/onboarding"
    : profile?.role === "youth" && youthWorkspace ? "/youth/onboarding" : null;

  return <div className={marketing ? undefined : "mnw-product"} data-page={page} data-onboarding={path.includes("onboarding") || path.includes("get-started") ? "true" : undefined}>
    {user && registration ? <RegistrationGate key={user.id} destination={registration}>{children}</RegistrationGate> : children}
  </div>;
}
