import Link from "next/link";
import Face from "@/components/Face";
import Mount from "@/components/Mount";
import { cv, me, principles, sheet, type LineId } from "@/data/cv";
import { hadith } from "@/data/hadith";
import { answer, FIT, starters } from "@/lib/agent";
import { model } from "@/lib/model";

const wa = `https://wa.me/${me.whatsapp}`;
const ai = model();
const first = answer(starters[0])!;

const Line = ({ id }: { id: LineId }) => (
  <li id={`cv-${id}`} data-line={id}><span className="hl">{cv[id]}</span></li>
);

export default function Home() {
  return (
    <>
      <a className="skip" href="#ask">Skip to the questions</a>
      <header className="top">
        <a className="brand" href="#top">{me.name}</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#cv">CV</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <picture>
            <source media="(max-width: 760px)" srcSet="/khaled-720.webp" />
            <img src="/khaled.webp" width={950} height={960} alt="Khaled at his desk in Dhaka, working on a laptop" fetchPriority="high" />
          </picture>
          <div className="hero-text">
            <h1>I read CVs for a&nbsp;living. <span className="hl on">This one answers back.</span></h1>
            <p>I&apos;m Khaled, a talent specialist in Dhaka. I help companies hire, and I build AI tools for the slow parts.</p>
            <form className="askbar" data-ask action="#ask">
              <label htmlFor="q1">Ask my CV a question</label>
              <div>
                <input id="q1" name="q" maxLength={4000} autoComplete="off" placeholder="How much experience does he have?" />
                <button type="submit">Ask</button>
              </div>
            </form>
          </div>
        </section>

        <section className="desk" id="ask" data-ai={ai ? "1" : "0"} aria-labelledby="ask-h">
          <div className="chat">
            <div className="who">
              <Face size={52} />
              <div>
                <h2 id="ask-h">Khaled PA</h2>
                <p>{ai ? "An AI assistant" : "An automated assistant"}, not Khaled. It answers from this CV and marks the line it used.</p>
              </div>
            </div>
            <div className="log" role="log" aria-live="polite" aria-label="Questions and answers">
              <div className="turn" data-first>
                <p className="q">{starters[0]}</p>
                <div className="a"><p>{first.text}</p></div>
              </div>
            </div>
            <div className="chips" data-chips>
              {[...starters.slice(1), FIT].map((s) => <button type="button" key={s} data-q={s}>{s}</button>)}
            </div>
            <form className="askbar" data-ask action="#ask">
              <label htmlFor="q2">Your question, or paste a job ad</label>
              <div>
                <textarea id="q2" name="q" rows={1} maxLength={4000} placeholder={ai ? "Ask in English or বাংলা" : "Does he know Excel?"} />
                <button type="submit">Ask</button>
              </div>
            </form>
            <p className="fine">
              {ai
                ? [`Free questions and job ads go to ${ai.name}.`, ai.note, "Leave out names and anything confidential."].filter(Boolean).join(" ")
                : "Answers are worked out on your device. Nothing you type is sent anywhere."}
            </p>
          </div>

          <div className="paper">
          <article className="sheet" id="cv" aria-label="CV" tabIndex={0}>
            <header>
              <h3>{me.name}</h3>
              <p>{me.role}, Dhaka, Bangladesh</p>
              <a href={me.cv}>Open the PDF</a>
            </header>
            {sheet.map((s) => (
              <section key={s.title}>
                <h4>{s.title}</h4>
                <ul>{s.ids.map((id) => <Line key={id} id={id} />)}</ul>
              </section>
            ))}
          </article>
          <button type="button" className="more" data-more aria-controls="cv" aria-expanded="false">Show the whole CV</button>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-h">
          <h2 id="work-h">Three tools I built because hiring is full of copy and paste</h2>

          <article className="poster-case" data-play>
            <div className="case-text">
              <h3>AI Job Poster Generator</h3>
              <p>Paste a job ad and get a poster ready for LinkedIn or Facebook. It works without an account, in ten layouts.</p>
              <Link className="btn" href="/job-poster" prefetch={false}>Try it with your own ad</Link>
            </div>
            <div className="morph" role="img" aria-label="A messy sample job ad turning into a clean recruitment poster">
              <p className="raw">
                Hiring!!! we r looking for <mark>HR Officer</mark> for our office. will do <mark>sourcing &amp; CV screening</mark> also <mark>arrange interviews</mark>, need to be <mark>good in Excel</mark>. bba/mba in hrm. pls apply before <mark>15 January</mark> send cv to <mark>jobs@example.com</mark> only serious candidates!!
              </p>
              <div className="poster">
                <small>We are hiring</small>
                <strong>HR Officer</strong>
                <ul><li>Sourcing and CV screening</li><li>Interview scheduling</li><li>Good working Excel</li></ul>
                <footer><span>Apply by 15 January</span><span>jobs@example.com</span></footer>
              </div>
              <small className="note">Sample ad</small>
            </div>
          </article>

          <div className="pair">
            <article data-play className="rank">
              <div className="bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
              <h3>CV to JD Matcher</h3>
              <p>Reads a job description, then scores a batch of CVs against what it asks for: core skills, experience and domain knowledge.</p>
              <a href="https://github.com/khaledseifullaha2-commits/Cv-Ranker">See the code on GitHub</a>
            </article>
            <article data-play className="flow">
              <div className="queue" aria-hidden="true"><i>Call back</i><i>Confirm interview</i><i>Send feedback</i></div>
              <h3>HR-TaskFlow</h3>
              <p>A task manager connected to Outlook that turns scattered follow-ups into one queue, with reminders so nobody is left waiting.</p>
              <span>No public demo</span>
            </article>
          </div>
        </section>

        <section className="how" aria-labelledby="how-h" data-step="0">
          <div className="how-pin">
            <div className="pile" aria-hidden="true">
              {Array.from({ length: 84 }, (_, i) => <i key={i} className={`${i % 3 ? "far" : ""} ${[16, 31, 44, 66].includes(i) ? "pick" : ""}`} />)}
            </div>
            <div>
              <h2 id="how-h">From a pile to a shortlist</h2>
              <ol>
                {principles.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}
              </ol>
            </div>
          </div>
        </section>

        <section className="dhaka" id="dhaka" aria-labelledby="dhaka-h">
          <div className="dhaka-in">
            <div>
              <h2 id="dhaka-h">It&apos;s <time data-clock>now</time> in Dhaka</h2>
              <p data-nextprayer>My day runs around five prayers. If I&apos;m slow to reply, it may be one of these.</p>
            </div>
            <div className="arc" data-arc />
            <ol className="prayers" data-prayers />
            <details>
              <summary>The hadith behind the five</summary>
              <p lang="ar" dir="rtl">{hadith.arabic}</p>
              <p>{hadith.english}</p>
              <p>{hadith.source}</p>
            </details>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <h2 id="contact-h">Tell me who you&apos;re looking for.</h2>
          <form data-message>
            <label htmlFor="msg">A role to fill, a job for me, or a site like this one</label>
            <textarea id="msg" name="msg" rows={4} placeholder="Hi Khaled, we need…" />
            <div className="send">
              <a className="btn" data-via="wa" href={wa}>Send on WhatsApp</a>
              <a className="btn ghost" data-via="mail" href={`mailto:${me.email}`}>Send by email</a>
            </div>
          </form>
          <ul className="ways">
            <li><a href={`tel:+${me.whatsapp}`}>{me.phone}</a></li>
            <li><a href={`mailto:${me.email}`}>{me.email}</a> <button type="button" data-copy={me.email}>Copy</button></li>
            <li><a href={me.linkedin}>LinkedIn</a></li>
            <li><a href={me.github}>GitHub</a></li>
            <li><a href={me.cv}>CV as PDF</a></li>
          </ul>
        </section>
      </main>

      <a className="pill" href="#ask" data-pill><Face size={28} />Ask Khaled PA</a>
      <Mount />
    </>
  );
}
