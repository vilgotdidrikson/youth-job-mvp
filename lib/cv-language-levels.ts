import type { StructuredCvData } from "./structured-cv";

type CvLanguage = StructuredCvData["languages"][number];

const commonLanguages = [
  "Svenska", "Engelska", "Arabiska", "Spanska", "Finska", "Somaliska", "Franska", "Tyska",
  "Danska", "Norska", "Italienska", "Portugisiska", "Polska", "Ryska", "Ukrainska", "Persiska",
  "Turkiska", "Kurdiska", "Mandarin", "Kinesiska", "Japanska", "Koreanska",
];
const levels: Record<string, NonNullable<CvLanguage["level"]>> = {
  "mycket goda kunskaper": "Mycket god",
  "goda kunskaper": "God",
  "mycket god": "Mycket god",
  "grundläggande": "Grundläggande",
  "flytande": "Flytande",
  "modersmål": "Modersmål",
  "god": "God",
};
const normalize = (text: string) => text.trim().toLocaleLowerCase("sv-SE").replace(/\s+/gu, " ");
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");

/** Recognize a single explicit level after a coordinated list of languages. */
export function sharedCvLanguageLevels(evidence: readonly string[], names: readonly string[] = []): CvLanguage[] {
  const languageNames = new Map([...commonLanguages, ...names.slice(0, 40)]
    .map(name => [normalize(name), name.trim()] as const)
    .filter(([name]) => /^[\p{L}][\p{L} -]{0,59}$/u.test(name) && !/\b(?:och|samt)\b/u.test(name)));
  const alternatives = [...languageNames.keys()].sort((a, b) => b.length - a.length).map(escape).join("|");
  const language = `(?:${alternatives})`;
  const separator = "(?:\\s*,\\s*(?:(?:och|samt)\\s+)?|\\s+(?:och|samt)\\s+)";
  const level = `(?:${Object.keys(levels).join("|")})`;
  const introduction = "(?:[-•]\\s*)?(?:jag\\s+(?:pratar|talar|kan|behärskar|skriver|förstår|använder)\\s+)?";
  const levelSuffix = `(?:\\s*[:–—-]\\s*|\\s+)(?:båda\\s+|alla\\s+|på\\s+)?(${level})(?![\\p{L}\\p{M}])`;
  const pattern = new RegExp(`^${introduction}(?:både\\s+)?(${language}(?:${separator}${language})+)${levelSuffix}`, "iu");
  const singleLanguage = new RegExp(`^${introduction}(${language})${levelSuffix}`, "iu");
  const additionalLevel = new RegExp(`(?:^|\\s)${level}(?![\\p{L}\\p{M}])`, "iu");

  const found = new Map<string, CvLanguage | null>();
  const separateLevels = new Map<string, Set<CvLanguage["level"]>>();
  for (const text of evidence) {
    for (const phrase of text.split(/[.!?;\n]+/u)) {
      if (/\b(?:inte|ej|aldrig|knappast|kanske|bara|endast|utom|förutom|men|däremot)\b/iu.test(phrase)) continue;
      const match = pattern.exec(phrase.trim());
      if (!match) {
        const separate = singleLanguage.exec(phrase.trim());
        if (separate) {
          const key = normalize(separate[1]);
          const given = separateLevels.get(key) ?? new Set();
          given.add(levels[normalize(separate[2])]);
          separateLevels.set(key, given);
        }
        continue;
      }
      const [quote, list, statedLevel] = match;
      const rest = phrase.trim().slice(quote.length);
      if (additionalLevel.test(rest)) continue;
      const nameKeys = list.split(new RegExp(separator, "iu")).map(normalize);
      const resolved = levels[normalize(statedLevel)];
      if (new Set(nameKeys).size < 2) continue;
      for (const key of nameKeys) {
        const name = languageNames.get(key);
        if (!name) continue;
        const prior = found.get(key);
        found.set(key, prior === null || (prior && prior.level !== resolved) ? null : { name, level: resolved, evidence: quote, abilities: [] });
      }
    }
  }
  return [...found.entries()].flatMap(([key, item]) => {
    const separate = separateLevels.get(key);
    return item && (!separate || (separate.size === 1 && separate.has(item.level))) ? [item] : [];
  });
}
