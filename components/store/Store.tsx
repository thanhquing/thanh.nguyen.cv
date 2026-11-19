"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Globe,
  HardDrive,
  Laptop,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { apps, type StoreApp } from "@/content/apps";
import { person } from "@/content/profile";
import { SiteFooter, SiteNav } from "@/components/site/SiteNav";
import DualMouseDemo from "./DualMouseDemo";
import GetSheet from "./GetSheet";
import st from "./store.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

function GetButton({ app, onClick, large = false }: { app: StoreApp; onClick: () => void; large?: boolean }) {
  return (
    <span className={st.getWrap}>
      <motion.button
        type="button"
        className={large ? st.getLarge : st.get}
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
        whileTap={{ scale: 0.94 }}
      >
        {app.price ?? "Get"}
      </motion.button>
      {!app.price && <small>Coming soon</small>}
    </span>
  );
}

/* /apps ------------------------------------------------------------------- */

export function StoreHome() {
  const [featured, ...rest] = apps;
  const [sheetApp, setSheetApp] = useState<StoreApp>(featured);
  const [sheetOpen, setSheetOpen] = useState(false);
  const setSheet = (a: StoreApp) => {
    setSheetApp(a);
    setSheetOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav store />
      <main className={`container ${st.store}`}>
        <motion.header className={st.storeHead} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <span className={st.kicker}>
            <Sparkles size={15} /> Apps by Nguyễn Tuấn Thanh
          </span>
          <h1>Small Mac apps that do one job well.</h1>
          <p>Each one started as a problem of my own. Native where it matters, light on your Mac, and your data stays on it.</p>
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.1 }}>
          <Link
            href={`/apps/${featured.slug}`}
            className={st.featured}
            style={{ "--t1": featured.tint[0], "--t2": featured.tint[1] } as React.CSSProperties}
          >
            <div className={st.featuredCopy}>
              <span className={st.featuredTag}>Featured</span>
              <h2>{featured.name}</h2>
              <p>{featured.description[0]}</p>
              <div className={st.featuredMeta}>
                <img src={featured.icon} alt="" width={56} height={56} />
                <div>
                  <strong>{featured.name}</strong>
                  <span>{featured.category}</span>
                </div>
                <GetButton app={featured} onClick={() => setSheet(featured)} />
              </div>
            </div>
            <div className={st.featuredShot}>
              {featured.screenshots[0] && <img src={featured.screenshots[0].src} alt={featured.screenshots[0].alt} />}
            </div>
          </Link>
        </motion.div>

        <section className={st.listSection}>
          <h2 className={st.listTitle}>All apps</h2>
          <ul className={st.list}>
            {[featured, ...rest].map((a, i) => (
              <motion.li
                key={a.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: i * 0.06 }}
              >
                <Link href={`/apps/${a.slug}`} className={st.row}>
                  <img src={a.icon} alt="" width={72} height={72} />
                  <div className={st.rowText}>
                    <strong>{a.name}</strong>
                    <span>{a.subtitle}</span>
                    <small>
                      {a.category}, macOS
                    </small>
                  </div>
                  <GetButton app={a} onClick={() => setSheet(a)} />
                </Link>
              </motion.li>
            ))}
          </ul>
        </section>

        <section className={st.about}>
          <img className={st.aboutAvatar} src={person.avatar} alt={`Photo of ${person.latinName}`} width={72} height={72} />
          <div className={st.aboutText}>
            <h2>Who makes these?</h2>
            <p>
              I&apos;m {person.latinName}, a senior fullstack engineer in {person.shortCity}. By day I build AI products with React and Next.js; these apps
              are what I build for myself.
            </p>
          </div>
          <Link href="/" className={st.aboutLink}>
            See my portfolio
          </Link>
        </section>
      </main>
      <SiteFooter />
      <GetSheet app={sheetApp} open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </MotionConfig>
  );
}

/* /apps/[slug] ------------------------------------------------------------ */

