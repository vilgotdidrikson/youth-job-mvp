const storedAnswerPrefix = /^Sparad egen uppgift från tidigare komplettering:\s*/i;
const knownQualifications = {
  driving: /^(?:(?:krav på|har|giltigt) )?(?:b[- ]körkort|körkort (?:klass |behörighet )?b)$/,
  forklift: /^(?:(?:krav på|har|giltigt) )?truckkort$/,
} as const;

export function knownQualificationKey(label: string): string | null {
  const text = label.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("sv-SE");
  return Object.entries(knownQualifications).find(([, expression]) => expression.test(text))?.[0] ?? null;
}

export function isDrivingLicenceBCriterion(label: string) {
  return knownQualificationKey(label) === "driving";
}

export function isStartDateCriterion(label: string) {
  return /(?:\bbörja\b|\bstartdatum\b|\bstartdag\b|\btillträde\b|\bomgående\b|\bomedelbart\b)/i.test(label)
    && !/(?:helg|kväll|arbetstid|tider|skift)/i.test(label);
}

export function applicationStartDateEvidence(source: string) {
  const dates = [...source.matchAll(/^Kan börja arbeta: (\d{4}-\d{2}-\d{2})$/gm)];
  return new Set(dates.map(match => match[1])).size === 1 ? dates[0] : null;
}

/** Conservative checks for explicit certificate and availability statements. */
export function fixedCriterionEvidence(label: string, source: string, today = new Date().toISOString().slice(0,10)): { status: "fulfilled" | "unfulfilled" | "unknown"; evidence: string } | null {
  const normalized = label.trim().toLowerCase();
  // A supplied earliest start date is evidence, even when it misses the deadline.
  // A relative start preference has no invented grace period. A future date needs employer review.
  if (isStartDateCriterion(normalized)) {
    const start = applicationStartDateEvidence(source);
    if (!start) return {status:"unknown",evidence:""};
    const [evidence, date] = start;
    const explicit=/\b(\d{4}-\d{2}-\d{2})\b/.exec(normalized)?.[1];
    const immediate=/(?:omgående|omedelbart|snarast|direkt)/i.test(normalized);
    if (immediate && !explicit && date > today) return {status:"unknown",evidence};
    const deadline=explicit ?? (immediate ? today : null);
    if (!deadline) return {status:"unknown",evidence};
    return {status:date <= deadline ? "fulfilled":"unfulfilled",evidence};
  }
  const language = /^(?:(kan|behärskar|goda kunskaper i|flytande) )?(svenska|engelska|spanska|franska|tyska|arabiska|polska|italienska|finska|danska|norska|persiska|turkiska|ukrainska|ryska|kinesiska|teckenspråk)(?: (flytande))?$/.exec(normalized);
  if (language) {
    const [, requirement, name, suffix] = language;
    const minimum = requirement === "flytande" || suffix ? "fluent" : requirement === "goda kunskaper i" ? "good" : "listed";
    const lines = source.split(/\n|[.!?](?:\s|$)/).map(line => line.trim());
    const structured = new RegExp(`^Språk: ${name}(?:, självuppgiven nivå (.+))?$`, "i");
    const cvName = new RegExp(`^languages\\[(\\d+)\\]\\.name: ${name}$`, "i");
    const statement = new RegExp(`^(?:jag )?(?:kan|talar|pratar|behärskar) (inte )?${name}(?: (flytande))?$`, "i");
    const languageMatches = lines.flatMap(line => {
      const field = structured.exec(line);
      const cv = cvName.exec(line);
      const explicit = statement.exec(line.replace(/^(?:(?:cv_text|Ansökningssvar|Kompletteringssvar|Uppgift från profil\/CV):\s*)+/i, ""));
      if (!field && !cv && !explicit) return [];
      const cvLevel = cv && lines.find(value => value.startsWith(`languages[${cv[1]}].level: `))?.split(": ")[1];
      const level = (field?.[1] || cvLevel || explicit?.[2] || "").toLocaleLowerCase("sv-SE");
      const fluent = ["flytande", "modersmål"].includes(level);
      const good = fluent || ["god", "mycket god"].includes(level);
      const status = explicit?.[1] ? "unfulfilled" : minimum === "listed" || (minimum === "fluent" ? fluent : good)
        ? "fulfilled" : ["grundläggande", "god", "mycket god"].includes(level) ? "unfulfilled" : "unknown";
      // CV level and name use adjacent structured rows. Quote both when a level matters.
      const levelLine = cvLevel && `languages[${cv![1]}].level: ${cvLevel}`;
      const evidence = minimum !== "listed" && levelLine ? `${line}\n${levelLine}` : line;
      return [{ status, evidence }] as const;
    });
    const decided = languageMatches.filter(item => item.status !== "unknown" && source.includes(item.evidence));
    if (new Set(decided.map(item => item.status)).size > 1) return { status: "unknown", evidence: "" };
    return decided[0] ?? (languageMatches.length ? { status: "unknown", evidence: "" } : null);
  }
  const licence = knownQualificationKey(normalized);
  const schedule = /^(?:(?:(?:kan |måste kunna )?(?:arbeta|jobba) (?:på )?)?(helger|kvällar)|(?:arbete|jobb) på (helger|kvällar))$/.exec(normalized);
  const scheduleTime = schedule?.[1] ?? schedule?.[2];
  if (!licence && !scheduleTime) return null;
  const sentences = source.split(/\n|[.!?](?:\s|$)/).map((item) => item.trim());
  const matches: { status: "fulfilled" | "unfulfilled"; evidence: string }[] = [];
  for (const sentence of sentences) {
    // Only reuse saved answers for durable qualifications here. Old availability
    // from another job must not stand in for the current application's schedule.
    const qualification = licence ? sentence.replace(storedAnswerPrefix, "") : sentence;
    // Conditional wishes/plans cannot establish a qualification or availability.
    if (/\b(om|kanske|vill|planerar|tidigare|utgånget)\b/i.test(qualification)) continue;
    const text = qualification.replace(/^(?:(?:cv_text|Ansökningssvar|Kompletteringssvar|Uppgift från profil\/CV|Egna uppgifter om arbetstider):\s*)+/i, "").trim();
    if (licence) {
      const explicit = /^(?:jag )?(har|saknar) (inte |inget )?(?:ett )?(.+)$/i.exec(text);
      const certificate = /^(?:certificates|Självuppgiven behörighet):\s*(.+)$/i.exec(text);
      const subject = explicit?.[3] ?? certificate?.[1];
      if (subject && (knownQualificationKey(subject) === licence ||
          (licence === "forklift" && /^truckkort [a-d][1-9][0-9]*$/i.test(subject)))) {
        matches.push({ status: explicit?.[1].toLowerCase() === "saknar" || explicit?.[2] ? "unfulfilled" : "fulfilled", evidence: sentence });
      }
    } else if (scheduleTime) {
      const expression = new RegExp(`^(?:jag )?kan (inte )?(?:arbeta|jobba) (?:på )?${scheduleTime}$`, "i");
      const match = expression.exec(text);
      if (match) matches.push({ status: match[1] ? "unfulfilled" : "fulfilled", evidence: sentence });
      else if (scheduleTime === "helger" && /^Tillgängliga veckodagar: (?:[^,]+, )*(?:Lördag|Söndag)(?:, |$)/i.test(text)) {
        matches.push({ status: "fulfilled", evidence: sentence });
      }
    }
  }
  // Conflicting CV/supplement statements require human review.
  if (!matches.length || new Set(matches.map((item) => item.status)).size > 1) return { status: "unknown", evidence: "" };
  return matches[0];
}
