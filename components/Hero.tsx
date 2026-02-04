import Image from "next/image";
import { Button } from "./Button";

// Tech / business / strategy–themed image; blends with green overlay
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2070&q=80";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 py-[var(--section-py)] text-center sm:px-8"
    >
      {/* Animated background image */}
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          className="animate-hero-zoom object-cover"
          sizes="100vw"
          priority
        />
      </div>

      {/* Green overlay so text stays readable and blends with theme */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "var(--gradient-hero-soft)" }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(15, 81, 50, 0.9) 0%, transparent 60%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl animate-fade-in-down">
          Vishal Patel
        </h1>
        <p className="mt-4 text-lg text-white/95 sm:text-xl animate-fade-in-up [animation-delay:0.15s] [animation-fill-mode:both] drop-shadow-sm">
          Business professional with experience across Fortune 50 companies —
          IT Analyst, Data Analyst, Solutions Architect, Senior Software Engineer.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up [animation-delay:0.3s] [animation-fill-mode:both]">
          <Button href="/#about">Learn more</Button>
          <Button href="/#career" primary={false}>
            View experience
          </Button>
        </div>
      </div>
    </section>
  );
}
