"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from "adhan";
import Reveal from "./Reveal";

/* ─── Constants ──────────────────────────────────────────────────────── */

const DHAKA_TZ = "Asia/Dhaka";
const DHAKA_COORDS = new Coordinates(23.8103, 90.4125); // Dhaka, Bangladesh
const DAY_MS = 24 * 60 * 60 * 1000;

const PRAYERS = [
  { key: "fajr", name: "Fajr", arabic: "الفجر", hint: "Dawn" },
  { key: "dhuhr", name: "Dhuhr", arabic: "الظهر", hint: "Midday" },
  { key: "asr", name: "Asr", arabic: "العصر", hint: "Afternoon" },
  { key: "maghrib", name: "Maghrib", arabic: "المغرب", hint: "Sunset" },
  { key: "isha", name: "Isha", arabic: "العشاء", hint: "Night" },
] as const;

type PrayerKey = (typeof PRAYERS)[number]["key"];

type TimedPrayer = {
  key: PrayerKey;
  name: string;
  arabic: string;
  hint: string;
  at: Date;
  time: string;
};

type DaySchedule = {
  today: TimedPrayer[];
  tomorrowFajr: TimedPrayer;
  yesterdayIsha: TimedPrayer;
  gregorian: string;
  hijri: string;
};

/* ─── Formatters (all pinned to Asia/Dhaka) ──────────────────────────── */

const timeFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: DHAKA_TZ,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});
const clockFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: DHAKA_TZ,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});
const gregFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: DHAKA_TZ,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const hijriFmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
  timeZone: DHAKA_TZ,
  day: "numeric",
  month: "long",
  year: "numeric",
});
const ymdFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: DHAKA_TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/* ─── Prayer-time maths (runs entirely in the browser — no API) ──────── */

function dhakaYmd(date: Date) {
  const parts = ymdFmt.formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { year: get("year"), month: get("month"), day: get("day") };
}

/**
 * Bangladesh follows the University of Islamic Sciences, Karachi convention
 * (Fajr 18°, Isha 18°) with Hanafi Asr — the calculation used across Dhaka.
 * adhan reads the calendar date from the Date's local components, so we hand
 * it a local-noon anchor carrying the Dhaka calendar date; the returned Dates
 * are correct UTC instants regardless of the visitor's own timezone.
 */
function prayerTimesFor(year: number, month: number, day: number) {
  const anchor = new Date(year, month - 1, day, 12, 0, 0);
  const params = CalculationMethod.Karachi();
  params.madhab = Madhab.Hanafi;
  return new PrayerTimes(DHAKA_COORDS, anchor, params);
}

const toTimed = (meta: (typeof PRAYERS)[number], at: Date): TimedPrayer => ({
  key: meta.key,
  name: meta.name,
  arabic: meta.arabic,
  hint: meta.hint,
  at,
  time: timeFmt.format(at),
});

