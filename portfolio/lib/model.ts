/**
 * The AI service behind Khaled PA. Server only.
 *
 * Default: Google Gemini, with GEMINI_API_KEY.
 * To switch, set AI_BASE_URL, AI_API_KEY and AI_MODEL for any service with an
 * OpenAI-style /chat/completions address (Groq, OpenRouter and others), and
 * AI_NAME for the name visitors see. No code changes.
 */
export type Turn = { role: "user" | "assistant"; text: string };
type Model = { name: string; note: string; regional: boolean; run: (system: string, turns: Turn[], schema: object) => Promise<unknown> };

async function post(url: string, headers: Record<string, string>, body: unknown) {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(12_000) });
  if (!res.ok) throw new Error(`AI answered ${res.status}`);
  return res.json();
}

export function model(): Model | null {
  const env = process.env;
  if (env.AI_BASE_URL && env.AI_API_KEY && env.AI_MODEL) {
    return {
      name: env.AI_NAME ?? "an outside AI service",
      note: "",
      regional: false,
      run: async (system, turns, schema) => {
        const data = await post(`${env.AI_BASE_URL!.replace(/\/$/, "")}/chat/completions`, { authorization: `Bearer ${env.AI_API_KEY}` }, {
          model: env.AI_MODEL, temperature: 0.1, max_tokens: 1200, response_format: { type: "json_object" },
          messages: [{ role: "system", content: `${system}\n\nReply with one JSON object that fits this schema:\n${JSON.stringify(schema)}` }, ...turns.map((t) => ({ role: t.role, content: t.text }))],
        });
        return JSON.parse(data?.choices?.[0]?.message?.content ?? "");
      },
    };
  }
  const key = env.GEMINI_API_KEY ?? env.GOOGLE_API_KEY;
  if (!key) return null;
  return {
    name: "Google's Gemini",
    note: "Google may use them to improve its products, and people there may read them.",
    // Google's terms allow only its paid service for visitors in the EEA, UK and Switzerland.
    regional: env.GEMINI_PAID !== "1",
    run: async (system, turns, schema) => {
      const id = env.GEMINI_ASK_MODEL ?? "gemini-3.5-flash-lite";
      const data = await post(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(id)}:generateContent`, { "x-goog-api-key": key }, {
        systemInstruction: { parts: [{ text: system }] },
        contents: turns.map((t) => ({ role: t.role === "user" ? "user" : "model", parts: [{ text: t.text }] })),
        generationConfig: { temperature: 0.1, maxOutputTokens: 1600, responseMimeType: "application/json", responseJsonSchema: schema },
      });
      return JSON.parse(data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "");
    },
  };
}

const paidOnly = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE CH GB".split(" "));
export const allowedHere = (m: { regional: boolean }, req: Request) => !m.regional || !paidOnly.has(req.headers.get("x-vercel-ip-country") ?? "");
