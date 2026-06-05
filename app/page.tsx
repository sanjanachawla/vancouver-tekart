import {
  ArrowRight,
  Brush,
  CalendarDays,
  Cpu,
  FlaskConical,
  Hammer,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  PenTool,
  Sparkles,
  Users,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import { JoinForm } from "@/components/JoinForm";

type EventType = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  ctaHref?: string;
  ctaLabel?: string;
};

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  imageAlt?: string;
  imageSrc?: string;
};

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Projects", href: "#projects" },
  { label: "Join", href: "#join" }
];

const slackInviteUrl =
  "https://join.slack.com/t/vancouver-tekart/shared_invite/zt-4027rfunp-nvhT7DkWE5vw9JwKB8IDig";
const sponsorMailto =
  "mailto:hello@vancouvertekart.ca?subject=Sponsor%20or%20donate%20to%20Vancouver%20TekArt";
const venueMailto =
  "mailto:hello@vancouvertekart.ca?subject=Event%20space%20for%20Vancouver%20TekArt";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const withBasePath = (path: string) => `${basePath}${path}`;

const eventTypes: EventType[] = [
  {
    title: "BiWeekly Meetups",
    description:
      "A regular room for demos, introductions, open questions, and seeing what people are building.",
    icon: Users,
    accent: "#30f4ff"
  },
  {
    title: "Build Nights",
    description:
      "Hands-on lab sessions for soldering, coding, testing mechanisms, and turning sketches into working prototypes.",
    icon: Hammer,
    accent: "#b7ff4a"
  },
  {
    title: "Workshops",
    description:
      "Practical skill sessions in creative coding, DIY electronics, projection, sensors, fabrication, and interaction.",
    icon: FlaskConical,
    accent: "#ffbd5a"
  },
  {
    title: "Exhibitions",
    description:
      "Planned for late 2026, later this year. We are looking for a Vancouver event space, gallery, or community venue that wants to host or sponsor the first showing.",
    icon: Sparkles,
    accent: "#ff4fd8",
    ctaHref: venueMailto,
    ctaLabel: "Offer a venue"
  }
];

const projects: Project[] = [
  {
    title: "Star-Dancing Painting",
    category: "Interactive painting",
    description:
      "A dancing painting where stars respond to the frequency and beat of music through an Arduino-driven LED matrix.",
    tags: ["Arduino", "FastLED", "FFT", "music reactive"],
    imageAlt: "Star-Dancing Painting installation with colorful embedded lights inside an acrylic artwork.",
    imageSrc: withBasePath("/projects/star-dancing-painting.jpeg")
  },
  {
    title: "New projects underway",
    category: "Open call / Late 2026",
    description:
      "New Vancouver TekArt builds are underway for late 2026. We are collecting ideas for interactive paintings, kinetic sculpture, light installations, and public tech-art pieces.",
    tags: ["late 2026", "open call", "collaboration"]
  }
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-ink-950 text-white">
      <SiteHeader />
      <HomeSection />
      <AboutSection />
      <EventsSection />
      <ProjectsSection />
      <JoinSection />
      <SiteFooter />
    </main>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-950/78 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
          aria-label="Vancouver TekArt home"
        >
          <span className="grid h-9 w-9 place-items-center border border-neon-cyan/50 bg-neon-cyan/10 shadow-neon-cyan">
            <Cpu className="h-5 w-5 text-neon-cyan" aria-hidden="true" />
          </span>
          <span className="font-semibold text-white">Vancouver TekArt</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm text-sm text-white/72 outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          aria-label="Come to the next event"
          href="#events"
          className="hidden h-10 items-center justify-center gap-2 rounded-sm border border-neon-lime/50 bg-neon-lime px-4 text-sm font-semibold text-ink-950 outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-neon-cyan sm:inline-flex"
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Next event</span>
        </a>
      </div>
    </header>
  );
}

function HomeSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88svh] items-start overflow-hidden border-b border-white/10 pt-20 sm:items-center"
      aria-labelledby="home-title"
    >
      <HeroCanvas />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,6,0.96)_0%,rgba(5,5,6,0.8)_42%,rgba(5,5,6,0.1)_100%)]" />
      <HeroArtwork />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink-950 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-[22rem] sm:max-w-3xl">
          <h1
            id="home-title"
            className="max-w-full text-balance text-4xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl 2xl:text-8xl"
          >
            Vancouver TekArt
          </h1>
          <p className="mt-3 text-2xl font-semibold leading-tight text-neon-cyan sm:text-4xl">
            Where engineering meets art.
          </p>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/76 sm:text-xl sm:leading-8">
            A creative technology community for artists, engineers, makers, designers, and curious
            people building interactive experiences in Vancouver.
          </p>

          <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
            <a
              href={slackInviteUrl}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-neon-cyan px-5 py-3 font-semibold text-ink-950 outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-neon-lime"
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Join our Slack
            </a>
            <a
              href="#events"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/16 px-5 py-3 font-semibold text-white outline-none transition hover:border-neon-amber hover:bg-neon-amber/10 focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
              Come to the next event
            </a>
            <a
              href="#project-idea"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-neon-magenta/60 px-5 py-3 font-semibold text-white outline-none transition hover:bg-neon-magenta/12 focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
              Submit a project idea
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroArtwork() {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-24 z-[1] h-[46%] lg:hidden" aria-hidden="true">
        <div className="absolute left-4 right-20 top-0 h-px bg-gradient-to-r from-neon-cyan/0 via-neon-cyan/40 to-transparent shadow-[0_0_14px_rgba(48,244,255,0.4)]" />
        <div className="absolute right-12 top-5 h-2 w-2 bg-neon-magenta shadow-[0_0_16px_rgba(255,79,216,0.66)]" />
        <div className="absolute right-[14%] top-24 h-16 w-px bg-neon-cyan/26" />
        <div className="absolute right-[5%] top-36 h-2 w-2 bg-neon-lime shadow-[0_0_18px_rgba(183,255,74,0.72)]" />
      </div>

      <div className="pointer-events-none absolute inset-y-20 right-0 z-[1] hidden w-[52%] items-center justify-center pr-10 lg:flex" aria-hidden="true">
        <div className="relative aspect-[3/4] max-h-[72svh] w-full max-w-[31rem] border border-neon-cyan/42 bg-black/40 p-3 shadow-[0_0_46px_rgba(48,244,255,0.18)]">
          <img
            alt=""
            className="h-full w-full object-cover saturate-125"
            src={withBasePath("/projects/star-dancing-painting.jpeg")}
          />
          <div className="absolute inset-3 border border-neon-magenta/22 shadow-[inset_0_0_34px_rgba(255,79,216,0.2)]" />
          <div className="absolute -left-8 bottom-14 h-px w-36 bg-neon-cyan/70 shadow-[0_0_18px_rgba(48,244,255,0.62)]" />
          <div className="absolute -right-6 top-16 h-3 w-3 bg-neon-lime shadow-[0_0_24px_rgba(183,255,74,0.82)]" />
          <div className="absolute bottom-5 left-5 border border-white/14 bg-black/56 px-3 py-2 font-mono text-xs uppercase text-white/72 backdrop-blur-sm">
            Star-Dancing Painting
          </div>
        </div>
      </div>
    </>
  );
}

