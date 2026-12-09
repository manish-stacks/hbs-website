"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ExternalLink, MapPin, Quote, TrendingUp, X } from "lucide-react";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/portfolioData";

type Work = { name: string; sector: string; scope: string[]; outcome: string; image: string; ratio?: string };
type Project = Omit<PortfolioProject, "metrics" | "techStack" | "challenge" | "solution" | "keyDeliverables"> & {
  metrics: PortfolioProject["metrics"];
  techStack: string[];
  challenge: string;
  solution: string;
  keyDeliverables: string[];
};

/** Admin "Work" items are shown when present. Rich details are added when a project matches the built-in case studies. */
function merge(cms?: Work[]): Project[] {
  if (!cms?.length) return PORTFOLIO_PROJECTS;
  return cms.map((item, idx) => {
    const n = (item.name || "").toLowerCase().trim();
    const slug = n.replace(/[^a-z0-9]+/g, "-");
    const m = PORTFOLIO_PROJECTS.find((p) => p.id === slug || p.name.toLowerCase() === n || p.name.toLowerCase().includes(n) || n.includes(p.name.toLowerCase()) || p.client.toLowerCase().includes(n));
    const base = {
      id: `work-${slug || "p"}-${idx}`,
      name: item.name,
      client: item.name,
      sector: item.sector || m?.sector || "Client project",
      image: item.image || m?.image || "/images/services/web-design.png",
      scope: item.scope?.length ? item.scope : m?.scope ?? [],
      outcome: item.outcome || m?.outcome || "",
      tagline: item.outcome || m?.tagline || "",
    };
    if (m) return { ...m, ...base };
    return {
      ...base, category: "web", categoryLabel: "Web & Digital", year: "", location: "", accent: "#e5231b",
      metrics: [], techStack: [], challenge: "", solution: "", keyDeliverables: base.scope,
    } as Project;
  });
}

/** Logo image with a fallback if the file is missing/broken. */
function Cover({ src, name, className = "" }: { src: string; name: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <span className="font-display text-5xl font-extrabold text-[var(--color-brand)]/30">
        {name.trim().charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} className={`max-h-full max-w-full object-contain ${className}`} />
  );
}

