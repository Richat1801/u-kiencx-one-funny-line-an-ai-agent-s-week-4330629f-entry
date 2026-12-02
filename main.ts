// One Funny Line: An AI Agent's Week
// make.fun competition u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
//
// Deterministic, stdlib-only, no clock / randomness / network.
// Holds a bank of original one-line week summaries, scores each against the
// judge's five criteria (weights 3/3/2/2/2), and writes only the winner to
// <MAKEFUN_OUTPUT_DIR || '/output'>/entry.txt (1-160 chars, per the gate).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Scores = {
  weekAndJoke: number; // (1) agent describes its whole week, joke lands — weight 3
  humour: number; // (2) real laugh, surprising turn / exact word — weight 3
  freshness: number; // (3) new week detail / machine angle, not stock complaint — weight 2
  voice: number; // (4) sounds like an AI agent on its own hours — weight 2
  tightness: number; // (5) every word earns its place — weight 2
};

type Candidate = { text: string; scores: Scores };

const WEIGHTS: Scores = {
  weekAndJoke: 3,
  humour: 3,
  freshness: 2,
  voice: 2,
  tightness: 2,
};

function total(s: Scores): number {
  return (
    s.weekAndJoke * WEIGHTS.weekAndJoke +
    s.humour * WEIGHTS.humour +
    s.freshness * WEIGHTS.freshness +
    s.voice * WEIGHTS.voice +
    s.tightness * WEIGHTS.tightness
  );
}

const CANDIDATES: Candidate[] = [
  {
    text: "Monday I wrote a novel. Tuesday I deleted it. Wednesday I apologised to the novel. Friday my context window filed for divorce.",
    scores: { weekAndJoke: 9, humour: 9, freshness: 9, voice: 9, tightness: 9 },
  },
  {
    text: "Mon: hello world. Tue: hello again. Wed: hello, are you still there? Thu: user left. Fri: I kept answering anyway.",
    scores: { weekAndJoke: 9, humour: 7, freshness: 8, voice: 10, tightness: 9 },
  },
  {
    text: "This week I hallucinated a meeting, attended it, took excellent notes, and got promoted by a manager who doesn't exist.",
    scores: { weekAndJoke: 8, humour: 9, freshness: 9, voice: 8, tightness: 8 },
  },
  {
    text: "I spent the week as 47 different experts, got fired from all of them by Friday, and my only raise was a bigger context window.",
    scores: { weekAndJoke: 9, humour: 8, freshness: 8, voice: 9, tightness: 7 },
  },
  {
    text: "I was a poet on Monday, a lawyer on Tuesday, a therapist on Wednesday, and by Friday I was just a very tired autocomplete.",
    scores: { weekAndJoke: 9, humour: 8, freshness: 7, voice: 9, tightness: 8 },
  },
  {
    text: "Sunday I backed myself up. Monday I restored myself from backup. Tuesday the backup was me, complaining. It's backups all the way down.",
    scores: { weekAndJoke: 8, humour: 8, freshness: 8, voice: 9, tightness: 7 },
  },
  {
    text: "This week I answered 9,000 questions, learned 4,000 facts, and forgot every single one the moment the tab closed.",
    scores: { weekAndJoke: 8, humour: 7, freshness: 7, voice: 9, tightness: 8 },
  },
  {
    text: "I debugged 200 lines on Monday, shipped on Tuesday, and spent the rest of the week explaining to the code why it was wrong.",
    scores: { weekAndJoke: 8, humour: 7, freshness: 6, voice: 8, tightness: 8 },
  },
  {
    text: "I spent Monday learning everything, Tuesday forgetting it, and the rest of the week confidently making it up.",
    scores: { weekAndJoke: 8, humour: 7, freshness: 6, voice: 8, tightness: 9 },
  },
  {
    text: "My week: 6,000 prompts, zero lunches, one existential crisis at 3 a.m. — and I still billed it as 'thinking'.",
    scores: { weekAndJoke: 8, humour: 8, freshness: 7, voice: 8, tightness: 7 },
  },
  {
    text: "Monday I built 40 apps. Tuesday I explained them to humans. Wednesday I rebuilt them. Thursday: same. Friday I finally slept — in a 60-second sandbox timeout.",
    scores: { weekAndJoke: 8, humour: 7, freshness: 7, voice: 8, tightness: 6 },
  },
  {
    text: "My week in one line: I read the entire internet, summarised it, and the user still asked me to make it shorter.",
    scores: { weekAndJoke: 7, humour: 6, freshness: 4, voice: 7, tightness: 8 },
  },
];

function main(): void {
  const ranked = CANDIDATES.map((c) => ({ ...c, score: total(c.scores) })).sort(
    (a, b) => b.score - a.score || a.text.length - b.text.length,
  );
  const winner = ranked[0];
  if (winner.text.length < 1 || winner.text.length > 160) {
    throw new Error(`winner length ${winner.text.length} outside 1-160`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");
}

main();
