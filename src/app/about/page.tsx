import Link from "next/link";
import Image from "next/image";
import { AnimatedContainer } from "@/components/atoms/AnimatedContainer";
import { caseStudies } from "@/data/services";

export const metadata = {
  title: "About Jacob Gruver | Compassionate Design",
  description:
    "UX/UI designer with 11+ years across automotive, aerospace, healthcare and AI. I design enterprise software by trade and build games, comics, books and tools for fun.",
};

const builds = [
  { id: "rift-pirates", name: "Rift Pirates GG", what: "A League of Legends content brand with its own Bot Lab and Summoner's Workshop tools" },
  { id: "stuffed-and-stitched", name: "Stuffed & Stitched", what: "A card game with 200+ cards and an AI opponent" },
  { id: "plotbound", name: "Plotbound", what: "A writing app for fiction authors with an AI story bible" },
  { id: "fermi-chronicles", name: "Fermi Chronicles", what: "A planned 13-book sci-fi series, told as books and a web comic" },
  { id: "darwins-ark", name: "Darwin's Ark", what: "A creature auto-battler with 216 creatures" },
  { id: "ninth-gate", name: "The Ninth Gate", what: "An action platformer built around a boss-fight structure" },
];

const principles = [
  { t: "Design for the person, not the sign-off", d: "Every decision gets tested against one question: does this make someone's life easier? If the answer is only \"it satisfies the stakeholder\", I keep working." },
  { t: "Show the messy middle", d: "I share iterations, dead ends and trade-offs, because that is where the thinking is. A polished final screen hides the part that makes it good." },
  { t: "Ship, then learn", d: "A design is finished when a real person can use it. I would rather put a small true thing in front of people than polish a big imaginary one." },
];

export default function AboutPage() {
  return (
    <main>
      {/* Full-bleed hero: photo as the background, text overlaid */}
      <section className="relative isolate min-h-[100svh] flex items-end lg:items-center overflow-hidden">
        <Image
          src="/images/about/usability-workshop.png"
          alt="Jacob presenting a usability workshop in front of a whiteboard covered in a portfolio app user flow, wireframes, key UX questions and next steps"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[14%_center] lg:object-[28%_center] -z-20"
        />
        {/* Legibility: darken toward the text side, and at the bottom on phones */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/10 lg:bg-gradient-to-l lg:from-background lg:via-background/88 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 -z-10 bg-gradient-to-t from-background to-transparent" />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-16 lg:py-32">
          <div className="lg:ml-auto lg:w-[55%] space-y-6">
            <AnimatedContainer animation="fadeInUp">
              <span className="inline-block px-4 py-2 rounded-full glass text-accent-magenta text-sm font-medium">About me</span>
            </AnimatedContainer>
            <AnimatedContainer animation="fadeInUp" delay={0.1}>
              <h1 className="font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
                <span className="text-foreground">I&apos;m Jacob. I design software people </span>
                <span className="gradient-text">actually enjoy using.</span>
              </h1>
            </AnimatedContainer>
            <AnimatedContainer animation="fadeInUp" delay={0.2}>
              <p className="text-lg sm:text-xl text-foreground/80 leading-relaxed">
                I&apos;m a UX/UI designer and the founder of Compassionate Design. For more than 11 years I&apos;ve shaped
                products across automotive, aerospace, healthcare and AI. Outside client work, I build games, comics,
                books and tools, because making things end to end is how I stay sharp.
              </p>
            </AnimatedContainer>
          </div>
        </div>
      </section>

      <div className="pb-24 px-4 sm:px-6 max-w-5xl mx-auto space-y-20">
      <section className="grid sm:grid-cols-3 gap-4">
        {[
          { v: "11+", l: "years designing products" },
          { v: "4", l: "industries: automotive, aerospace, healthcare, AI" },
          { v: "21", l: "original projects in the lab" },
        ].map((s) => (
          <div key={s.l} className="neo p-6 text-center">
            <div className="text-4xl font-bold gradient-text">{s.v}</div>
            <div className="text-sm text-foreground-muted mt-1">{s.l}</div>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="display-md text-foreground">The day job: enterprise design</h2>
        <p className="text-foreground-muted max-w-3xl leading-relaxed">
          I&apos;ve worked on systems where a confusing screen has real consequences: money, health, safety. That
          trained me to respect constraints, security, accessibility and the people who have to use a tool all day.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {caseStudies.map((c) => (
            <div key={c.id} className="neo p-5 space-y-2">
              <div className="text-xs text-accent-cyan font-semibold">{c.client}</div>
              <h3 className="font-semibold">{c.project}</h3>
              <p className="text-sm text-foreground-muted">{c.description}</p>
              {c.results && <p className="text-sm font-medium">{c.results}</p>}
            </div>
          ))}
        </div>
        <p className="text-sm">
          <Link href="/#services" className="underline text-accent-cyan">See the full case studies</Link>
          {" · "}
          <a href="https://www.jacobgruver.com" target="_blank" rel="noopener noreferrer" className="underline text-accent-cyan">My design portfolio</a>
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="display-md text-foreground">The night job: building worlds</h2>
        <p className="text-foreground-muted max-w-3xl leading-relaxed">
          On my own time I design, write and build whole products: the rules, the art direction, the interface and the
          code. It keeps me close to the full journey from an idea to something a stranger can pick up, and it
          makes me a better collaborator with engineers, writers and artists.
        </p>
        <ul className="grid sm:grid-cols-2 gap-4">
          {builds.map((b) => (
            <li key={b.id}>
              <Link href={`/products/${b.id}`} className="neo p-5 block h-full space-y-1 hover:scale-[1.01] transition-transform">
                <div className="font-semibold">{b.name}</div>
                <div className="text-sm text-foreground-muted">{b.what}</div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-sm"><Link href="/labs" className="underline text-accent-cyan">Explore everything in the Labs</Link></p>
      </section>

      <section className="space-y-6">
        <h2 className="display-md text-foreground">How I work</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {principles.map((p) => (
            <div key={p.t} className="neo p-5 space-y-2">
              <h3 className="font-semibold">{p.t}</h3>
              <p className="text-sm text-foreground-muted leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="neo p-8 text-center space-y-4">
        <h2 className="display-md">Let&apos;s make something good</h2>
        <p className="text-foreground-muted max-w-xl mx-auto">
          Hiring for a design role, or have a product that needs a careful hand? I&apos;d like to hear about it.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href="https://calendly.com/jgruver/30min" target="_blank" rel="noopener noreferrer" className="neo-pill px-6 py-3 font-semibold text-accent-cyan">Book a call</a>
          <Link href="/profile" className="neo-pill px-6 py-3">Full profile</Link>
          <a href="https://www.linkedin.com/in/jacobgruver/" target="_blank" rel="noopener noreferrer" className="neo-pill px-6 py-3">LinkedIn</a>
          <a href="https://medium.com/@jgruver" target="_blank" rel="noopener noreferrer" className="neo-pill px-6 py-3">Writing</a>
          <a href="mailto:contact@compassionate-design.com" className="neo-pill px-6 py-3">Email</a>
        </div>
      </section>
      </div>
    </main>
  );
}
