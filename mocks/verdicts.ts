import { AnalysisSession, VerdictResult } from "./types";

export const MOCK_VERDICTS: Record<string, VerdictResult> = {
  gaslighting: {
    verdict_type: "Gaslighting Pattern Detected",
    criteria_matched: 4,
    criteria_total: 5,
    confidence_band: "high",
    evidence: [
      '"I never said that, you\'re imagining things."',
      '"You\'re too sensitive about everything."',
      '"That conversation never happened."',
      '"You need help with your memory."',
    ],
    explanation:
      "The input shows a consistent pattern of denying shared reality and invalidating your memory of events. This matches recognized gaslighting behaviors where one party attempts to make the other doubt their own perceptions.",
  },
  love_bombing: {
    verdict_type: "Love Bombing Pattern Detected",
    criteria_matched: 3,
    criteria_total: 4,
    confidence_band: "medium",
    evidence: [
      "\"I've never felt this way about anyone, you're my soulmate (after 2 days).\"",
      '"We should move in together next week."',
      '"I\'m going to spend every second making you happy."',
    ],
    explanation:
      "The language indicates intense, premature commitment and excessive praise early in the relationship, which are key indicators of love bombing used to create rapid emotional dependency.",
  },
};

export const MOCK_HISTORY: AnalysisSession[] = [
  {
    id: "1",
    date: "2026-01-10T10:00:00Z",
    verdict: MOCK_VERDICTS.gaslighting,
    is_locked: false,
    input_type: "text",
  },
  {
    id: "2",
    date: "2026-01-15T14:30:00Z",
    verdict: MOCK_VERDICTS.love_bombing,
    is_locked: true,
    input_type: "screenshot",
  },
];
