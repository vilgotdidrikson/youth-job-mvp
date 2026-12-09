import { renderStructuredCv, type StructuredCvData } from "./structured-cv";

export type CvCreationMethod = "manual" | "ai";
/** Older drafts never opt somebody into an AI call. */
export function cvCreationMethod(value: unknown): CvCreationMethod {
  return value === "ai" ? "ai" : "manual";
}

export function isFreeTextCv(text: string | null | undefined, cv: StructuredCvData | null | undefined): boolean {
  return Boolean(cv?.textBasis && cv.textBasis === text && !renderStructuredCv(cv));
}
