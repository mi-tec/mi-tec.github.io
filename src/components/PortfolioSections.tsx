import { ArrowRight, ArrowUpRight, Check, Code2, Copy, Mail, Phone, Terminal } from "lucide-react";
import { useState } from "react";
import type { Project } from "../data/portfolio";
import { experience, projects, services, technologyGroups } from "../data/portfolio";

const sectionWrap =
  "mx-auto max-w-6xl border-t border-outline-variant px-gutter-md py-gutter-xl md:px-gutter-lg md:py-section";
const mono = "font-mono text-mono-sm";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm md:px-gutter-lg">
        <a
          href="#top"
          className="flex items-center gap-gutter-md font-mono text-mono-md text-on-surface hover:text-primary"
          aria-label="Migara portfolio home"
        >
          <span aria-hidden="true" className="flex gap-1">
            <i className="h-3 w-3 rounded-full border border-outline-variant bg-surface-container-highest" />
            <i className="h-3 w-3 rounded-full border border-outline-variant bg-surface-container-highest" />
            <i className="h-3 w-3 rounded-full bg-primary" />
          </span>
          migara@srilanka:~/portfolio
        </a>
        <nav
          aria-label="Primary navigation"
          className="order-3 flex w-full items-center justify-between gap-3 overflow-x-auto whitespace-nowrap pb-1 font-mono text-[10px] text-on-surface-variant sm:order-none sm:w-auto sm:gap-gutter-lg sm:pb-0 sm:text-mono-sm"
        >
          <a className="hover:text-primary" href="#services">
            ./services
          </a>
          <a className="hover:text-primary" href="#work">
            ./shipped-work
          </a>
          <a className="hover:text-primary" href="#experience">
            ./experience
          </a>
          <a className="hover:text-primary" href="#contact">
            ./contact
          </a>
        </nav>
        <a
          href="#contact"
          className="inline-flex items-center gap-gutter-sm rounded border border-primary bg-primary px-gutter-md py-gutter-xs font-label text-label-sm text-on-primary transition-colors hover:bg-secondary"
        >
          <Terminal size={15} /> Start a project
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("migara1225@gmail.com");
    } catch {
      window.location.href = "mailto:migara1225@gmail.com";
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }
  return (
    <section className="mx-auto max-w-6xl px-gutter-md py-gutter-xl md:px-gutter-lg md:py-section">
      <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-low">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-sm">
          <span className={`${mono} text-on-surface-variant`}>zsh — whoami &amp;&amp; cat profile.json</span>
          <span className="font-label text-label-sm text-primary">Kandy, Sri Lanka • Available for freelance</span>
        </div>
        <div className="grid grid-cols-1 items-center gap-gutter-xl p-gutter-lg md:p-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-lg lg:col-span-7">
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-mono text-mono-md text-primary">
                $ ./migara-karunarathne --role="Senior Software Engineer"
              </p>
              <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                Custom websites &amp; web platforms, engineered to perform.
              </h1>
              <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
                I partner with agencies, hospitality brands, and founders to build fast, SEO-ready WordPress sites and
                full-stack Node.js &amp; React applications—backed by 10 years of production engineering.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-gutter-md border-y border-outline-variant py-gutter-md">
              {[
                ["10 yrs", "Production code"],
                ["~20", "WordPress sites"],
                ["5+", "Core stacks"],
              ].map(([value, label]) => (
                <div className="flex flex-col gap-gutter-xs" key={label}>
                  <span className="font-headline text-headline-md tabular-nums text-primary">{value}</span>
                  <span className="font-label text-label-sm text-on-surface-variant">{label}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded border border-primary bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-colors hover:bg-secondary"
              >
                Book a discovery call
              </a>
              <button
                onClick={copyEmail}
                type="button"
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline-variant bg-surface-container px-gutter-lg py-gutter-sm font-label text-label-lg text-primary transition-colors hover:border-primary hover:bg-surface-container-high"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied!" : "Copy email"}
              </button>
              <a
                href="https://github.com/mi-tec"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs font-mono text-mono-sm text-on-surface-variant hover:text-primary"
              >
                github.com/mi-tec <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md lg:col-span-5">
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
              <span className="font-mono text-mono-sm text-secondary">migara_profile.png</span>
              <span className="font-mono text-mono-sm text-outline">200 OK</span>
            </div>
            <div className="overflow-hidden rounded border border-outline-variant bg-surface-container">
              <img
                src="/migara-profile.png"
                alt="Portrait of Migara Karunarathne, Senior Software Engineer"
                className="h-72 w-full object-cover object-top sm:h-96"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs rounded border border-outline-variant bg-surface-container-low p-gutter-md font-mono text-mono-sm">
              <ProfileRow label="location" value="Kandy, Sri Lanka" />
              <ProfileRow label="focus" value="WordPress, React, Node.js" highlight />
              <ProfileRow label="email" value="migara1225@gmail.com" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-gutter-sm">
      <span className="text-outline">{label}:</span>
      <span className={highlight ? "text-primary" : "text-on-surface"}>"{value}"</span>
    </div>
  );
}

function SectionHeading({ command, title, description }: { command: string; title: string; description?: string }) {
  return (
    <div className="mb-gutter-xl flex flex-col gap-gutter-sm">
      <span className="font-mono text-mono-md text-primary">$ {command}</span>
      <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">{title}</h2>
      {description && <p className="max-w-prose font-body text-body-md text-on-surface-variant">{description}</p>}
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className={sectionWrap}>
      <SectionHeading
        command="ls ./services"
        title="How I help client teams ship"
        description="From custom marketing websites to high-throughput APIs, every build prioritizes clean architecture, speed, and long-term maintainability."
      />
      <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.path}
            className="flex h-full flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg"
          >
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-primary">{service.path}</span>
              <h3 className="font-headline text-title-lg text-on-surface">{service.title}</h3>
            </header>
            <p className="flex-1 text-pretty font-body text-body-md text-on-surface-variant">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-container p-gutter-lg transition-colors hover:border-primary/70">
      <div className="flex flex-col gap-gutter-sm">
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex min-w-0 flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-lg text-on-surface">{project.title}</h3>
            <p className="break-words font-mono text-mono-sm text-secondary">{project.subtitle}</p>
          </div>
          <span
            className={`shrink-0 font-mono text-mono-sm ${project.category === "engineering" ? "text-outline" : "text-primary"}`}
          >
            {project.status}
          </span>
        </header>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">{project.description}</p>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-sm">
        <span className="font-label text-label-sm text-outline">{project.stack}</span>
        {project.links ? (
          <div className="flex shrink-0 flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs whitespace-nowrap font-label text-label-sm text-primary transition-colors hover:text-secondary"
              >
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        ) : (
          <a
            href={project.href}
            target={project.href.startsWith("http") ? "_blank" : undefined}
            rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex shrink-0 items-center gap-gutter-xs whitespace-nowrap font-label text-label-sm text-primary transition-colors hover:text-secondary"
          >
            {project.action}
            {project.href.startsWith("http") ? <ArrowUpRight size={15} /> : <ArrowRight size={15} />}
          </a>
        )}
      </footer>
    </article>
  );
}

