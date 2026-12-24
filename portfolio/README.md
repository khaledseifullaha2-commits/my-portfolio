# Khaled Seifullaha's portfolio

Next.js, no database. The home page is one page; `/job-poster` is the poster tool.

- `data/cv.ts`: every fact on the site. The CV sheet prints these lines, and Khaled PA may only answer from them.
- `lib/agent.ts`: Khaled PA's checked answers and the job ad check. Runs in the visitor's browser, needs no key.
- `app/api/ask/route.ts`, `lib/model.ts`: optional. Free questions, follow-ups, Bangla and job ads go to an AI service. The answer is thrown away unless it cites real CV lines and adds no new numbers or names.
- `lib/ui.ts`, `app/(site)/site.css`: behaviour and look.

## Optional settings (Vercel, Environment Variables, then redeploy)

| Name | What it does |
| --- | --- |
| `GEMINI_API_KEY` | Turns on AI answers. Use a Google project with billing off, so it can never charge. Without it, the site says it doesn't know. |
| `GEMINI_ASK_MODEL` | Changes the model. Default `gemini-3.5-flash-lite`. |
| `GEMINI_PAID` | Set to `1` only if the key's project has billing on. Google allows its free service only for visitors outside the EEA, UK and Switzerland; they get the scripted answers until then. |
| `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`, `AI_NAME` | Use another service with an OpenAI-style address instead of Gemini. |

## Run it

`npm install`, then `npm run dev`. Check with `npm run lint` and `npm run build`.