function AboutSection() {
  const focusAreas = [
    "Kinetic sculptures",
    "Light installations",
    "Interactive art",
    "DIY electronics",
    "Creative coding",
    "Public-facing tech-art experiences"
  ];

  return (
    <section id="about" className="relative border-b border-white/10 py-20 sm:py-28" aria-labelledby="about-title">
      <div className="absolute inset-y-0 right-0 w-1/2 opacity-25 circuit-mask" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionKicker icon={Brush}>About</SectionKicker>
          <h2 id="about-title" className="mt-5 text-balance text-3xl font-semibold leading-tight sm:text-5xl">
            Hands-on space for people who want to make technology feel alive.
          </h2>
        </div>

        <div className="space-y-7 text-base leading-8 text-white/74 sm:text-lg">
          <p>
            We create hands-on spaces where people can build kinetic sculptures, light installations,
            interactive art, DIY electronics, creative coding projects, and public-facing tech-art
            experiences.
          </p>
          <p>
            The community is for finished artists and first-time builders alike: a place to test an
            idea, find collaborators, show process, and turn strange sketches into physical work.
          </p>

          <ul className="grid gap-3 pt-3 sm:grid-cols-2" aria-label="What Vancouver TekArt supports">
            {focusAreas.map((item) => (
              <li key={item} className="flex items-center gap-3 border-t border-white/10 pt-3 text-white">
                <Zap className="h-4 w-4 shrink-0 text-neon-amber" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function EventsSection() {
  return (
    <section id="events" className="bg-[#07100d] py-20 sm:py-28" aria-labelledby="events-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionKicker icon={CalendarDays}>Events</SectionKicker>
            <h2 id="events-title" className="mt-5 text-balance text-3xl font-semibold leading-tight sm:text-5xl">
              Gatherings for building, learning, showing, and meeting collaborators.
            </h2>
          </div>
          <a
            href="#join"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-sm border border-neon-lime/50 px-4 py-3 font-semibold text-white outline-none transition hover:bg-neon-lime/12 focus-visible:ring-2 focus-visible:ring-neon-cyan"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
            Get event updates
          </a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {eventTypes.map((event) => (
            <article
              key={event.title}
              className="glass-line group relative overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-white/24"
            >
              <div
                className="mb-8 grid h-11 w-11 place-items-center border"
                style={{
                  borderColor: `${event.accent}80`,
                  backgroundColor: `${event.accent}18`,
                  color: event.accent
                }}
              >
                <event.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">{event.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/68">{event.description}</p>
              {event.ctaHref && event.ctaLabel ? (
                <a
                  href={event.ctaHref}
                  className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-sm border border-white/16 px-3 py-2 text-sm font-semibold text-white outline-none transition hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-neon-cyan"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {event.ctaLabel}
                </a>
              ) : null}
              <div
                className="absolute bottom-0 right-0 h-px w-24 opacity-60 transition group-hover:w-32"
                style={{ backgroundColor: event.accent }}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="border-y border-white/10 bg-ink-950 py-20 sm:py-28" aria-labelledby="projects-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionKicker icon={Palette}>Projects</SectionKicker>
            <h2 id="projects-title" className="mt-5 text-balance text-3xl font-semibold leading-tight sm:text-5xl">
              A gallery of experiments, studies, and public-facing tech-art work.
            </h2>
          </div>
          <a
            href="#project-idea"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-sm border border-neon-magenta/50 px-4 py-3 font-semibold text-white outline-none transition hover:bg-neon-magenta/12 focus-visible:ring-2 focus-visible:ring-neon-cyan"
          >
            <PenTool className="h-5 w-5" aria-hidden="true" />
            Submit a project idea
          </a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden border border-neon-magenta/38 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-white/26"
            >
              {project.imageSrc ? (
                <ProjectPhoto alt={project.imageAlt ?? ""} src={project.imageSrc} />
              ) : (
                <ProjectStatusCard />
              )}
              <div className="grid gap-4 border-t border-white/10 p-5 sm:p-6 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="font-mono text-xs uppercase text-neon-cyan/90">{project.category}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-4 leading-7 text-white/68">{project.description}</p>
                  {project.imageSrc ? (
                    <a
                      href={withBasePath("/projects/star-dancing-painting")}
                      className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-sm border border-neon-cyan/50 px-3 py-2 text-sm font-semibold text-white outline-none transition hover:bg-neon-cyan/10 focus-visible:ring-2 focus-visible:ring-neon-cyan"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      View project page
                    </a>
                  ) : null}
                </div>
                <ul className="flex flex-wrap content-start gap-2 md:max-w-52" aria-label={`${project.title} tags`}>
                  {project.tags.map((tag) => (
                    <li key={tag} className="border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs text-white/70">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function JoinSection() {
  return (
    <section id="join" className="relative overflow-hidden border-y border-white/10 py-20 sm:py-28" aria-labelledby="join-title">
      <div className="absolute inset-0 bg-lab-grid bg-[length:44px_44px] opacity-[0.08]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(183,255,74,0.12),transparent_32%),linear-gradient(45deg,transparent_55%,rgba(255,189,90,0.1))]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionKicker icon={Mail}>Join / Contact</SectionKicker>
          <h2 id="join-title" className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight sm:text-6xl">
            Tell us who you are and what you want to build.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Use the form for joining the community, asking about the next event, or sending a project
            idea for kinetic sculpture, light, electronics, code, installation, or public art.
          </p>
          <a
            href={slackInviteUrl}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-neon-cyan px-5 py-3 font-semibold text-ink-950 outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-neon-lime"
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Join our Slack
          </a>
          <a
            href={sponsorMailto}
            className="ml-0 mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-neon-amber/60 px-5 py-3 font-semibold text-white outline-none transition hover:bg-neon-amber/10 focus-visible:ring-2 focus-visible:ring-neon-cyan sm:ml-3 sm:mt-8"
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            Sponsor / donate
          </a>
        </div>

        <JoinForm />
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-ink-950 px-4 py-8 text-sm text-white/54 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>Vancouver TekArt - where engineering meets art.</p>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-neon-amber" aria-hidden="true" />
          <span>Vancouver, British Columbia</span>
        </div>
      </div>
    </footer>
  );
}

function SectionKicker({
  children,
  icon: Icon,
  centered = false
}: {
  children: string;
  icon: LucideIcon;
  centered?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
      <span className="h-px w-10 bg-neon-cyan" aria-hidden="true" />
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-white/62">
        <Icon className="h-4 w-4 text-neon-cyan" aria-hidden="true" />
        {children}
      </span>
      {centered ? <span className="h-px w-10 bg-neon-cyan" aria-hidden="true" /> : null}
    </div>
  );
}

function ProjectPhoto({ alt, src }: { alt: string; src: string }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-[#050506]">
      <img
        alt={alt}
        className="h-full w-full object-cover opacity-92 saturate-125"
        src={src}
      />
      <div className="pointer-events-none absolute inset-0 border border-neon-magenta/20 shadow-[inset_0_0_40px_rgba(255,79,216,0.16)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-950/88 to-transparent" />
      <div className="pointer-events-none absolute bottom-5 left-5 border border-white/14 bg-black/42 px-3 py-2 font-mono text-xs uppercase text-white/72 backdrop-blur-sm">
        Current project
      </div>
    </div>
  );
}

function ProjectStatusCard() {
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-[#050506]" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(183,255,74,0.14),transparent_32%),linear-gradient(240deg,rgba(48,244,255,0.13),transparent_38%),linear-gradient(180deg,#050506,#0a100d)]" />
      <div className="absolute inset-0 bg-lab-grid bg-[length:34px_34px] opacity-[0.12]" />
      <div className="absolute left-6 top-6 border border-neon-lime/40 bg-neon-lime/10 px-3 py-2 font-mono text-xs uppercase text-neon-lime">
        Late 2026
      </div>
      <div className="absolute bottom-8 left-6 right-6">
        <div className="mb-5 h-px w-full bg-gradient-to-r from-neon-cyan via-neon-magenta to-transparent" />
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="border border-white/14 bg-black/24 p-3 text-sm text-white/72">Interactive art</div>
          <div className="border border-white/14 bg-black/24 p-3 text-sm text-white/72">Light systems</div>
          <div className="border border-white/14 bg-black/24 p-3 text-sm text-white/72">Kinetic builds</div>
        </div>
      </div>
    </div>
  );
}
