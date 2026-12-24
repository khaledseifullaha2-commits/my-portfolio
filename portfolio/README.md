# Khaled Seifullaha's portfolio

Next.js, no database. The home page is one page; `/job-poster` is the poster tool.

- `data/cv.ts`: every fact on the site. The CV sheet prints these lines, and Khaled PA may only answer from them.
- `lib/agent.ts`: Khaled PA's checked answers and the job ad check. Runs in the visitor's browser, needs no key.
- `app/api/ask/route.ts`: optional. For questions the checked answers don't cover, it asks Google's Gemini, then throws the answer away unless it cites real CV lines and uses only their numbers.
- `lib/ui.ts`, `app/(site)/site.css`: behaviour and look.

## Optional settings (Vercel, Environment Variables, then redeploy)

| Name | What it does |
| --- | --- |
| `GEMINI_API_KEY` | Turns on AI answers. Use a Google project with billing off, so it can never charge. Without it, the site says it doesn't know. |
| `GEMINI_ASK_MODEL` | Changes the model. Default `gemini-3.5-flash-lite`. |

## Run it

`npm install`, then `npm run dev`. Check with `npm run lint` and `npm run build`.
