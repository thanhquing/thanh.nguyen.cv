"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowRight, Check, ChevronDown, Copy, Download, Mail, MapPin, Store } from "lucide-react";
import { person, tenants, type Job, type TenantId } from "@/content/profile";
import { apps } from "@/content/apps";
import { RoleSwitch, SiteFooter, SiteNav } from "@/components/site/SiteNav";
import { GitHubIcon, LinkedInIcon } from "@/components/site/icons";
import ChatConsole from "./ChatConsole";
import { BufferDemo, EmbedDemo, PipelineDemo, TeamDemo, TenantDemo, VirtualListDemo } from "./Demos";
import h from "./home.module.css";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Home({ tenant: initial }: { tenant: TenantId }) {
  const [id, setId] = useState(initial);

  const switchRole = (next: TenantId) => {
    setId(next);
    window.history.replaceState(null, "", tenants[next].path);
    document.title = `${person.latinName}, ${tenants[next].title}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div data-tenant={id} className={h.page}>
        <div className={h.backdrop} aria-hidden />
        <SiteNav>
          <RoleSwitch tenant={id} onChange={switchRole} />
        </SiteNav>

        <main>
          <Hero id={id} />
          <Work id={id} />
          <Experience id={id} />
          <AppsTeaser />
          <Skills id={id} />
          <Contact id={id} />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

function Hero({ id }: { id: TenantId }) {
  const t = tenants[id];
  return (
    <section className={`container ${h.hero}`}>
      <div className={h.heroCopy}>
        <motion.div className={h.badges} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <img className={h.heroAvatar} src={person.avatar} alt={`Photo of ${person.latinName}`} width={40} height={40} />
          <span>
            <MapPin size={14} /> {person.shortCity}
          </span>
          <span>8+ years with React</span>
          <AnimatePresence mode="wait">
            <motion.span key={id} className={h.badgeAccent} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {t.title}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        <motion.h1
          className={h.name}
          lang="vi"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          Nguyễn
          <br />
          Tuấn <span className={h.nameAccent}>Thanh</span>
        </motion.h1>

        <AnimatePresence mode="wait">
          <motion.p
            key={id}
            className={h.headline}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.35 }}
          >
            {t.headline}
          </motion.p>
        </AnimatePresence>

        <motion.div className={h.ctas} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <a href="#contact" className={h.primary}>
            <Mail size={18} /> Get in touch
          </a>
          <Link href="/apps" className={h.secondary}>
            <Store size={18} /> Browse my apps
          </Link>
          <a href={t.cv} download className={h.ghost}>
            <Download size={18} /> CV
          </a>
        </motion.div>

        <div className={h.socials}>
          <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <span>Try the console. It streams like the AI products I build.</span>
        </div>
      </div>

      <motion.div
        className={h.heroConsole}
        initial={{ opacity: 0, y: 40, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        <ChatConsole tenant={id} />
      </motion.div>
    </section>
  );
}

function SectionHead({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return (
    <motion.div className={h.sectionHead} {...reveal}>
      <span className={h.kicker}>{kicker}</span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </motion.div>
  );
}

function Tile({
  className,
  title,
  body,
  tags,
  children,
  delay = 0,
}: {
  className?: string;
  title: string;
  body: string;
  tags: string[];
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.article className={`${h.tile} ${className ?? ""}`} {...reveal} transition={{ ...reveal.transition, delay }}>
      <header className={h.tileHead}>
        <h3>{title}</h3>
        <p>{body}</p>
        <div className={h.tileTags}>
          {tags.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </header>
      <div className={h.tileDemo}>{children}</div>
    </motion.article>
  );
}

function Work({ id }: { id: TenantId }) {
  return (
    <section id="work" className={`container ${h.section}`}>
      <SectionHead
        kicker="Selected work"
        title="What I build, running live"
        body="Small working versions of what I ship at Pillarlab, the AI unit of Ringkas. Click around."
      />
      <div className={h.bento}>
        <Tile
          className={h.wide}
          title="Embeddable chat SDK"
          body="An iframe embed of about 22 KiB, so partners such as Honda run our AI assistant on their own websites, with its storage isolated from theirs."
          tags={["iframe SDK", "Separate bundle", "Security"]}
        >
          <EmbedDemo />
        </Tile>
        <Tile
          className={h.narrow}
          title="Multi-tenant frontend"
          body="One build serves every partner program. Branding, theme and locale resolve per entry at runtime."
          tags={["Runtime theming", "i18n", "RTL"]}
          delay={0.08}
        >
          <TenantDemo />
        </Tile>
        <Tile
          className={h.narrow}
          title="Streaming that reads smoothly"
          body="AI replies arrive over SSE in bursts. A typewriter buffer turns them into steady text."
          tags={["SSE", "AG-UI", "rAF"]}
        >
          <BufferDemo />
        </Tile>
        {id === "lead" ? (
          <Tile
            className={h.wide}
            title="A team where every AI agent follows the same rules"
            body="A CLAUDE.md / AGENTS.md rule book shared by Claude, Codex and Cursor, 16 living architecture docs, and lint that enforces the boundaries. Teammates update the rules in the same merge request as their code."
            tags={["Feature-Sliced Design", "ESLint", "180+ Vitest suites"]}
            delay={0.08}
          >
            <TeamDemo />
          </Tile>
        ) : id === "frontend" ? (
          <Tile
            className={h.wide}
            title="Long conversations that stay fast"
            body="app.pillarlab.ai stays quick as chats grow: lazy-loaded routes, a separate embed bundle, history that pages in as you scroll up, and server state cached in React Query. Here: 10,000 messages, with only the visible rows rendered."
            tags={["Virtualization", "Code splitting", "React Query"]}
            delay={0.08}
          >
            <VirtualListDemo />
          </Tile>
        ) : (
          <Tile
            className={h.wide}
            title="End to end on AWS serverless"
            body="On the mortgage platform for Indonesia and Saudi Arabia I build the UI and the Node.js and GraphQL APIs behind it, with PostgreSQL and AWS document storage."
            tags={["Node.js", "GraphQL", "Lambda", "PostgreSQL", "S3"]}
            delay={0.08}
          >
            <PipelineDemo />
          </Tile>
        )}
      </div>
    </section>
  );
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const points = job.groups.flatMap((g) => g.points);
  return (
    <motion.li className={h.job} {...reveal} transition={{ ...reveal.transition, delay: index * 0.06 }}>
      <span className={h.jobDot} aria-hidden />
      <div className={h.jobCard}>
        <button type="button" className={h.jobHead} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <span className={h.jobLogo} aria-hidden>
            {job.company[0]}
          </span>
          <span className={h.jobTitle}>
            <strong>{job.company}</strong>
            <span>
              {job.role}
              {job.team ? `, ${job.team.charAt(0).toLowerCase()}${job.team.slice(1)}` : ""}
            </span>
          </span>
          <time>{job.period}</time>
          <ChevronDown size={18} className={h.chev} data-open={open} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={h.jobBodyWrap}
            >
              <div className={h.jobBody}>
                {job.products && <p className={h.products}>{job.products}</p>}
                {job.groups.map((g, i) => (
                  <div key={i} className={h.group}>
                    {g.title && (
                      <h4>
                        {g.title}
                        {g.period && <span>{g.period}</span>}
                      </h4>
                    )}
                    {g.links && (
                      <div className={h.links}>
                        {g.links.map((l) => (
                          <span key={l}>{l}</span>
                        ))}
                      </div>
                    )}
                    <ul>
                      {g.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className={h.stackChips}>
                  {job.stack.split(", ").map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {!open && <p className={h.jobPeek}>{points[0]}</p>}
      </div>
    </motion.li>
  );
}

function Experience({ id }: { id: TenantId }) {
  const t = tenants[id];
  return (
    <section id="experience" className={`container ${h.section}`}>
      <SectionHead kicker="Experience" title="8+ years of shipping React products" body={t.summary} />
      <ol className={h.timeline} key={id}>
        {t.jobs.map((job, i) => (
          <JobCard key={job.company} job={job} index={i} />
        ))}
      </ol>
    </section>
  );
}

function AppsTeaser() {
  return (
    <section className={`container ${h.section}`}>
      <SectionHead
        kicker="App Store"
        title="Apps I make and use every day"
        body="Small, focused Mac apps. Each one started as a problem of my own."
      />
      <div className={h.appGrid}>
        {apps.map((a, i) => (
          <motion.div key={a.slug} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
            <Link
              href={`/apps/${a.slug}`}
              className={h.appCard}
              style={{ "--t1": a.tint[0], "--t2": a.tint[1] } as React.CSSProperties}
            >
              <motion.img
                src={a.icon}
                alt=""
                width={96}
                height={96}
                className={h.appIcon}
                whileHover={{ rotate: -6, scale: 1.06 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              />
              <div className={h.appText}>
                <span className={h.appCategory}>
                  {a.category}, {a.requires.replace(" or later", "+")}
                </span>
                <strong>{a.name}</strong>
                <span>{a.subtitle}</span>
              </div>
              <span className={h.appCta}>
                View <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
      <motion.div className={h.center} {...reveal}>
        <Link href="/apps" className={h.secondary}>
          <Store size={18} /> Open the App Store
        </Link>
      </motion.div>
    </section>
  );
}

function Skills({ id }: { id: TenantId }) {
  const t = tenants[id];
  return (
    <section className={`container ${h.section}`}>
      <SectionHead kicker="Toolbox" title="What I work with" />
      <div className={h.skills} key={id}>
        {t.skills.map(([k, v], i) => (
          <motion.div key={k} className={h.skill} {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.05 }}>
            <h3>{k}</h3>
            <div>
              {v
                .split(/,|;/)
                .map((x) => x.trim())
                .filter(Boolean)
                .map((x) => (
                  <span key={x}>{x}</span>
                ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact({ id }: { id: TenantId }) {
  const t = tenants[id];
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <section id="contact" className={`container ${h.section}`}>
      <motion.div className={h.contact} {...reveal}>
        <div className={h.contactGlow} aria-hidden />
        <img className={h.contactAvatar} src={person.avatar} alt={`Photo of ${person.latinName}`} width={88} height={88} />
        <h2>{t.contactTitle}</h2>
        <p>I&apos;m based in {person.city} and fluent in English. Email is the fastest way to reach me.</p>
        <div className={h.ctas}>
          <a href={`mailto:${person.email}`} className={h.primary}>
            <Mail size={18} /> {person.email}
          </a>
          <button type="button" className={h.ghost} onClick={copy}>
            {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <div className={h.contactLinks}>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon size={16} /> LinkedIn
          </a>
          <a href={person.github} target="_blank" rel="noreferrer">
            <GitHubIcon size={16} /> GitHub
          </a>
          <a href={t.cv} download>
            <Download size={16} /> {t.label} CV
          </a>
        </div>
      </motion.div>
    </section>
  );
}
