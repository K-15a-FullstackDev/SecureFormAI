import express from "express";
import cors from "cors";
import { z } from "zod";
import { evaluate } from "@secureformai/risk-core";
import { ValidateRequest } from "@secureformai/shared-types";

const app = express();

const PORT = Number(process.env.PORT || 4000);
const WEB_ORIGIN = process.env.WEB_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: WEB_ORIGIN, credentials: false }));
app.use(express.json({ limit: "200kb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "secureformai-api", ts: Date.now() });
});

const ValidateSchema = z.object({
  formId: z.string().min(1),
  payload: z.record(z.any()),
  meta: z
    .object({
      userAgent: z.string().optional(),
      timezoneOffset: z.number().optional(),
      startedAtMs: z.number().optional(),
      submittedAtMs: z.number().optional(),
    })
    .optional(),
});

app.post("/validate", (req, res) => {
  const parsed = ValidateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: "invalid_request", details: parsed.error.flatten() });
  }
  const dto = parsed.data as ValidateRequest;
  const result = evaluate(dto);
  res.json(result);
});

app.listen(PORT, () => {
  console.log(
    `[api] listening on http://localhost:${PORT} (origin ${WEB_ORIGIN})`
  );
});
