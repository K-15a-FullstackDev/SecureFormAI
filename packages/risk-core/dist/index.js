export function evaluate(req) {
    // Day-1 stub: always REVIEW at score 55 with placeholder reason.
    return {
        verdict: "REVIEW",
        score: 55,
        reasons: ["stub: day-1 pipeline not implemented"],
        requestId: crypto.randomUUID(),
    };
}
