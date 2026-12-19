import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Hello, Peek } from "./Chibi";
import type { CaseStudy, CheckId } from "./data";
import {
  agentTests,
  caseStudies,
  education,
  experience,
  experienceIntro,
  freelance,
  notebooks,
  profile,
  routes,
  skills,
  summaryCheck,
} from "./data";

// Turns "[wrong|some text]" into a highlight for that check.
function Highlighted({ text, active }: { text: string; active: CheckId }) {
  return text.split(/(\[[a-z]+\|[^\]]+\])/g).map((part, index) => {
    const match = part.match(/^\[([a-z]+)\|([^\]]+)\]$/);
    if (!match) return part;
    return (
      <mark key={index} data-check={match[1]} data-active={match[1] === active}>
        {match[2]}
      </mark>
    );
  });
}

function SummaryCheck() {
  const [active, setActive] = useState<CheckId>("wrong");
  const current = summaryCheck.checks.find((check) => check.id === active)!;

  return (
    <figure className="visual check" aria-labelledby="check-title">
      <h4 id="check-title">{summaryCheck.title}</h4>
      <p>{summaryCheck.intro}</p>

      <div className="check-options" role="group" aria-label="Choose a check">
        {summaryCheck.checks.map((check) => (
          <button
            key={check.id}
            type="button"
            data-check={check.id}
            aria-pressed={check.id === active}
            onClick={() => setActive(check.id)}
          >
            {check.label}
          </button>
        ))}
      </div>
      <p className="check-note" aria-live="polite">
        {current.note}
      </p>

      <div className="check-body">
        <div className="check-chat">
          <h5>Original chat</h5>
          <dl>
            {summaryCheck.transcript.map((line) => (
              <div key={line.text}>
                <dt>{line.who}</dt>
                <dd>
                  <Highlighted text={line.text} active={active} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="check-summary">
          <h5>AI summary</h5>
          <p className="summary-text">
            <Highlighted text={summaryCheck.summary} active={active} />
          </p>
        </div>
      </div>
      <figcaption className="caption">{summaryCheck.caption}</figcaption>
    </figure>
  );
}

function RoutePanel({ title, after }: { title: string; after: boolean }) {
  return (
    <div className="route-panel">
      <h4>{title}</h4>
      <ul>
        {routes.queues.map((queue, index) => {
          const covered = after || queue.before;
          return (
            <li key={queue.name} data-covered={covered} style={{ "--step": index + (after ? 4 : 0) } as CSSProperties}>
              <span className="route-queue">{queue.name}</span>
              <span className="route-line" aria-hidden="true" />
              <span className="route-stop">{covered ? "Assistant" : "Skipped"}</span>
              <span className="route-line" aria-hidden="true" />
              <span className="route-end">Live agent</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Visual({ kind }: { kind: CaseStudy["visual"] }) {
  if (kind === "check") return <SummaryCheck />;
  if (kind === "routes") {
    return (
      <figure className="visual routes">
        <div className="route-panels">
          <RoutePanel title="Before" after={false} />
          <RoutePanel title="After" after />
        </div>
        <figcaption className="caption">{routes.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="visual tests-panel">
      <table className="tests">
        <thead>
          <tr>
            <th scope="col">Someone asks</th>
            <th scope="col">The agent should</th>
          </tr>
        </thead>
        <tbody>
          {agentTests.rows.map((row) => (
            <tr key={row.request}>
              <td className="quote">“{row.request}”</td>
              <td>{row.expected}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="caption">{agentTests.caption}</figcaption>
    </figure>
  );
}

// The site's signature: a line chart whose line becomes a ribbon and ties itself into a bow.
const chartPoints = [
  [150, 276],
  [300, 304],
  [470, 216],
  [620, 254],
  [775, 178],
  [915, 244],
];

function Loop() {
  return (
    <>
      <path className="ribbon-front" d="M0 0C34-74 148-136 206-100C250-70 228 22 170 40C108 58 42 32 0 0Z" />
      <path className="ribbon-back" d="M30-8C74-58 142-96 180-78C206-62 192 2 154 16C112 30 66 14 30-8Z" />
    </>
  );
}

function RibbonChart() {
  const line = chartPoints.map((point) => point.join(" ")).join("L");
  return (
    <div className="ribbon" aria-hidden="true">
      <svg viewBox="0 0 1440 360">
        <path className="ribbon-grid" d="M0 70H1440M0 150H1440M0 230H1440M0 310H1440" />
        <path className="ribbon-line" pathLength="1" d={`M-20 326L${line}C985 284 1080 232 1144 140`} />
        {chartPoints.map(([x, y], index) => (
          <circle key={x} cx={x} cy={y} r="11" style={{ animationDelay: `${0.25 + index * 0.16}s` }} />
        ))}
        <g transform="translate(1150 128)">
          <g className="ribbon-bow">
            <path className="ribbon-front" d="M-8 8C22 76 34 136 82 214L104 184L138 188C102 132 78 70 24 4Z" />
            <g transform="rotate(6)">
              <Loop />
            </g>
            <g transform="scale(-1 1) rotate(2)">
              <Loop />
            </g>
            <rect className="ribbon-knot" x="-25" y="-30" width="50" height="60" rx="17" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Job({ job }: { job: (typeof experience)[number] }) {
  return (
    <li className="job">
      <h3>{job.company}</h3>
      <p className="job-role">{job.role}</p>
      <p className="job-period">{job.period}</p>
      <ul className="points">
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  );
}

// A link to another website. It opens in a new tab, so the portfolio stays open.
function OutsideLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <svg className="outside-icon" viewBox="0 0 12 12" aria-hidden="true">
        <path d="M3 9L9 3M4 3H9V8" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Everything is visible by default. The opening animation starts only once the
// browser is painting frames, so nothing can stay hidden in a background tab.
function Top({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => ref.current?.setAttribute("data-animate", "true"));
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="top" ref={ref}>
      {children}
    </div>
  );
}

// Plays each chibi and project visual once, when it scrolls into view.
function useScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>(".visual, [data-scroll-motion]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-motion", "play");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );
    for (const element of waiting) {
      element.dataset.motion = "wait";
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useScrollMotion();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Top>
        <header className="site-header wrap">
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <div className="hero wrap">
          <h1>
            {profile.name.split(" ").map((word) => (
              <span key={word}>{word} </span>
            ))}
          </h1>
        </div>
        <RibbonChart />
        <div className="hero-text wrap">
          <div className="intro">
            <p className="headline">{profile.headline}</p>
            <p>{profile.intro}</p>
            <div className="actions">
              <a className="button" href="#work">
                See my work
              </a>
              <a className="button quiet" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </div>
          </div>
          <Hello />
        </div>
      </Top>

      <main id="main" className="wrap">
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
          {caseStudies.map((study) => (
            <article className="case" id={study.id} key={study.id}>
              <header className="case-head">
                <div>
                  <h3>{study.title}</h3>
                  <p>{study.context}</p>
                </div>
                <Peek pose={study.pose} />
              </header>
              <dl>
                <div>
                  <dt>Problem</dt>
                  <dd>{study.problem}</dd>
                </div>
                <div>
                  <dt>What I did</dt>
                  <dd>{study.work}</dd>
                </div>
                <div>
                  <dt>{study.resultLabel}</dt>
                  <dd>{study.result}</dd>
                </div>
              </dl>
              <Visual kind={study.visual} />
            </article>
          ))}
        </section>

        <section id="experience" aria-labelledby="experience-title">
          <div className="section-side">
            <h2 id="experience-title">Experience</h2>
            <p>{experienceIntro}</p>
            <Peek pose="laptop" />
          </div>
          <div>
            <ul className="jobs">
              {experience.map((job) => (
                <Job job={job} key={job.company} />
              ))}
            </ul>
            <h3 className="sub-title">Freelance</h3>
            <ul className="jobs">
              {freelance.map((job) => (
                <Job job={job} key={job.company} />
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills and training</h2>
          <dl className="rows">
            {skills.map((skill) => (
              <div key={skill.group}>
                <dt>{skill.group}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
          <div className="pair">
            <div>
              <h3 className="sub-title">Training and education</h3>
              <ul className="plain">
                {education.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>
                      {item.place}, {item.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="sub-title">Practice projects on GitHub</h3>
              <ul className="plain">
                {notebooks.map((item) => (
                  <li key={item.title}>
                    <OutsideLink href={item.link}>{item.title}</OutsideLink>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <div>
            <h2>Get in touch</h2>
            <dl className="contact-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
                </dd>
              </div>
            </dl>
            <p>
              <OutsideLink href={profile.linkedin}>LinkedIn</OutsideLink>
              <OutsideLink href={profile.github}>GitHub</OutsideLink>
              <span>{profile.location}</span>
            </p>
          </div>
          <Peek pose="call" />
        </div>
      </footer>
    </>
  );
}
