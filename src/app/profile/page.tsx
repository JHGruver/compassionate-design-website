import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Jacob Gruver, Senior UX/UI Designer | Compassionate Design",
  description:
    "Profile of Jacob Gruver: Senior UX/UI designer in Austin, Texas. Awards, projects, writing, recommendations and ways to get in touch.",
};

const awards = [
  { title: "Best User Experience, Gold Stevie Winner", detail: "Align Technology, Insight 360", when: "May 2022" },
  { title: "Service & Commitment Award", detail: "Tata Consultancy Services", when: "Jul 2022" },
  { title: "Continuous Feedback Star Certificate", detail: "Recognized for ongoing feedback culture", when: "Nov 2022" },
  { title: "On The Spot Award", detail: "For being an inspiring role model to colleagues", when: "Sep 2019" },
];

const articles = [
  { t: "The Ethical Implications of AI in Personalizing User Experiences", d: "Sep 2024", h: "https://www.linkedin.com/pulse/ethical-implications-ai-personalizing-user-jacob-gruver-ci3nc" },
  { t: "Color in UX/UI Design for Beginners", d: "Aug 2023", h: "https://www.linkedin.com/pulse/color-uxui-design-beginners-jacob-gruver" },
  { t: "The Pivotal Role of Colors in UX/UI Design", d: "Aug 2023", h: "https://www.linkedin.com/pulse/pivotal-role-colors-uxui-design-jacob-gruver" },
];

const recs = [
  { who: "Ahmer Khan", ctx: "First hired me at CloudCar", text: "Hired me as a UI/UX designer for automotive in-vehicle infotainment layouts, and highlighted my empathy for users and how I collaborate." },
  { who: "Matthew Feinberg", ctx: "Worked together at 3 startups", text: "Describes me as a user advocate who can lead designers and work with C-suite stakeholders." },
];

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="neo p-5 sm:p-6 space-y-4">
    <h2 className="text-lg font-semibold">{title}</h2>
    {children}
  </section>
);

export default function ProfilePage() {
  return (
    <main className="pt-24 pb-24 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      {/* Top card */}
      <section className="neo overflow-hidden">
        <div className="relative h-36 sm:h-52">
          <Image
            src="/images/about/usability-workshop.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-[20%_28%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--neo-surface)] to-transparent" />
        </div>
        <div className="p-5 sm:p-8 -mt-2 space-y-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Jacob Gruver</h1>
            <p className="text-lg text-foreground mt-1">Senior UX/UI Designer at Perpetuals.com Group</p>
            <p className="text-sm text-foreground-muted mt-1">
              Austin, Texas · Founder, Compassionate Design · 1K followers · 500+ connections
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/jacobgruver/" target="_blank" rel="noopener noreferrer" className="neo-pill px-5 py-3 font-semibold text-accent-cyan">Connect on LinkedIn</a>
            <a href="https://calendly.com/jgruver/30min" target="_blank" rel="noopener noreferrer" className="neo-pill px-5 py-3">Book a call</a>
            <a href="https://www.jacobgruver.com" target="_blank" rel="noopener noreferrer" className="neo-pill px-5 py-3">Portfolio</a>
            <a href="https://medium.com/@jgruver" target="_blank" rel="noopener noreferrer" className="neo-pill px-5 py-3">Writing</a>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_20rem] gap-6 items-start">
        <div className="space-y-6">
          <Card title="About">
            <p className="text-foreground-muted leading-relaxed">
              My focus is Compassionate Design and user success. I design software for people first: more than 11 years across
              automotive, aerospace, healthcare, fintech and AI, from research and information architecture to prototypes and
              usability testing.
            </p>
          </Card>

          <Card title="Where I've worked">
            <ul className="space-y-4 text-sm">
              <li>
                <div className="font-semibold">Perpetuals.com Group</div>
                <div className="text-foreground-muted">Senior UX/UI Designer. Designed the UpsideOnly trading site.</div>
              </li>
              <li>
                <div className="font-semibold">Tata Consultancy Services</div>
                <div className="text-foreground-muted">Recognized with a Service &amp; Commitment Award (2022).</div>
              </li>
              <li>
                <div className="font-semibold">Align Technology</div>
                <div className="text-foreground-muted">Insight 360, which won a Gold Stevie for Best User Experience (2022).</div>
              </li>
              <li>
                <div className="font-semibold">CloudCar</div>
                <div className="text-foreground-muted">UI/UX designer on automotive in-vehicle infotainment layouts.</div>
              </li>
            </ul>
            <p className="text-xs text-foreground-muted">
              Full role history, dates and details on{" "}
              <a href="https://www.linkedin.com/in/jacobgruver/" target="_blank" rel="noopener noreferrer" className="underline text-accent-cyan">LinkedIn</a>.
            </p>
          </Card>

          <Card title="Featured project">
            <div className="space-y-2">
              <h3 className="font-semibold">Hyper Knowledge 3000 (HK3K)</h3>
              <p className="text-sm text-foreground-muted leading-relaxed">
                An AI-powered knowledge management platform. I was the sole UI/UX designer from concept to production:
                user research, information architecture, prototypes and usability testing. Aug 2025.
              </p>
              <a href="https://www.hk3k.ai" target="_blank" rel="noopener noreferrer" className="text-sm underline text-accent-cyan">Visit hk3k.ai</a>
            </div>
          </Card>

          <Card title="Honors & awards">
            <ul className="space-y-3">
              {awards.map((a) => (
                <li key={a.title} className="flex justify-between gap-4 text-sm">
                  <div>
                    <div className="font-medium">{a.title}</div>
                    <div className="text-foreground-muted">{a.detail}</div>
                  </div>
                  <div className="text-foreground-muted shrink-0">{a.when}</div>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Recommendations">
            <ul className="space-y-4">
              {recs.map((r) => (
                <li key={r.who} className="neo-inset p-4 text-sm space-y-1">
                  <div className="font-semibold">{r.who} <span className="text-foreground-muted font-normal">· {r.ctx}</span></div>
                  <p className="text-foreground-muted leading-relaxed">{r.text}</p>
                </li>
              ))}
            </ul>
            <p className="text-xs text-foreground-muted">Summarized from recommendations on LinkedIn.</p>
          </Card>

          <Card title="Articles">
            <ul className="space-y-3 text-sm">
              {articles.map((a) => (
                <li key={a.h} className="flex justify-between gap-4">
                  <a href={a.h} target="_blank" rel="noopener noreferrer" className="underline text-accent-cyan">{a.t}</a>
                  <span className="text-foreground-muted shrink-0">{a.d}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card title="Education">
            <div className="text-sm">
              <div className="font-semibold">De Anza College</div>
              <div className="text-foreground-muted">Mathematics and Physics, 2012 to 2014</div>
            </div>
          </Card>
          <Card title="Volunteering">
            <div className="text-sm space-y-1">
              <div className="font-semibold">Founder, Love for the Homeless</div>
              <p className="text-foreground-muted leading-relaxed">
                Since Aug 2020, two days a month making care packages for people experiencing homelessness. Looking for help to do it more often.
              </p>
            </div>
          </Card>
          <Card title="Languages">
            <div className="text-sm">American Sign Language <span className="text-foreground-muted">· Elementary</span></div>
          </Card>
          <Card title="Elsewhere">
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="underline text-accent-cyan">About me</Link></li>
              <li><Link href="/labs" className="underline text-accent-cyan">Labs: the things I build</Link></li>
              <li><a href="mailto:contact@compassionate-design.com" className="underline text-accent-cyan">Email</a></li>
            </ul>
          </Card>
        </aside>
      </div>
    </main>
  );
}
