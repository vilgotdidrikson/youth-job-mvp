import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire, Module } from "node:module";
import path from "node:path";
import ts from "typescript";

const require = createRequire(import.meta.url);
const original = Module._load;
Module._extensions[".ts"] = (module, filename) => module._compile(ts.transpileModule(readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText, filename);

const calls = [];
let denied = false;
let upstream;
Module._load = function (name, parent, ...args) {
  if (name === "openai") return class {
    responses = { create: async (request, options) => {
      calls.push({ request, options });
      if (upstream instanceof Error) throw upstream;
      return { status: "completed", output_text: JSON.stringify(upstream) };
    } };
  };
  if (name === "@/lib/api-auth") return { requireApiUser: async (_request, endpoint, roles) => {
    assert.equal(endpoint, "cv-interview");
    assert.deepEqual(roles, ["youth"]);
    return denied ? { response: Response.json({}, { status: 403 }) } : { user: { email: "qa@example.invalid" } };
  } };
  if (name === "@/lib/server-failures") return { reportServerFailure: event => assert.equal(event, "cv_interview_failed") };
  if (name.startsWith("@/")) return original.call(this, path.resolve(name.slice(2)), parent, ...args);
  return original.call(this, name, parent, ...args);
};
process.env.OPENAI_API_KEY = "local-test-fixture";
const { POST } = require("../app/api/youth/cv/interview/route.ts");
const { addCvInterviewFacts, defaultCvInterviewPrompt, readCvTextInterview, remainingCvInterviewTopics, verifiedCvInterviewFacts } = require("../lib/cv-text-interview.ts");
const send = overrides => POST(new Request("http://localhost/api/youth/cv/interview", {
  method: "POST",
  body: JSON.stringify({ topic: "about", question: "Vad vill du berätta?", remaining: ["experience", "education", "skills", "languages", "merits"], followup: true, ...overrides }),
}));

try {
  upstream = {
    facts: [{ field: "experience", quote: "Jag tog emot kunder på caféet" }, { field: "skills", quote: "Jag skötte kassan" }, { field: "languages", quote: "Svenska och engelska" }, { field: "merits", quote: "Baristacertifikat" }],
    next_topic: "education",
    question: "Du berättade om jobbet på caféet. Vad studerar du just nu?",
  };
  const first = await send({ answer: "Jag tog emot kunder på caféet. Jag skötte kassan. Svenska och engelska. Jag har en diagnos. E-post: qa@example.invalid" });
  assert.equal(first.status, 200);
  const gathered = await first.json();
  assert.deepEqual(gathered.facts, { experience: "Jag tog emot kunder på caféet", skills: "Jag skötte kassan", languages: "Svenska och engelska" });
  assert.deepEqual(gathered.next, { topic: "education", question: upstream.question, followup: false });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].request.store, false);
  assert.doesNotMatch(calls[0].request.input, /diagnos|qa@example\.invalid/);

  upstream = { facts: [{ field: "languages", quote: "engelska flytande" }], next_topic: "merits", question: "Har du något intyg som du vill ha med?" };
  const shared = await send({ topic: "languages", remaining: ["merits"], answer: "Jag pratar svenska och engelska flytande" });
  assert.equal((await shared.json()).facts.languages, "Jag pratar svenska och engelska flytande", "Chat retains the whole shared-level phrase when the model extracts only the last language");

  upstream = { facts: [{ field: "school", quote: "Östra Reals Gymnasium" }], next_topic: "merits", question: "Har du något intyg som du vill ha med?" };
  const school = await send({ topic: "education", answer: "Östra Reals Gymnasium", remaining: ["merits"] });
  assert.equal((await school.json()).facts.school, "Östra Reals Gymnasium");

  upstream = { facts: [], next_topic: "experience", question: "Vad gjorde du på ett vanligt pass på caféet?" };
  const clarifying = { topic: "experience", remaining: ["skills", "languages"], answer: "Jobbade på café." };
  assert.equal((await (await send(clarifying)).json()).next.followup, true);
  assert.deepEqual((await (await send({ ...clarifying, followup: false })).json()).next, defaultCvInterviewPrompt("skills"));
  const count = calls.length;
  assert.equal((await (await send({ ...clarifying, answer: "Nej" })).json()).next.topic, "skills");
  assert.equal(calls.length, count, "Declining a question does not call the model");
  assert.deepEqual(verifiedCvInterviewFacts([{ field: "skills", quote: "hantera kassa" }], "Jag kan inte hantera kassa."), {});
  assert.deepEqual(verifiedCvInterviewFacts([{ field: "graduation", quote: "2027" }], "Jag planerar att ta examen 2027."), { graduation: "2027" });
  assert.deepEqual(verifiedCvInterviewFacts([{ field: "graduation", quote: "2027" }], "Jag tar inte examen 2027."), {});

  upstream = { facts: [], next_topic: "experience", question: "Vad är din bostadsadress?" };
  assert.deepEqual((await (await send(clarifying)).json()).next, defaultCvInterviewPrompt("skills"));
  assert.equal((await send({ answer: "x".repeat(1001) })).status, 400);
  denied = true;
  const beforeDenied = calls.length;
  assert.equal((await send(clarifying)).status, 403);
  assert.equal(calls.length, beforeDenied);
  denied = false;
  upstream = new Error("private upstream error");
  assert.doesNotMatch(await (await send(clarifying)).text(), /private upstream error/);

  const draft = { about: "", school: "", program: "", graduation: "", experience: "", noExperience: true, skills: "", languages: "", merits: "", linkedin: "", portfolio: "", otherLink: "" };
  const merged = addCvInterviewFacts(draft, gathered.facts);
  assert.equal(merged.noExperience, false);
  assert.deepEqual(remainingCvInterviewTopics(merged, ["about"]), ["education", "merits"]);
  assert.deepEqual(readCvTextInterview({ turns: [], next: gathered.next }), { turns: [], next: gathered.next });
  assert.equal(readCvTextInterview({ turns: [null], next: gathered.next }), null);
  console.log("PASS adaptive CV route: source-backed facts from one request, multiple topics, bounded follow-up, private details, explicit skip, access and provider failure. Provider and auth mocked.");
} finally {
  Module._load = original;
}
