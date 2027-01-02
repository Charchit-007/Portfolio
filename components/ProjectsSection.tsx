"use client";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { extProps, projects, type ProjectCategory } from "@/lib/content";
import AnimatedContent from "./AnimatedContent";
import PillNav, { type PillNavItem } from "./PillNav";
import SpotlightCard from "./SpotlightCard";

const toSlug = (name: string) =>
  `project-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

// First project anchor for each category
const categoryTargets: Record<ProjectCategory, string> = {
  All: "#work",
  Backend: `#${toSlug(projects.find((p) => p.category === "Backend")?.name ?? projects[0].name)}`,
  AI: `#${toSlug(projects.find((p) => p.category === "AI")?.name ?? projects[0].name)}`,
  "Full-Stack": `#${toSlug(projects.find((p) => p.category === "Full-Stack")?.name ?? projects[0].name)}`,
};

const NAV_ITEMS: PillNavItem[] = [
  { label: "All", href: categoryTargets.All, ariaLabel: "Jump to start of projects" },
  { label: "Backend", href: categoryTargets.Backend, ariaLabel: "Jump to Backend projects" },
  { label: "AI", href: categoryTargets.AI, ariaLabel: "Jump to AI projects" },
  { label: "Full-Stack", href: categoryTargets["Full-Stack"], ariaLabel: "Jump to Full-Stack projects" },
];

export default function ProjectsSection() {
  const [activeHref, setActiveHref] = useState<string>(categoryTargets.All);
  const stickyBarRef = useRef<HTMLDivElement>(null);
  const lockUntilRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const getOffsets = () => {
    const headerEl = document.querySelector("header");
    const headerH = headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 69;
    const barH = stickyBarRef.current
      ? Math.round(stickyBarRef.current.getBoundingClientRect().height)
      : 77;
    return { headerH, barH, gap: 40 };
  };

  useEffect(() => {
    const computeActive = () => {
      if (Date.now() < lockUntilRef.current) return;

      const workSection = document.getElementById("work");
      if (!workSection) return;

      const { headerH, barH, gap } = getOffsets();
      const probe = headerH + barH + gap + 24;
      const sectionRect = workSection.getBoundingClientRect();

      if (sectionRect.top > headerH + 20) {
        setActiveHref(categoryTargets.All);
        return;
      }

      let current = categoryTargets.All;
      for (const p of projects) {
        const el = document.getElementById(toSlug(p.name));
        if (el && el.getBoundingClientRect().top <= probe) {
          current = categoryTargets[p.category];
        }
      }
      setActiveHref(current);
    };

    const releaseLock = () => {
      lockUntilRef.current = 0;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    computeActive();
    const syncStickyTop = () => {
      const { headerH } = getOffsets();
      stickyBarRef.current?.style.setProperty("top", `${headerH}px`);
    };
    syncStickyTop();

    const onResize = () => {
      syncStickyTop();
      computeActive();
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        computeActive();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("wheel", releaseLock, { passive: true });
    window.addEventListener("touchstart", releaseLock, { passive: true });
    window.addEventListener("scrollend", releaseLock, { passive: true });

    return () => {
      releaseLock();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", releaseLock);
      window.removeEventListener("touchstart", releaseLock);
      window.removeEventListener("scrollend", releaseLock);
    };
  }, []);

  const jumpTo = (href: string, event: ReactMouseEvent<HTMLElement>) => {
    event.preventDefault();
    setActiveHref(href);

    lockUntilRef.current = Date.now() + 2000;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      lockUntilRef.current = 0;
      timerRef.current = null;
    }, 2000);

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    const { headerH, barH, gap } = getOffsets();

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    // Scroll so the sticky Projects bar rests at the exact same position (headerH)
    // and the target card rests at the exact same gap (gap) beneath it for every option.
    const docTop = target.getBoundingClientRect().top + window.scrollY;
    const targetTop = href === "#work" ? docTop - headerH : docTop - (headerH + barH + gap);

    window.scrollTo({ top: Math.max(0, targetTop), behavior });
  };

  return (
    <section id="work" className="scroll-mt-[69px] border-t border-line pb-20 pt-0">
      {/* Cohesive sticky header: Projects title + PillNav jump bar */}
      <div
        ref={stickyBarRef}
        className="sticky top-[69px] z-20 -mx-6 mb-10 border-b border-line bg-bg/90 px-6 py-4 backdrop-blur-md"
      >
        <div className="grid gap-3 md:grid-cols-[14rem_1fr] md:items-center md:gap-8">
          <h2 className="text-3xl font-semibold">Projects</h2>
          <div className="min-w-0">
            <PillNav
              items={NAV_ITEMS}
              activeHref={activeHref}
              onItemClick={(item, _idx, event) => {
                if (item.href) jumpTo(item.href, event);
              }}
              theme="light"
              highlightColor="#E85A4F"
              highlightTextColor="#FAF9F5"
              textColor="#2B2A27"
              itemStyle="plain"
              hoverEffect="glide"
              indicator="dot"
              layout="split"
              surface="none"
              size="md"
              bounce={0.3}
              stretch={0.5}
              collapse="never"
              intro={false}
              ariaLabel="Jump to project category"
            />
          </div>
        </div>
      </div>

      {/* All projects aligned with the page's right content column */}
      <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
        <div className="hidden md:block" aria-hidden />
        <div className="min-w-0 space-y-6">
          {projects.map((p, idx) => (
            <div key={p.name} id={toSlug(p.name)}>
              <AnimatedContent delay={idx * 0.04} distance={14}>
                <article>
                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-1.5 text-xs font-medium uppercase tracking-wider text-accent">
                        {p.category}
                      </div>
                      <h3 className="text-3xl font-semibold md:text-4xl">{p.name}</h3>
                      <p className="mt-1 text-sm font-medium text-accent">{p.kind}</p>
                    </div>

                    {p.live && (
                      <div className="flex shrink-0 items-center">
                        <a
                          href={p.live}
                          {...extProps}
                          className="inline-flex items-center gap-1.5 border border-accent/60 bg-accent/10 px-3.5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-[#FAF9F5]"
                        >
                          Visit live site
                          <ArrowUpRight size={15} aria-hidden />
                        </a>
                      </div>
                    )}
                  </div>

                  <p className="mt-5 max-w-2xl text-lg text-ink/95">{p.problem}</p>

                  {/* Architecture pipeline */}
                  <ol
                    aria-label={`${p.name} architecture`}
                    className="my-6 flex flex-col gap-1.5 sm:flex-row sm:items-stretch sm:gap-0"
                  >
                    {p.flow.map((step, i) => (
                      <li key={step} className="flex flex-1 flex-col sm:flex-row sm:items-stretch">
                        <span className="flex flex-1 items-center border-t-2 border-accent/80 bg-bg/65 px-3.5 py-3 text-sm leading-snug text-ink transition-colors duration-200 hover:border-accent hover:bg-line/35">
                          {step}
                        </span>
                        {i < p.flow.length - 1 && (
                          <>
                            <span className="sr-only">, then</span>
                            <span
                              aria-hidden
                              className="flex items-center justify-center py-0.5 text-muted/80 sm:px-2 sm:py-0"
                            >
                              <ArrowRight size={14} className="hidden sm:block" />
                              <ArrowDown size={14} className="sm:hidden" />
                            </span>
                          </>
                        )}
                      </li>
                    ))}
                  </ol>

                  <ul className="max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                    {p.decisions.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>

                  {/* Stack pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line bg-bg/50 px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </article>
            </AnimatedContent>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
