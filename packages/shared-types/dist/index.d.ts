export type Verdict = "ACCEPT" | "REVIEW" | "REJECT";
export interface ValidateRequest {
    formId: string;
    payload: Record<string, unknown>;
    meta?: {
        userAgent?: string;
        timezoneOffset?: number;
        startedAtMs?: number;
        submittedAtMs?: number;
    };
}
export interface ValidateResponse {
    verdict: Verdict;
    score: number;
    reasons: string[];
    requestId: string;
}
