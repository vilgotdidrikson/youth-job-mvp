import type { CvFormDraft } from "./account-cv-draft";

export const CV_INTERVIEW_TOPICS = {
  about: { fields: ["about"], question: "Hej! Vad vill du att en arbetsgivare ska veta om dig? Du kan börja med ett jobb, en praktik, skolan eller något du gjort på fritiden." },
  experience: { fields: ["experience"], question: "Vad har du gjort på jobb, praktik, i skolan eller på fritiden? Berätta gärna vad du gjorde själv." },
  education: { fields: ["school", "program", "graduation"], question: "Vad läser du, på vilken skola och när räknar du med att bli klar? Svara på det du vet." },
  skills: { fields: ["skills"], question: "Vilka praktiska kunskaper vill du ha med i CV:t? Det kan vara något du använt i skolan, på en praktik eller på fritiden." },
  languages: { fields: ["languages"], question: "Vilka språk kan du använda? Lägg gärna till din nivå om du vill." },
  merits: { fields: ["merits", "linkedin", "portfolio", "otherLink"], question: "Har du något intyg, en merit eller en länk du vill ha med i CV:t? Du kan hoppa över." },
} as const;

export type CvInterviewTopic = keyof typeof CV_INTERVIEW_TOPICS;
const topics = Object.keys(CV_INTERVIEW_TOPICS) as CvInterviewTopic[];
export const cvInterviewFields = Object.values(CV_INTERVIEW_TOPICS).flatMap(({ fields }) => [...fields]);
type FactField = typeof cvInterviewFields[number];
export type CvInterviewFacts = Partial<Record<FactField, string>>;
export const cvInterviewAnswerLimit = 1000;
export const cvInterviewFollowupLimit = 2;
const turnLimit = topics.length + cvInterviewFollowupLimit;

export type CvInterviewPrompt = { topic: CvInterviewTopic; question: string; followup: boolean };
type Turn = CvInterviewPrompt & { answer: string };
export type CvTextInterview = { turns: Turn[]; next: CvInterviewPrompt | null };
export type CvInterviewReply = { facts: CvInterviewFacts; next: CvInterviewPrompt | null };

export function isCvInterviewTopic(value: unknown): value is CvInterviewTopic {
  return typeof value === "string" && topics.includes(value as CvInterviewTopic);
}

export function remainingCvInterviewTopics(facts: Partial<CvFormDraft>, previous: readonly CvInterviewTopic[]) {
  return topics.filter(topic => !previous.includes(topic) && !CV_INTERVIEW_TOPICS[topic].fields.some(field => facts[field]?.trim()));
}

export function defaultCvInterviewPrompt(topic?: CvInterviewTopic): CvInterviewPrompt | null {
  return topic ? { topic, question: CV_INTERVIEW_TOPICS[topic].question, followup: false } : null;
}

function readPrompt(raw: unknown): CvInterviewPrompt | null {
  if (!raw || typeof raw !== "object") return null;
  const { topic, question, followup } = raw as Partial<CvInterviewPrompt>;
  if (!isCvInterviewTopic(topic) || typeof question !== "string" || !question.trim() || question.length > 200 || typeof followup !== "boolean") return null;
  return { topic, question, followup };
}

export function readCvTextInterview(raw: unknown): CvTextInterview | null {
  if (!raw || typeof raw !== "object") return null;
  const { turns, next } = raw as Partial<CvTextInterview>;
  if (!Array.isArray(turns) || turns.length > turnLimit) return null;
  const parsedTurns = turns.flatMap(turn => {
    const prompt = readPrompt(turn);
    return prompt && typeof turn.answer === "string" && turn.answer.length <= cvInterviewAnswerLimit ? [{ ...prompt, answer: turn.answer }] : [];
  });
  const parsedNext = readPrompt(next);
  if (parsedTurns.length !== turns.length || (next !== null && !parsedNext)) return null;
  return { turns: parsedTurns, next: parsedNext };
}

export function addCvInterviewFacts(draft: CvFormDraft, facts: CvInterviewFacts): CvFormDraft {
  const next = { ...draft };
  for (const field of cvInterviewFields) {
    const value = facts[field]?.trim();
    if (!value || draft[field].includes(value)) continue;
    // The form stores one school/program/year and one URL per link field.
    next[field] = field === "school" || field === "program" || field === "graduation" || field === "linkedin" || field === "portfolio" || field === "otherLink"
      ? value : [draft[field], value].filter(Boolean).join("\n");
  }
  if (facts.experience) next.noExperience = false;
  return next;
}

/** Carry only source phrases that can be checked against this turn's redacted answer. */
export function verifiedCvInterviewFacts(raw: unknown, answer: string): CvInterviewFacts {
  if (!Array.isArray(raw)) return {};
  const facts: CvInterviewFacts = {};
  const negatedOrUncertain = /\b(?:inte|aldrig|ingen|inget|inga|kanske)\b/iu;
  const dependent = /\b(?:inte|aldrig|ingen|inget|inga|kanske|planerar)\b/iu;
  const clauses = answer.split(/[\n.!?]+\s*/u);
  for (const item of raw.slice(0, cvInterviewFields.length)) {
    if (!item || typeof item !== "object" || typeof item.field !== "string" || typeof item.quote !== "string") continue;
    const field = item.field as FactField;
    const quote = item.quote.trim();
    if (!cvInterviewFields.includes(field) || ["linkedin", "portfolio", "otherLink"].includes(field) || quote.length < 2 || !answer.includes(quote) || /\[(?:kontakt|identitets)uppgift borttagen\]/iu.test(quote)) continue;
    // A planned graduation year is an explicit form field. Keep it when the
    // user says they plan to graduate, but never when they negate the year.
    const qualification = field === "graduation" ? negatedOrUncertain : dependent;
    if (!qualification.test(quote) && clauses.some(clause => clause.includes(quote) && qualification.test(clause))) continue;
    if (field === "graduation" && !/^20\d{2}$/u.test(quote)) continue;
    if (!facts[field]?.includes(quote)) facts[field] = [facts[field], quote].filter(Boolean).join("\n");
  }
  return facts;
}

export function nextCvInterviewPrompt(
  topic: CvInterviewTopic, remaining: CvInterviewTopic[], allowFollowup: boolean,
  facts: CvInterviewFacts, suggestedTopic: unknown, suggestedQuestion: unknown,
): CvInterviewPrompt | null {
  const fallback = remainingCvInterviewTopics(facts, topics.filter(item => !remaining.includes(item)))[0];
  const followup = allowFollowup && suggestedTopic === topic;
  const nextTopic = followup ? topic : fallback;
  if (!nextTopic) return null;
  if (nextTopic === suggestedTopic && typeof suggestedQuestion === "string") {
    const question = suggestedQuestion.trim();
    if (/^[^\n<>?]{10,199}\?$/u.test(question)) return { topic: nextTopic, question, followup };
  }
  return defaultCvInterviewPrompt(fallback);
}