export function Work() {
  const [filter, setFilter] = useState<"fun" | "all" | "client" | "engineering">("fun");
  const filters = [
    { key: "all", label: "--all" },
    { key: "fun", label: "--fun-projects" },
    { key: "client", label: "--client-web" },
    { key: "engineering", label: "--systems-oss" },
  ] as const;
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);
  return (
    <section id="work" className={sectionWrap}>
      <div className="mb-gutter-xl flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-md text-primary">$ ls -la ./shipped-work</span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            Selected client sites &amp; builds
          </h2>
        </div>
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-sm border px-gutter-md py-gutter-xs font-label text-label-sm transition-colors ${filter === key ? "border-primary bg-secondary-container text-primary" : "border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-on-surface"}`}
            >
              {label} ({key === "all" ? projects.length : projects.filter((p) => p.category === key).length})
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={sectionWrap}>
      <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-lg lg:col-span-7">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-primary">$ git log --career --oneline</span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              10 years of shipped software
            </h2>
          </div>
          <div className="flex flex-col gap-gutter-md">
            {experience.map((job) => (
              <article
                key={job.role}
                className="flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-md text-on-surface">{job.role}</h3>
                  <span className="font-mono text-mono-sm tabular-nums text-primary">{job.dates}</span>
                </div>
                <p className="text-pretty font-body text-body-sm text-on-surface-variant">{job.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest lg:col-span-5">
          <div className="flex items-center justify-between border-b border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-sm">
            <span className="font-mono text-mono-sm text-on-surface">stack.toml</span>
            <span className="font-mono text-mono-sm text-primary">UTF-8</span>
          </div>
          <div className="flex flex-col gap-gutter-lg p-gutter-lg">
            {technologyGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-primary">{group.title}</span>
                <div className="flex flex-wrap gap-gutter-xs">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-outline-variant bg-surface-container px-gutter-sm py-gutter-xs font-mono text-mono-sm text-on-surface"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-sm">
              <span className="font-mono text-mono-sm text-outline">education:</span>
              <span className="font-mono text-mono-sm text-on-surface-variant">BCS HEQ (Studying)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className={sectionWrap}>
      <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-low">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-sm">
          <span className="font-mono text-mono-sm text-primary">$ ssh contact@migara.dev</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">Response within 24h</span>
        </div>
        <div className="flex flex-col gap-gutter-lg p-gutter-lg md:p-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Let’s build your next site
            </h2>
            <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant">
              Available for custom WordPress builds, full-stack web applications, and performance retainers. Based in
              Kandy, Sri Lanka—working with clients worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter-md border-t border-outline-variant pt-gutter-sm font-mono text-mono-sm sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="mailto:migara1225@gmail.com"
              className="flex items-center gap-gutter-sm text-on-surface transition-colors hover:text-primary"
            >
              <Mail className="text-primary" size={18} />
              migara1225@gmail.com
            </a>
            <a
              href="tel:+94740779651"
              className="flex items-center gap-gutter-sm tabular-nums text-on-surface transition-colors hover:text-primary"
            >
              <Phone className="text-primary" size={18} />
              +94 74 077 9651
            </a>
            <a
              href="https://linkedin.com/in/migarak"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-gutter-sm text-on-surface transition-colors hover:text-primary"
            >
              <Code2 className="text-primary" size={18} />
              linkedin.com/in/migarak
            </a>
            <a
              href="https://github.com/mi-tec"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-gutter-sm text-on-surface transition-colors hover:text-primary"
            >
              <Code2 className="text-primary" size={18} />
              github.com/mi-tec
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-gutter-lg md:px-gutter-lg">
        <span className="font-mono text-mono-sm text-on-surface-variant">
          © {new Date().getFullYear()} Migara Karunarathne • Kandy, Sri Lanka
        </span>
        <span className="font-mono text-mono-sm text-outline">exit 0</span>
      </div>
    </footer>
  );
}