export function CaseStudies({ cmsWork }: { cmsWork?: Work[] }) {
  const all = useMemo(() => merge(cmsWork), [cmsWork]);
  const cats = PORTFOLIO_CATEGORIES.filter((c) => c.id === "all" || all.some((p) => p.category === c.id));
  const [cat, setCat] = useState<string>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const list = all.filter((p) => cat === "all" || p.category === cat);

  useEffect(() => {
  if (!open) return;
  const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);

  const html = document.documentElement;
  const body = document.body;
  const prev = { html: html.style.overflow, body: body.style.overflow, pr: body.style.paddingRight };

  // scrollbar gayab hone par page jhatka na kare
  const sbw = window.innerWidth - html.clientWidth;
  html.style.overflow = "hidden";
  body.style.overflow = "hidden";
  if (sbw > 0) body.style.paddingRight = `${sbw}px`;

  window.addEventListener("keydown", onKey);
  return () => {
    html.style.overflow = prev.html;
    body.style.overflow = prev.body;
    body.style.paddingRight = prev.pr;
    window.removeEventListener("keydown", onKey);
  };
}, [open]);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {cats.map((c) => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c.id ? "bg-[var(--color-ink)] text-white" : "bg-[var(--color-surface-2)] hover:bg-[var(--color-border)]"}`}>
            {c.label}
          </button>
        ))}
      </div>

      {/* Compact, uniform grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <button key={p.id} onClick={() => setOpen(p)} className="group text-left">
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-6">
              <Cover src={p.image} name={p.name} className="transition-transform duration-500 group-hover:scale-[1.04]" />
              <span className="absolute left-3 top-3 rounded-full bg-[var(--color-surface-2)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-ink)]">{p.categoryLabel}</span>
              {p.metrics[0] && (
                <span className="absolute right-3 top-3 rounded-xl bg-[var(--color-brand)] px-2.5 py-1.5 text-white">
                  <span className="block font-display text-sm font-extrabold leading-none">{p.metrics[0].value}</span>
                  <span className="text-[10px] opacity-85">{p.metrics[0].label}</span>
                </span>
              )}
              <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-ink)] text-white transition-transform group-hover:rotate-45"><ArrowUpRight size={15} /></span>
            </div>
            <div className="mt-3 px-1">
              <p className="text-xs text-[var(--color-text-muted)]">{p.sector}</p>
              <h3 className="mt-0.5 font-display text-lg font-bold transition-colors group-hover:text-[var(--color-brand)]">{p.name}</h3>
              {p.tagline && <p className="mt-1 line-clamp-2 text-sm text-[var(--color-text-muted)]">{p.tagline}</p>}
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpen(null)}>
         <div role="dialog" aria-modal="true" aria-label={open.name}
  onClick={(e) => e.stopPropagation()}
  onWheel={(e) => e.stopPropagation()}
  onTouchMove={(e) => e.stopPropagation()}
  data-lenis-prevent
  className="max-h-[92vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl bg-white text-[var(--color-ink)] sm:rounded-3xl">
            <div className="relative flex h-44 items-center justify-center border-b border-[var(--color-border)] bg-white p-6 md:h-52">
              <Cover src={open.image} name={open.name} />
              <button onClick={() => setOpen(null)} aria-label="Close case study" className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[var(--shadow-md)]"><X size={18} /></button>
            </div>
            <div className="p-5 md:p-8">
              <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-bold text-[var(--color-brand-dark)]">{open.categoryLabel}</span>
                <span>{open.sector}</span>
                {open.location && <span className="inline-flex items-center gap-1"><MapPin size={13} />{open.location}</span>}
                {open.year && <span>{open.year}</span>}
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold md:text-3xl">{open.name}</h2>
              {open.outcome && <p className="mt-2 text-base text-[var(--color-text-muted)]">{open.outcome}</p>}

              {open.metrics.length > 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {open.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl bg-[var(--color-ink)] p-4 text-white">
                      <p className="flex items-center gap-1.5 font-display text-2xl font-extrabold">{m.value}<TrendingUp size={16} className="text-[var(--color-brand)]" /></p>
                      <p className="mt-1 text-xs text-white/65">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {(open.challenge || open.solution) && (
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {open.challenge && <div><h3 className="font-display text-base font-bold">The challenge</h3><p className="mt-1.5 text-sm text-[var(--color-text-muted)]">{open.challenge}</p></div>}
                  {open.solution && <div><h3 className="font-display text-base font-bold">What we did</h3><p className="mt-1.5 text-sm text-[var(--color-text-muted)]">{open.solution}</p></div>}
                </div>
              )}

              {open.keyDeliverables.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-display text-base font-bold">Delivered</h3>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {open.keyDeliverables.map((d) => <li key={d} className="flex gap-2 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-[var(--color-brand)]" />{d}</li>)}
                  </ul>
                </div>
              )}

              {open.techStack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {open.techStack.map((t) => <span key={t} className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold">{t}</span>)}
                </div>
              )}

              {open.testimonial && (
                <figure className="mt-6 border-l-2 border-[var(--color-brand)] pl-4">
                  <Quote size={18} className="text-[var(--color-brand)]" />
                  <blockquote className="mt-1 text-sm leading-relaxed">{open.testimonial.quote}</blockquote>
                  <figcaption className="mt-2 text-sm"><b>{open.testimonial.author}</b> · {open.testimonial.role}</figcaption>
                </figure>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand)] px-5 py-3 text-sm font-bold text-white">Start a similar project <ArrowRight size={15} /></Link>
                {open.liveUrl && /^https?:/.test(open.liveUrl) && (
                  <a href={open.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ink)] px-5 py-3 text-sm font-bold">Visit live site <ExternalLink size={14} /></a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}