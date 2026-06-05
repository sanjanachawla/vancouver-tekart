import type { Metadata } from "next";
import {
  ArrowLeft,
  CircuitBoard,
  Cpu,
  Lightbulb,
  Music,
  Sparkles,
  Zap
} from "lucide-react";

export const metadata: Metadata = {
  title: "Star-Dancing Painting | Vancouver TekArt",
  description:
    "An interactive mixed-media painting with an Arduino-driven LED matrix that maps music into moving light."
};

const overview = [
  "Audio sampled through an analog microphone",
  "FFT extracts dominant frequency from the signal",
  "Frequency and volume map to LED position and brightness",
  "Real-time light response to music"
];

const features = [
  "FFT-based frequency detection",
  "256-pixel LED mapping",
  "Dynamic volume normalization",
  "Adaptive calibration over time",
  "Fail-safe LED shutdown",
  "Multiple visualization modes"
];

const hardware = [
  "Arduino Uno",
  "Analog microphone module",
  "WS2812B LED matrix, 256 LEDs",
  "External 5V power supply"
];

const dependencies = ["arduinoFFT", "FastLED"];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const withBasePath = (path: string) => `${basePath}${path}`;

const modes = [
  {
    title: "Glimmer mode",
    description: "A single LED reacts to dominant frequency, with brightness driven by volume."
  },
  {
    title: "Gaussian spread",
    description: "Light spreads around the frequency peak and transitions across LED regions."
  },
  {
    title: "All-off mode",
    description: "A no-sound fail-safe turns the LEDs off after sustained silence."
  }
];

export default function StarDancingPaintingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-ink-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-lab-grid bg-[length:44px_44px] opacity-[0.08]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(48,244,255,0.12),transparent_34%),linear-gradient(240deg,rgba(255,79,216,0.12),transparent_36%)]" />

        <div className="relative mx-auto max-w-7xl">
          <a
            href={withBasePath("/#projects")}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-sm border border-white/14 px-3 py-2 text-sm font-semibold text-white outline-none transition hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-neon-cyan"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </a>

          <div className="grid gap-10 py-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-neon-cyan" aria-hidden="true" />
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-white/62">
                  <Sparkles className="h-4 w-4 text-neon-cyan" aria-hidden="true" />
                  Embedded art system
                </span>
              </div>
              <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-6xl">
                Star-Dancing Painting
              </h1>
              <p className="mt-5 max-w-2xl text-xl font-semibold leading-tight text-neon-cyan sm:text-3xl">
                A dancing painting where stars respond to the frequency and beat of music.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
                This mixed-media artwork uses microcontroller-driven LEDs to highlight painted
                brushstrokes in motion. Audio is sampled, analyzed, and mapped into light patterns so
                the night-sky scene feels alive even when standing still.
              </p>
            </div>

            <div className="relative border border-neon-cyan/32 bg-black/36 p-3 shadow-[0_0_42px_rgba(48,244,255,0.16)]">
              <img
                alt="Star-Dancing Painting with blue lights embedded in a night-sky acrylic painting."
                className="h-full max-h-[42rem] w-full object-cover saturate-125"
                src={withBasePath("/projects/star-dancing-painting.jpeg")}
              />
              <div className="pointer-events-none absolute inset-3 border border-neon-magenta/22 shadow-[inset_0_0_34px_rgba(255,79,216,0.2)]" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionLabel icon={Lightbulb}>Project Intent</SectionLabel>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-tight sm:text-5xl">
              Engineering tools as a way to amplify traditional art.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-white/72">
            <p>
              The piece explores how electronics can become part of the artwork rather than an
              attachment to it. The LED matrix is not just decoration; it changes how the viewer reads
              the painted stars, water, and sky.
            </p>
            <p>
              The most important design constraint was balance: the electronics had to be legible and
              responsive without overpowering the brush strokes or the quiet emotional tone of the
              scene.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#07100d] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionLabel icon={CircuitBoard}>Technical System</SectionLabel>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <InfoPanel title="Overview" items={overview} />
            <InfoPanel title="Features" items={features} />
            <InfoPanel title="Hardware" items={hardware} />
            <InfoPanel title="Software" items={dependencies} />
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <SectionLabel icon={Cpu}>How It Works</SectionLabel>
            <div className="mt-8 space-y-4">
              {[
                "The microphone reads audio from analog pin A0.",
                "The Arduino samples 128 readings at 2048 Hz.",
                "FFT converts the signal into frequency data.",
                "Dominant frequency controls LED position across the matrix.",
                "Volume controls brightness, while calibration adapts to the room."
              ].map((item) => (
                <div key={item} className="border-l border-neon-cyan/60 bg-white/[0.035] px-4 py-3 text-white/76">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionLabel icon={Zap}>Visualization Modes</SectionLabel>
            <div className="mt-8 grid gap-4">
              {modes.map((mode) => (
                <article key={mode.title} className="border border-white/12 bg-white/[0.035] p-5">
                  <h3 className="text-xl font-semibold text-white">{mode.title}</h3>
                  <p className="mt-2 leading-7 text-white/68">{mode.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#10090c] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionLabel icon={Music}>Showcase</SectionLabel>
          <h2 className="mt-5 max-w-3xl text-balance text-3xl font-semibold leading-tight sm:text-5xl">
            Demo clips of the responsive lighting in action.
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <VideoEmbed src="https://www.youtube.com/embed/8iPxVbSSiy8" title="Star-Dancing Painting demo 1" />
            <VideoEmbed src="https://www.youtube.com/embed/ycfEcMKCaQI" title="Star-Dancing Painting demo 2" />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl border-y border-white/10 py-10">
          <SectionLabel icon={Sparkles}>Reflection</SectionLabel>
          <p className="mt-6 text-lg leading-8 text-white/72">
            This project showed how engineering rigor can enhance playful creativity. The hardest part
            was making the electronics disappear into the painting, but seeing the lights dance with
            the scene made the experimentation worth it.
          </p>
          <a
            href={withBasePath("/#projects")}
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-neon-cyan px-4 py-3 font-semibold text-ink-950 outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-neon-lime"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Vancouver TekArt
          </a>
        </div>
      </section>
    </main>
  );
}

function SectionLabel({ children, icon: Icon }: { children: string; icon: typeof Sparkles }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-neon-cyan" aria-hidden="true" />
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-white/62">
        <Icon className="h-4 w-4 text-neon-cyan" aria-hidden="true" />
        {children}
      </span>
    </div>
  );
}

function InfoPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="border border-white/12 bg-white/[0.035] p-5">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <ul className="mt-5 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-white/70">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-neon-lime" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function VideoEmbed({ src, title }: { src: string; title: string }) {
  return (
    <div className="aspect-video overflow-hidden border border-white/12 bg-black shadow-[0_0_32px_rgba(48,244,255,0.1)]">
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full"
        referrerPolicy="strict-origin-when-cross-origin"
        src={src}
        title={title}
      />
    </div>
  );
}
