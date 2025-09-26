import { useMemo, useState } from "react";

const API = import.meta.env.VITE_API_URL as string;

export default function App() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [out, setOut] = useState<any>(null);
  const startedAtMs = useMemo(() => Date.now(), []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const submittedAtMs = Date.now();
    const payload = { email, message, honeypot: "" };
    const meta = {
      userAgent: navigator.userAgent,
      timezoneOffset: new Date().getTimezoneOffset(),
      startedAtMs,
      submittedAtMs,
    };

    const res = await fetch(`${API}/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formId: "contact", payload, meta }),
    });
    const data = await res.json();
    setOut(data);
  }

  return (
    <div
      style={{
        maxWidth: 680,
        margin: "40px auto",
        fontFamily: "ui-sans-serif, system-ui",
      }}
    >
      <h1>SecureFormAI - Demo</h1>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <label>
          Email
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: 8 }}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Message
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ width: "100%", padding: 8, height: 120 }}
            placeholder="Write something…"
          />
        </label>

        <input name="company" style={{ display: "none" }} readOnly value="" />
        <button type="submit" style={{ padding: "10px 16px" }}>
          Submit
        </button>
      </form>

      {out && (
        <pre
          style={{
            background: "#111",
            color: "#0f0",
            padding: 12,
            marginTop: 20,
            overflowX: "auto",
          }}
        >
          {JSON.stringify(out, null, 2)}
        </pre>
      )}
    </div>
  );
}
