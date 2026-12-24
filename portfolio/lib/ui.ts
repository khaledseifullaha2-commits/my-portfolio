/** Page behaviour. Plain DOM code: the HTML is complete without it. */
import { answer, checkFit, dontKnow, FIT, LONG, starters, type Reply } from "./agent";
import { me, type LineId } from "../data/cv";
import { hm, prayers } from "./prayer";

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text = "") => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
const waLink = (text: string) => `https://wa.me/${me.whatsapp}?text=${encodeURIComponent(text)}`;

export function mount() {
  const off = new AbortController();
  const { signal } = off;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = () => matchMedia("(min-width: 1000px)").matches;
  const $ = <T extends HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
  const $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (f: () => void, ms: number) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; };
  const smooth: ScrollBehavior = calm ? "auto" : "smooth";
  document.documentElement.classList.add("js");

  /* ── Khaled PA ── */
  const desk = $("#ask")!;
  const log = $(".log", desk)!;
  const sheet = $("#cv")!;
  const chips = $("[data-chips]", desk)!;
  const face = $(".who .face", desk)!;
  let busy = false;
  const past: { q: string; a: string }[] = [{ q: starters[0], a: answer(starters[0])!.text }];
  let marking: ReturnType<typeof setTimeout>[] = [];

  /** Mark the quoted lines, one after another, and bring the first into view. */
  const cite = (ids: LineId[], goThere = false) => {
    marking.forEach(clearTimeout);
    $$("li.on", sheet).forEach((n) => n.classList.remove("on"));
    const lines = ids.map((id) => $(`#cv-${id}`)).filter((n): n is HTMLElement => !!n);
    if (!lines.length) return;
    // Quote from the top of the page down, whatever order the answer used.
    lines.sort((a, b) => a.offsetTop - b.offsetTop);
    const inner = sheet.scrollHeight > sheet.clientHeight + 8;
    if (inner) sheet.scrollTo({ top: lines[0].offsetTop - sheet.clientHeight * 0.28, behavior: goThere ? "auto" : smooth });
    if (goThere) (inner ? sheet : lines[0]).scrollIntoView({ block: "center", behavior: smooth });
    face.classList.add("look");
    marking = lines.map((n, i) => later(() => n.classList.add("on"), calm ? 0 : 380 + i * 340));
  };

  const setChips = (list: string[]) => {
    chips.replaceChildren(...list.map((t) => { const b = el("button", "", t); b.type = "button"; b.dataset.q = t; return b; }));
  };

  const show = (box: HTMLElement, q: string, r: Reply) => {
    box.replaceChildren(el("p", "", r.text));
    if (r.fit) {
      const row = (title: string, items: { label: string; cites?: LineId[] }[], cls: string) => {
        if (!items.length) return;
        const d = el("div", `fit ${cls}`);
        d.append(el("h3", "", title));
        const ul = el("ul");
        ul.append(...items.map((t) => {
          const li = el("li");
          if (!t.cites) { li.textContent = t.label; return li; }
          const b = el("button", "", t.label);
          b.type = "button";
          b.title = "Show the line on the CV";
          b.addEventListener("click", () => cite(t.cites!, !wide()), { signal });
          li.append(b);
          return li;
        }));
        d.append(ul);
        box.append(d);
      };
      row("On the CV", r.fit.yes, "yes");
      row("Not on the CV", r.fit.no.map((label) => ({ label })), "no");
      if (r.fit.years) box.append(el("p", "", r.fit.years));
    }
    const acts = el("div", "acts");
    if (r.cites.length) {
      const b = el("button", "proof", r.cites.length === 1 ? "See the line on the CV" : `See the ${r.cites.length} lines on the CV`);
      b.type = "button";
      b.addEventListener("click", () => cite(r.cites, true), { signal });
      acts.append(b);
    }
    if (r.link) { const a = el("a", "", r.link.label); a.href = r.link.href; acts.append(a); }
    if (r.handover) {
      const a = el("a", "", "Ask Khaled on WhatsApp");
      const short = q.length > 300 ? "I checked a job ad against your CV on your site and would like to talk." : `Hi Khaled, I asked your site: "${q}"`;
      a.href = waLink(short);
      a.target = "_blank"; a.rel = "noopener";
      acts.append(a);
    }
    if (acts.childElementCount) box.append(acts);
    if (r.ai) box.append(el("small", "", "Written by AI from the marked lines. Check them before you rely on it."));
    setChips([...(r.next ?? [starters[1], starters[2]]), FIT].filter((v, i, l) => v !== q && l.indexOf(v) === i).slice(0, 4));
    cite(r.cites);
    log.scrollTo({ top: log.scrollHeight, behavior: smooth });
  };

  const ask = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    if (q === FIT) {
      const f = $<HTMLTextAreaElement>("#q2")!;
      f.placeholder = "Paste the whole job ad here";
      f.rows = 5;
      f.focus({ preventScroll: true });
      f.scrollIntoView({ block: "center", behavior: smooth });
      return;
    }
    busy = true;
    const turn = el("div", "turn");
    turn.append(el("p", "q", q.length > 220 ? `${q.slice(0, 200).trim()}… (job ad)` : q));
    const box = el("div", "a wait");
    box.append(el("span"), el("span"), el("span"));
    turn.append(box);
    log.append(turn);
    cite([]);
    face.classList.remove("look");
    if (!wide() || desk.getBoundingClientRect().top > 80) turn.scrollIntoView({ block: wide() ? "center" : "start", behavior: smooth });
    log.scrollTo({ top: log.scrollHeight, behavior: smooth });

    const smart = desk.dataset.ai === "1";
    let r = answer(q, smart);
    if (r) await new Promise((ok) => later(() => ok(0), calm ? 0 : 420));
    else if (smart) {
      // The scripted answer is the safety net whenever the AI can't be used.
      const spare = q.length > LONG ? checkFit(q) : answer(q);
      try {
        const res = await fetch("/api/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ q, past: past.slice(-3) }), signal: AbortSignal.timeout(16_000) });
        r = res.ok ? ((await res.json()).reply as Reply) : spare ?? { ...dontKnow(), text: "I can't work that one out just now. The common questions still work, and Khaled can answer this himself." };
      } catch {
        r = spare ?? { ...dontKnow(), text: "I couldn't connect to answer that. The common questions still work, and Khaled can answer this himself." };
      }
    }
    if (signal.aborted) return;
    box.classList.remove("wait");
    r ??= dontKnow();
    show(box, q, r);
    past.push({ q: q.slice(0, 300), a: r.text });
    busy = false;
  };

  $$<HTMLFormElement>("form[data-ask]").forEach((f) => {
    const field = f.elements.namedItem("q") as HTMLInputElement | HTMLTextAreaElement;
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = field.value.trim() || (field.id === "q1" ? field.placeholder : "");
      if (!v) return field.focus();
      field.value = "";
      if (field instanceof HTMLTextAreaElement) { field.rows = 1; field.style.height = ""; }
      void ask(v);
    }, { signal });
    if (field instanceof HTMLTextAreaElement) {
      field.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); f.requestSubmit(); } }, { signal });
      field.addEventListener("input", () => { field.style.height = "auto"; field.style.height = `${Math.min(field.scrollHeight + 2, 220)}px`; }, { signal });
    }
  });
  desk.addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>("[data-q]"); if (b) void ask(b.dataset.q!); }, { signal });

  /* ── Things that happen when they come into view ── */
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    if (e.target === sheet) { if (log.childElementCount === 1) cite(["role", "r1"]); }
    else e.target.classList.add("play");
  }), { threshold: 0.35 });
  $$("[data-play]").forEach((n) => seen.observe(n));
  seen.observe(sheet);

  const more = $("[data-more]")!;
  more.addEventListener("click", () => {
    const full = sheet.classList.toggle("full");
    more.setAttribute("aria-expanded", String(full));
    more.textContent = full ? "Show less" : "Show the whole CV";
    if (!full) sheet.scrollIntoView({ block: "center", behavior: smooth });
  }, { signal });

  const pill = $("[data-pill]")!;
  const near = new Set<Element>();
  const hide = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
    pill.classList.toggle("up", near.size === 0);
  });
  [$(".hero")!, desk, $("#contact")!].forEach((n) => hide.observe(n));

  /* ── Pile to shortlist: the step follows the scroll ── */
  const how = $(".how")!;
  let frame = 0;
  const step = () => {
    frame = 0;
    const b = how.getBoundingClientRect();
    if (b.bottom < 0 || b.top > innerHeight) return;
    const p = Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - innerHeight)));
    how.dataset.step = String(calm ? 3 : Math.min(3, 1 + Math.floor(p * 2.999)));
  };
  addEventListener("scroll", () => { frame ||= requestAnimationFrame(step); }, { passive: true, signal });
  step();

  /* ── Dhaka clock and prayer times ── */
  const tick = () => {
    const now = new Date(Date.now() + 6 * 36e5); // Dhaka is UTC+6 all year
    const h = now.getUTCHours() + now.getUTCMinutes() / 60;
    const list = prayers(now.getUTCFullYear(), now.getUTCMonth() + 1, now.getUTCDate());
    const clock = $("[data-clock]")!;
    clock.textContent = hm(h);
    const next = list.findIndex((p) => p.at > h);
    const [fajr, , , maghrib] = list;
    const sky = h < fajr.at || h >= list[4].at ? "night" : h < fajr.at + 1.6 ? "dawn" : h < maghrib.at - 1.2 ? "day" : "dusk";
    $("#dhaka")!.dataset.sky = sky;
    $("[data-prayers]")!.replaceChildren(...list.map((p, i) => {
      const li = el("li", i === next ? "next" : p.at <= h ? "past" : "");
      li.append(el("b", "", p.name), el("span", "", hm(p.at)));
      return li;
    }));
    const x = (t: number) => (t / 24) * 100;
    const y = (t: number) => 50 + 38 * Math.cos(((t - list[1].at) / 24) * 2 * Math.PI) * -1;
    const pts = Array.from({ length: 49 }, (_, i) => `${x(i / 2).toFixed(2)},${y(i / 2).toFixed(2)}`).join(" ");
    const horizon = y(maghrib.at).toFixed(2);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
    const shape = (tag: string, a: Record<string, string>) => { const n = document.createElementNS(ns, tag); Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v)); svg.append(n); };
    shape("line", { x1: "0", x2: "100", y1: horizon, y2: horizon, class: "horizon" });
    shape("polyline", { points: pts, class: "path" });
    const dot = (t: number, cls: string) => { const i = el("i", cls); i.style.left = `${x(t)}%`; i.style.top = `${y(t)}%`; return i; };
    $("[data-arc]")!.replaceChildren(svg, ...list.map((p) => dot(p.at, "dot")), dot(h, "sun"));
    const left = next < 0 ? null : list[next];
    $("[data-nextprayer]")!.textContent = `My day runs around five prayers. ${left ? `${left.name} is next, at ${hm(left.at)}.` : "All five are done for today."} If I'm slow to reply, it may be one of these.`;
  };
  tick();
  const beat = setInterval(tick, 20_000);

  /* ── Contact ── */
  const msg = $<HTMLTextAreaElement>("#msg")!;
  const links = () => {
    const t = msg.value.trim();
    $<HTMLAnchorElement>('[data-via="wa"]')!.href = t ? waLink(t) : `https://wa.me/${me.whatsapp}`;
    $<HTMLAnchorElement>('[data-via="mail"]')!.href = `mailto:${me.email}${t ? `?subject=${encodeURIComponent("From your site")}&body=${encodeURIComponent(t)}` : ""}`;
  };
  msg.addEventListener("input", links, { signal });
  links();
  $$("[data-copy]").forEach((b) => b.addEventListener("click", () => {
    navigator.clipboard.writeText(b.dataset.copy!).then(() => { b.textContent = "Copied"; }, () => { b.textContent = "Press and hold to copy"; });
    later(() => { b.textContent = "Copy"; }, 2200);
  }, { signal }));

  return () => { off.abort(); seen.disconnect(); hide.disconnect(); clearInterval(beat); timers.forEach(clearTimeout); cancelAnimationFrame(frame); };
}
