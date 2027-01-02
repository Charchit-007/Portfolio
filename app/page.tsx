import { ArrowUpRight, Download, Mail } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import BlurText from "@/components/BlurText";
import Header from "@/components/Header";
import LineSpiral from "@/components/LineSpiral";
import ProjectsSection from "@/components/ProjectsSection";
import { extProps, jobs, links, skills, socialLinks } from "@/lib/content";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid gap-8 border-t border-line py-20 md:grid-cols-[14rem_1fr]">
      <AnimatedContent distance={12}>
        <h2 className="text-3xl font-semibold">{title}</h2>
      </AnimatedContent>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function SocialLinks() {
  return socialLinks.map(({ label, href }) => (
    <a
      key={label}
      href={href}
      {...extProps}
      className="inline-flex items-center gap-1 px-1 text-sm text-muted hover:text-accent"
    >
      {label}
      <ArrowUpRight size={14} aria-hidden />
    </a>
  ));
}

const button =
  "inline-flex items-center gap-2 border border-line bg-bg/70 px-5 py-3 text-sm font-medium hover:border-accent";

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>

      <Header />

      <main id="main">
        {/* Hero with interactive Line Spiral 3D tunnel background */}
        <div className="relative flex min-h-[calc(100svh-4.35rem)] items-center">
          <div className="hero-grid-mask pointer-events-none absolute inset-0 overflow-hidden">
            <LineSpiral
              colors={["#E85A4F", "#E9807A", "#8E8D8A"]}
              lines={3}
              layers={3}
              twist={1}
              speed={1}
              spin={0.2}
              streaks={0.6}
              glow={0.6}
              mouseInteraction
              clickBurst
              colorSpread={1}
              colorSpeed={0.15}
              direction="clockwise"
              thickness={1}
              warp={0.5}
              depth={1}
              blur={0.35}
              brightness={0.6}
              grain={0}
              fade={0}
              variation={0}
              opacity={0.75}
              intro
              mouseStrength={1}
              lightMode={true}
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 md:py-20">
            <h1 className="max-w-4xl text-5xl font-semibold md:text-7xl">
              <BlurText text="I build the backends that keep products fast and connected." />
            </h1>

            <p className="mt-7 max-w-2xl text-xl leading-relaxed text-muted">
              Backend developer based in Mumbai. I design APIs, tune databases and connect systems, from email sync to AI assistants. I can build the frontend too, so features ship end to end.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-[#FAF9F5] transition-colors duration-200 hover:bg-[#E9807A] hover:text-[#FAF9F5]"
              >
                View projects
              </a>
              <a href={links.resume} download className={button}>
                <Download size={16} aria-hidden />
                Download resume
              </a>
              <SocialLinks />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-6">
          <Section id="about" title="About">
            <AnimatedContent className="max-w-2xl space-y-5 text-lg">
              <p>
                I like working from the data outwards. If a screen is slow, I look at the query and its indexes. If two systems need to talk, I look at where the events start and who owns the record.
              </p>
              <p className="text-muted">
                That approach has taken me from real-time parking bookings to mail sync, procurement workflows and retrieval over live database schemas. I studied IT at St. Xavier’s College, Mumbai (CGPA 9.19/10).
              </p>
            </AnimatedContent>
          </Section>

          <ProjectsSection />

          <Section id="experience" title="Experience">
            <div className="relative border-l border-line pl-7 sm:pl-9">
              {jobs.map((j, jobIdx) => (
                <AnimatedContent
                  key={j.org}
                  delay={jobIdx * 0.08}
                  className="relative mb-12 last:mb-0"
                >
                  <span
                    aria-hidden
                    className={`absolute -left-[34.5px] top-1.5 h-3 w-3 rounded-full border-2 sm:-left-[42.5px] ${jobIdx === 0
                      ? "border-accent bg-accent"
                      : "border-muted bg-bg"
                      }`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-semibold">
                      {j.role}, {j.org}
                    </h3>
                    <p className="text-sm tabular-nums text-muted">{j.when}</p>
                  </div>
                  <ul className="mt-4 max-w-2xl list-disc space-y-2.5 pl-5 text-muted">
                    {j.points.map((point, idx) =>
                      typeof point === "string" ? (
                        <li key={idx}>{point}</li>
                      ) : (
                        <li key={idx}>
                          {point.text}
                          {point.link && (
                            <a
                              href={point.link.href}
                              {...extProps}
                              className="inline-flex items-center gap-0.5 font-medium text-ink underline hover:text-accent"
                            >
                              {point.link.label}
                              <ArrowUpRight size={14} aria-hidden />
                            </a>
                          )}
                          {point.after}
                        </li>
                      ),
                    )}
                  </ul>
                </AnimatedContent>
              ))}
            </div>
          </Section>

          <Section id="skills" title="Skills">
            <dl className="divide-y divide-line/60">
              {skills.map(([k, v], idx) => (
                <AnimatedContent
                  key={k}
                  delay={idx * 0.04}
                  distance={10}
                  className="py-4 first:pt-1.5 last:pb-0"
                >
                  <div className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:items-baseline sm:gap-6">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {k}
                    </dt>
                    <dd className="flex flex-wrap items-center gap-y-1 text-[15px] leading-relaxed text-ink/90">
                      {v.split(",").map((item, i, arr) => {
                        const label = item.trim();
                        return (
                          <span key={label} className="inline-flex items-center whitespace-nowrap">
                            <span>{label}</span>
                            {i < arr.length - 1 && (
                              <span aria-hidden className="mx-2.5 text-muted/45">
                                ·
                              </span>
                            )}
                          </span>
                        );
                      })}
                    </dd>
                  </div>
                </AnimatedContent>
              ))}
            </dl>
          </Section>

          <Section id="interests" title="What I work on">
            <AnimatedContent>
              <p className="max-w-2xl text-lg text-muted">
                Database performance, API design, service-based architecture, end-to-end web products, and agents that can use tools and real application data.
              </p>
            </AnimatedContent>
          </Section>

          <Section id="contact" title="Contact">
            <AnimatedContent>
              <p className="max-w-2xl font-display text-3xl font-semibold md:text-4xl">
                Hiring for a backend or software engineering role? Let’s talk.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={`mailto:${links.email}`} aria-label={`Email ${links.email}`} className={button}>
                  <Mail size={16} aria-hidden />
                  Email
                </a>
                <a href={links.resume} download className={button}>
                  <Download size={16} aria-hidden />
                  Download resume
                </a>
                <SocialLinks />
              </div>
            </AnimatedContent>
          </Section>
        </div>
      </main>

      <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 border-t border-line px-6 py-8 text-sm text-muted">
        <span>Charchit Suthar · Mumbai, India</span>
        <span>Built with Next.js &amp; TypeScript</span>
      </footer>
    </div>
  );
}