function Gallery({ app }: { app: StoreApp }) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(app.screenshots.length - 1, n));
    el.scrollTo({ left: (el.children[next] as HTMLElement).offsetLeft - el.offsetLeft, behavior: "smooth" });
    setI(next);
  };
  return (
    <div className={st.gallery}>
      <div
        className={st.track}
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setI(Math.round(el.scrollLeft / (el.scrollWidth / app.screenshots.length)));
        }}
      >
        {app.screenshots.map((s) => (
          <figure key={s.src} className={st.shot}>
            <div className={st.shotChrome}>
              <span />
              <span />
              <span />
            </div>
            <img src={s.src} alt={s.alt} loading="lazy" />
            <figcaption>{s.alt}</figcaption>
          </figure>
        ))}
      </div>
      {app.screenshots.length > 1 && (
        <div className={st.galleryNav}>
          <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous screenshot">
            <ChevronLeft size={18} />
          </button>
          <div className={st.dotsNav}>
            {app.screenshots.map((s, n) => (
              <button key={s.src} type="button" data-on={n === i} onClick={() => go(n)} aria-label={`Screenshot ${n + 1}`} />
            ))}
          </div>
          <button type="button" onClick={() => go(i + 1)} disabled={i === app.screenshots.length - 1} aria-label="Next screenshot">
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export function AppDetail({ app }: { app: StoreApp }) {
  const [sheet, setSheet] = useState(false);
  const [more, setMore] = useState(false);
  const others = apps.filter((a) => a.slug !== app.slug);

  const info = [
    { icon: <Tag size={18} />, label: "Category", value: app.category },
    { icon: <Laptop size={18} />, label: "Requires", value: app.requires },
    { icon: <Cpu size={18} />, label: "Chip", value: app.chips },
    { icon: <HardDrive size={18} />, label: "Size", value: app.size },
    { icon: <Globe size={18} />, label: "Language", value: app.languages },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav store />
      <main className={`container ${st.detail}`}>
        <Link href="/apps" className={st.back}>
          <ArrowLeft size={16} /> All apps
        </Link>

        <motion.header
          className={st.appHero}
          style={{ "--t1": app.tint[0], "--t2": app.tint[1] } as React.CSSProperties}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <motion.img
            src={app.icon}
            alt=""
            width={150}
            height={150}
            className={st.appIcon}
            initial={{ scale: 0.8, rotate: -8, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.1 }}
          />
          <div className={st.appTitle}>
            <h1>{app.name}</h1>
            <p>{app.subtitle}</p>
            <Link href="/" className={st.dev}>
              <img src={person.avatar} alt="" width={22} height={22} />
              {person.name}
            </Link>
            <div className={st.appActions}>
              <GetButton app={app} onClick={() => setSheet(true)} large />
            </div>
          </div>
        </motion.header>

        <div className={st.infoStrip}>
          {info.map((x) => (
            <div key={x.label}>
              <span>{x.label}</span>
              {x.icon}
              <strong>{x.value}</strong>
            </div>
          ))}
        </div>

        <section className={st.block}>
          <h2>{app.demo ? "Try it here" : "Screenshots"}</h2>
          {app.demo === "dualmouse" ? <DualMouseDemo /> : <Gallery app={app} />}
        </section>

        <section className={st.block}>
          <div className={st.desc} data-more={more}>
            {app.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {!more && (
            <button type="button" className={st.more} onClick={() => setMore(true)}>
              more
            </button>
          )}
        </section>

        <section className={st.block}>
          <h2>Features</h2>
          <div className={st.features}>
            {app.features.map((f, i) => (
              <motion.div
                key={f.title}
                className={st.feature}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, ease, delay: (i % 3) * 0.06 }}
              >
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <div className={st.twoCol}>
          <section className={st.block}>
            <h2>How it works</h2>
            <ol className={st.steps}>
              {app.howItWorks.map((s, i) => (
                <li key={s}>
                  <span>{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>
          <div>
            <section className={st.block}>
              <h2>What&apos;s new</h2>
              <div className={st.card}>
                <div className={st.version}>
                  <strong>Version {app.version}</strong>
                </div>
                <p>{app.whatsNew}</p>
              </div>
            </section>
            <section className={st.block}>
              <h2>App privacy</h2>
              <div className={`${st.card} ${st.privacy}`}>
                <ShieldCheck size={28} />
                <div>
                  <strong>{app.privacy.title}</strong>
                  <p>{app.privacy.body}</p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {others.length > 0 && (
          <section className={st.block}>
            <h2>More by Thanh</h2>
            <ul className={st.list}>
              {others.map((a) => (
                <li key={a.slug}>
                  <Link href={`/apps/${a.slug}`} className={st.row}>
                    <img src={a.icon} alt="" width={72} height={72} />
                    <div className={st.rowText}>
                      <strong>{a.name}</strong>
                      <span>{a.subtitle}</span>
                      <small>{a.category}, macOS</small>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
      <GetSheet app={app} open={sheet} onClose={() => setSheet(false)} />
    </MotionConfig>
  );
}
