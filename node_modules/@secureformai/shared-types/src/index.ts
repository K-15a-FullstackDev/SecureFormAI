export type Verdict = "ACCEPT" | "REVIEW" | "REJECT";

export interface ValidateRequest {
  formId: string;
  payload: Record<string, unknown>;
  meta?: {
    userAgent?: string;
    timezoneOffset?: number; // minutes
    startedAtMs?: number; // client render timestamp
    submittedAtMs?: number; // client submit timestamp
  };
}

export interface ValidateResponse {
  verdict: Verdict;
  score: number; // 0..100
  reasons: string[];
  requestId: string;
}
