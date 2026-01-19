export interface VerdictResult {
  verdict_type: string;
  criteria_matched: number;
  criteria_total: number;
  confidence_band: "low" | "medium" | "high";
  evidence: string[];
  explanation: string;
}

export interface AnalysisSession {
  id: string;
  date: string;
  verdict: VerdictResult;
  is_locked: boolean;
  input_type: "text" | "screenshot";
}
