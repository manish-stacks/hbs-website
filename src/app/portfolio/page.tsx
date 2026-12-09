import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Phone, Quote } from "lucide-react";
import { buildMeta } from "@/lib/seo";
import { getCompany, getSetting } from "@/lib/site";
import { CaseStudies } from "./CaseStudies";

export async function generateMetadata(): Promise<Metadata> {
  return buildMeta({
    title: "Portfolio & Case Studies | Selected Client Projects",
    description: "Explore selected client projects, e-commerce stores, custom applications and the business growth achieved by Hover Business Services LLP.",
    path: "/portfolio",
  });
}

/* ======================= Page content (edit here) ======================= */
const HERO = {
  title: "Work that moved the numbers.",
  tagline: "Websites, stores, apps and campaigns we have built for growing businesses. Open any project to see the challenge, what we did and what changed.",
};

const PROCESS = [
  { t: "Discover", b: "Goals, audience, competitors and what success looks like in numbers." },
  { t: "Design", b: "Wireframes, visuals and campaign plans you approve before we build." },
  { t: "Build & launch", b: "Development and campaigns in short sprints with a live staging link." },
  { t: "Grow", b: "Tracking, reporting and steady improvements after launch." },
];

/* ============================== Page ============================== */

export default async function PortfolioPage() {
  const [co, stats, work, industries, reviews] = await Promise.all([
    getCompany(), getSetting("stats"), getSetting("work"), getSetting("industries"), getSetting("reviews"),
  ]);
  const logos = (work.items ?? []).map((w) => w.image).filter(Boolean).slice(0, 6);
  const quotes = (reviews.items ?? []).filter((r) => r?.text).slice(0, 2);
  const sectors = (industries.items ?? []).map((x) => x.name).filter(Boolean);

  return (
    <div className="text-[var(--color-ink)]">
      {/* HERO */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-10 md:py-16">
        <div className="container-max grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <nav className="flex items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
              <Link href="/about-us" className="hover:underline">About us</Link>
              <span>/</span>
              <span className="text-[var(--color-ink)]">Case studies</span>
            </nav>
            <h1
              className="mt-4 font-display font-extrabold"
              style={{ fontSize: "clamp(2rem,4.5vw,3.5rem)", lineHeight: 1.05, letterSpacing: "-0.035em" }}
            >
              {HERO.title}
            </h1>
            <p className="mt-4 max-w-[52ch] text-base text-[var(--color-text-muted)] md:text-lg">{HERO.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand)] px-5 py-3 text-sm font-bold text-white">
                Browse projects <ArrowDown size={15} />
              </a>
              <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-3 text-sm font-semibold">
                Start a project
              </Link>
            </div>
          </div>

          {/* Logo tiles — fixed size, never cropped */}
          {logos.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {logos.map((src, i) => (
                <div
                  key={i}
                  className="flex h-20 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white p-3 sm:h-24"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="max-h-full max-w-full object-contain" loading="lazy" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* STATS — slim row */}
      <section className="border-b border-[var(--color-border)]">
        <div className="container-max grid grid-cols-2 lg:grid-cols-4">
          {stats.items.map((s, i) => (
            <div
              key={s.label}
              className={`px-4 py-5 text-center md:py-6 ${i > 0 ? "lg:border-l lg:border-[var(--color-border)]" : ""}`}
            >
              <p className="font-display text-2xl font-extrabold text-[var(--color-brand)] md:text-3xl">
                {s.value}{s.suffix}
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-text-muted)] md:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" className="scroll-mt-24 py-12 md:py-16">
        <div className="container-max">
          <h2 className="mb-6 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Selected projects</h2>
          <CaseStudies cmsWork={work.items} />
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[var(--color-surface)] py-12 md:py-16">
        <div className="container-max">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">How every project runs</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <li key={p.t} className="border-t-2 border-[var(--color-brand)] pt-4">
                <span className="text-sm font-bold text-[var(--color-brand)]">0{i + 1}</span>
                <h3 className="mt-1 font-display text-lg font-bold">{p.t}</h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{p.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTORS + QUOTES */}
      {(sectors.length > 0 || quotes.length > 0) && (
        <section className="py-12 md:py-16">
          <div className="container-max grid gap-10 lg:grid-cols-2">
            {sectors.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Industries we have worked in</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {sectors.map((s) => (
                    <span key={s} className="rounded-full border border-[var(--color-border)] px-3.5 py-1.5 text-sm font-semibold">{s}</span>
                  ))}
                </div>
                <Link href="/industries" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-brand)]">
                  See all industries <ArrowRight size={14} />
                </Link>
              </div>
            )}
            {quotes.length > 0 && (
              <div className="space-y-3">
                {quotes.map((q) => (
                  <figure key={q.name} className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
                    <Quote size={18} className="text-[var(--color-brand)]" />
                    <blockquote className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)] md:text-base">{q.text}</blockquote>
                    <figcaption className="mt-3 text-sm">
                      <b>{q.name}</b> <span className="text-[var(--color-text-muted)]">· {q.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA — slim banner */}
      <section className="pb-14">
        <div className="container-max">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[var(--color-brand)] px-6 py-8 text-white md:flex-row md:items-center md:px-10">
            <div>
              <h2 className="font-display text-2xl font-extrabold md:text-3xl">Your project could be next.</h2>
              <p className="mt-1 text-sm text-white/85">Get a scope, timeline and quote within 48 hours.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[var(--color-ink)]">
                Start a project <ArrowRight size={15} />
              </Link>
              <a href={`tel:${co.phone}`} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-3 text-sm font-semibold">
                <Phone size={14} /> {co.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}