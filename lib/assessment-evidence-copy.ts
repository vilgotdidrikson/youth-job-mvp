const fieldLabels: Record<string, string> = {
  "languages.name": "Språk",
  "languages.level": "Språknivå",
  "languages.abilities": "Språkkunskaper",
  "skills.name": "Kunskap",
  "certifications.name": "Behörighet",
  "workExperience.title": "Roll",
  "workExperience.role": "Roll",
  "workExperience.employer": "Arbetsplats",
  "education.school": "Skola",
  "education.program": "Utbildning",
};

/** The matching service keeps literal evidence. Translate structured CV paths only for display. */
export function assessmentEvidenceCopy(evidence: string): string {
  return evidence.split("\n").map(line => {
    const clean = line.trim().replace(/^(?:cv_text|work_experience|employment_preferences|certificates|Uppgift från profil\/CV):\s*/i, "");
    const field = /^([a-z][\w.[\]]*\.[a-z][\w.[\]]*):\s+(.+)$/i.exec(clean);
    if (!field) return clean;
    const label = fieldLabels[field[1].replace(/\[\d+\]/g, "")];
    return label ? `${label}: ${field[2]}` : field[2];
  }).join("\n");
}