function buildSchedule(now: Date): DaySchedule {
  const todayYmd = dhakaYmd(now);
  const tomorrowYmd = dhakaYmd(new Date(now.getTime() + DAY_MS));
  const yesterdayYmd = dhakaYmd(new Date(now.getTime() - DAY_MS));

  const todayPT = prayerTimesFor(todayYmd.year, todayYmd.month, todayYmd.day);
  const tomorrowPT = prayerTimesFor(tomorrowYmd.year, tomorrowYmd.month, tomorrowYmd.day);
  const yesterdayPT = prayerTimesFor(yesterdayYmd.year, yesterdayYmd.month, yesterdayYmd.day);

  const today = PRAYERS.map((meta) => toTimed(meta, todayPT[meta.key]));

  const hp = hijriFmt.formatToParts(now);
  const h = (type: string) => hp.find((p) => p.type === type)?.value ?? "";

  return {
    today,
    tomorrowFajr: toTimed(PRAYERS[0], tomorrowPT.fajr),
    yesterdayIsha: toTimed(PRAYERS[4], yesterdayPT.isha),
    gregorian: gregFmt.format(now),
    hijri: `${h("day")} ${h("month")} ${h("year")}`,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/* ─── Component ──────────────────────────────────────────────────────── */

export default function PrayerClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", tick);
    };
  }, []);

  /* Derived values — recomputed each tick; the schedule rolls over at Dhaka midnight */
  const schedule = now ? buildSchedule(now) : null;
  const timeline: TimedPrayer[] = schedule
    ? [schedule.yesterdayIsha, ...schedule.today, schedule.tomorrowFajr]
    : [];

  const nowMs = now ? now.getTime() : 0;

  let next: TimedPrayer | null = null;
  let prev: TimedPrayer | null = null;
  if (now) {
    next = timeline.find((p) => p.at.getTime() > nowMs) ?? null;
    for (let i = timeline.length - 1; i >= 0; i--) {
      if (timeline[i].at.getTime() <= nowMs) {
        prev = timeline[i];
        break;
      }
    }
  }

  const remainingMs = next && now ? Math.max(0, next.at.getTime() - nowMs) : 0;
  const totalSec = Math.floor(remainingMs / 1000);
  const countdown = `${pad(Math.floor(totalSec / 3600))}:${pad(Math.floor((totalSec % 3600) / 60))}:${pad(totalSec % 60)}`;

  const progress =
    next && prev && now
      ? Math.min(
          100,
          Math.max(0, ((nowMs - prev.at.getTime()) / (next.at.getTime() - prev.at.getTime())) * 100)
        )
      : 0;

  /* Live Dhaka wall clock */
  const clockParts = now ? clockFmt.formatToParts(now) : [];
  const cp = (type: string) => clockParts.find((p) => p.type === type)?.value ?? "";
  const clockHm = now ? `${cp("hour")}:${cp("minute")}` : "--:--";
  const clockSec = now ? cp("second") : "--";
  const clockMer = now ? cp("dayPeriod") : "";

  return (
    <section className="section prayer-section" id="prayer" aria-labelledby="prayer-title">
      <div className="dot-grid" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="editorial-head">
          <div>
            <Reveal>
              <p className="live-head">
                <span className="live-dot prayer-live-dot" aria-hidden="true" />
                Dhaka · Prayer Times · Live
              </p>
            </Reveal>
            <h2 className="section-title mt-5" id="prayer-title">
              Five prayers, <span className="serif-accent">on time</span> in Dhaka
            </h2>
            <p className="section-subtitle mt-4">
              The five daily prayers for Dhaka, Bangladesh — calculated for every date of the
              year and kept in sync around the clock, wherever you are reading from.
            </p>
          </div>
          <p className="editorial-meta">
            <span className="editorial-meta-num">05</span>
            <span className="editorial-meta-line" aria-hidden="true" />
            Asia/Dhaka · UTC+06:00
          </p>
        </div>

        <div className="prayer-grid mt-12">
          {/* ── Live clock + next prayer ── */}
          <Reveal>
            <article className="prayer-clock-card corner-frame">
              <div className="prayer-clock-top">
                <span className="prayer-place">
                  <span className="prayer-place-pin" aria-hidden="true">
                    ◈
                  </span>
                  Dhaka, Bangladesh
                </span>
                <span className="prayer-tz">UTC+06:00</span>
              </div>

              <p className="prayer-clock-time" aria-live="off">
                <span className="prayer-clock-hm">{clockHm}</span>
                <span className="prayer-clock-sec">:{clockSec}</span>
                <span className="prayer-clock-mer">{clockMer}</span>
              </p>

              <div className="prayer-dates">
                <span>{schedule ? schedule.gregorian : "—"}</span>
                <span className="prayer-date-sep" aria-hidden="true">
                  ·
                </span>
                <span lang="en" dir="ltr">
                  {schedule ? schedule.hijri : "—"}
                </span>
              </div>

              <div className="prayer-next">
                <div className="prayer-next-head">
                  <span className="prayer-next-label">Next prayer</span>
                  <span className="prayer-next-name">
                    {next ? next.name : "—"}
                    {next ? <em className="prayer-next-at">at {next.time}</em> : null}
                  </span>
                </div>
                <div className="prayer-next-count" aria-label="Time remaining until the next prayer">
                  <span className="prayer-next-in">in</span>
                  <span className="prayer-next-digits">{countdown}</span>
                </div>
                <div
                  className="prayer-progress"
                  role="progressbar"
                  aria-label={next ? `Time elapsed toward ${next.name}` : "Time toward next prayer"}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                >
                  <span
                    className="prayer-progress-fill"
                    style={{ "--progress": `${progress.toFixed(2)}%` } as CSSProperties}
                  />
                </div>
                <p className="prayer-next-foot">
                  {prev && next ? (
                    <>
                      Since {prev.name} · {prev.time}
                    </>
                  ) : (
                    "Calculating today’s schedule…"
                  )}
                </p>
              </div>
            </article>
          </Reveal>

          {/* ── The five prayers ── */}
          <Reveal delay={90}>
            <ol className="prayer-list" aria-label="Today's five prayer times in Dhaka">
              {PRAYERS.map((meta, i) => {
                const row = schedule?.today[i];
                const isNext = Boolean(row && next && row.at.getTime() === next.at.getTime());
                const isPassed = Boolean(row && now && row.at.getTime() <= nowMs && !isNext);
                const isCurrent = Boolean(
                  row && prev && row.at.getTime() === prev.at.getTime() && !isNext
                );
                return (
                  <li
                    key={meta.key}
                    className={`prayer-row${isNext ? " is-next" : ""}${isPassed ? " is-past" : ""}${
                      isCurrent ? " is-current" : ""
                    }`}
                  >
                    <span className="prayer-row-num" aria-hidden="true">
                      {pad(i + 1)}
                    </span>
                    <span className="prayer-row-id">
                      <span className="prayer-row-name">
                        {meta.name}
                        <em className="prayer-row-arabic" lang="ar" dir="rtl">
                          {meta.arabic}
                        </em>
                      </span>
                      <span className="prayer-row-hint">{meta.hint}</span>
                    </span>
                    <span className="prayer-row-end">
                      <span className="prayer-row-time">{row ? row.time : "—"}</span>
                      <span
                        className={`prayer-row-badge${isNext ? " is-next" : isCurrent ? " is-current" : ""}`}
                      >
                        {isNext ? "Next" : isCurrent ? "Now" : "\u00a0"}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>

        {/* ── Hadith ── */}
        <Reveal delay={120}>
          <figure className="hadith-card corner-frame mt-8">
            <div className="hadith-head">
              <span className="hadith-label">
                <span aria-hidden="true">✦</span> Hadith on the five prayers
              </span>
              <span className="hadith-grade">Sahih · Muttafaq ʿalayh</span>
            </div>

            <blockquote className="hadith-body">
              <p className="hadith-arabic" lang="ar" dir="rtl">
                أَرَأَيْتُمْ لَوْ أَنَّ نَهَرًا بِبَابِ أَحَدِكُمْ، يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ
                خَمْسًا، مَا تَقُولُ ذَلِكَ يُبْقِي مِنْ دَرَنِهِ؟ قَالُوا: لَا يُبْقِي مِنْ
                دَرَنِهِ شَيْئًا. قَالَ: «فَذَلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ
                بِهَا الْخَطَايَا».
              </p>
              <p className="hadith-translation">
                Narrated Abu Hurairah (may Allah be pleased with him): I heard the Messenger of
                Allah (ﷺ) saying, “If there was a river at the door of anyone of you and he took a
                bath in it five times a day, would you notice any dirt on him?” They said, “Not a
                trace of dirt would be left.” The Prophet (ﷺ) added, “That is the example of the
                five prayers with which Allah blots out (annuls) evil deeds.”
              </p>
            </blockquote>

            <figcaption className="hadith-source">
              <span>Sahih al-Bukhari 528</span>
              <span className="hadith-dot" aria-hidden="true">
                ·
              </span>
              <span>Book 9, Hadith 7 — Times of the Prayers</span>
              <span className="hadith-dot" aria-hidden="true">
                ·
              </span>
              <span>also Sahih Muslim 667</span>
            </figcaption>
          </figure>
        </Reveal>

        <p className="prayer-footnote">
          Karachi calculation (Fajr 18° · Isha 18°) · Hanafi Asr · 23.81°N, 90.41°E — computed
          on-device for every day of the year, with no external requests.
        </p>
      </div>
    </section>
  );
}
