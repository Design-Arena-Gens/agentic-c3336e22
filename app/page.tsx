const services = [
  {
    title: "Digital Marketing",
    description:
      "High-converting campaigns across search, social, email, and automation to accelerate your pipeline.",
    highlights: [
      "Performance media strategy",
      "Always-on optimization",
      "Full-funnel reporting",
    ],
    accent: "from-purple-500/80 to-indigo-400/80",
  },
  {
    title: "Website Development",
    description:
      "Conversion-led websites engineered for speed, security, and seamless content management.",
    highlights: [
      "Next.js & headless CMS builds",
      "Analytics-driven UX",
      "Ongoing technical support",
    ],
    accent: "from-cyan-500/80 to-sky-400/80",
  },
  {
    title: "UI/UX Design",
    description:
      "Product experiences grounded in research, crafted to delight and convert across every touchpoint.",
    highlights: [
      "Human-centered design sprints",
      "Design systems & components",
      "Interactive prototyping",
    ],
    accent: "from-amber-500/80 to-rose-400/80",
  },
  {
    title: "Business Solutions",
    description:
      "End-to-end digital transformation strategy that aligns teams, technology, and revenue goals.",
    highlights: [
      "Growth roadmaps & OKRs",
      "MarTech integration",
      "Training & enablement",
    ],
    accent: "from-emerald-500/80 to-lime-400/80",
  },
];

const stats = [
  { value: "120%", label: "Average ROI within first 6 months" },
  { value: "48", label: "Digital experts across 6 disciplines" },
  { value: "220+", label: "Successful launches delivered" },
  { value: "30+", label: "Markets activated worldwide" },
];

const process = [
  {
    title: "Discover & Align",
    description:
      "We immerse with your teams to map the customer lifecycle, existing data, and growth opportunities.",
  },
  {
    title: "Design & Build",
    description:
      "From validated UX flows to high-performing tech stacks, we craft journeys that convert with intent.",
  },
  {
    title: "Launch & Amplify",
    description:
      "Automation, analytics, and creative iterate in sync so every campaign is optimized for impact.",
  },
  {
    title: "Scale & Evolve",
    description:
      "Quarterly business reviews keep strategy accountable to evolving goals, supported by on-demand squads.",
  },
];

const testimonials = [
  {
    quote:
      "Nexaurro helped us overhaul our entire growth engine in under 90 days. Pipeline quality and velocity have transformed.",
    name: "Camila Ortiz",
    role: "VP Growth, StratusCloud",
  },
  {
    quote:
      "From brand to product to marketing automation, Nexaurro brings a rare blend of creativity and technical rigor.",
    name: "Eric Miller",
    role: "Chief Product Officer, Everlane Labs",
  },
];

const logos = ["Pulsewave", "StratusCloud", "Everlane Labs", "NorthernIQ", "Aptitude"];

const resources = [
  {
    title: "Performance Growth Blueprint",
    description: "Framework linking marketing KPIs with revenue outcomes across the buyer journey.",
  },
  {
    title: "Experience Transformation Playbook",
    description: "12-week roadmap to align CX, product, and communications around customer value.",
  },
  {
    title: "Modern Web Stack Audit",
    description: "Technical audit scoring security, speed, and scalability with prioritized next steps.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 font-sans text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-500/40 blur-[140px]" />
        <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-indigo-500/30 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] translate-x-1/4 bg-cyan-500/20 blur-[180px]" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 lg:px-10">
        <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 text-xl font-bold text-white shadow-lg shadow-purple-500/30">
            N
          </span>
          <span>Nexaurro</span>
        </div>
        <nav className="hidden items-center gap-10 text-sm font-medium text-slate-200/80 md:flex">
          <a href="#services" className="transition hover:text-white">
            Services
          </a>
          <a href="#approach" className="transition hover:text-white">
            Approach
          </a>
          <a href="#impact" className="transition hover:text-white">
            Impact
          </a>
          <a href="#insights" className="transition hover:text-white">
            Insights
          </a>
        </nav>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
        >
          Book Strategy Call
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 text-[10px] font-bold">
            →
          </span>
        </a>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-24 lg:px-10">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-purple-900/20 backdrop-blur-lg lg:p-16">
          <div className="max-w-xl space-y-6">
            <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-200/80 backdrop-blur">
              Award-winning digital services partner
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              Build experiences that convert and campaigns that compound growth.
            </h1>
            <p className="text-lg text-slate-200/80 md:text-xl">
              Nexaurro unifies digital marketing, product experience, and business design into
              one integrated team. We connect strategy with measurable outcomes so visionary
              brands scale faster.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/40 transition hover:scale-[1.02]"
              >
                Launch A Project
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-base">
                  →
                </span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Explore Services
              </a>
            </div>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white shadow-lg shadow-indigo-900/10"
              >
                <p className="text-3xl font-bold text-white lg:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-200/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mt-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-200/80">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Full-spectrum digital capabilities tailored to your growth stage.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-200/70">
              Modular squads blend strategists, designers, engineers, and analysts. Plug us into
              your roadmap and we&apos;ll activate outcomes in weeks, not quarters.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-white/20 hover:bg-white/[0.08]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-16 top-10 h-40 w-40 rounded-full bg-gradient-to-br ${service.accent} opacity-0 blur-3xl transition duration-500 group-hover:opacity-100`}
                />
                <div className="relative space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    {service.title}
                  </div>
                  <p className="text-base text-slate-100/90">{service.description}</p>
                  <ul className="space-y-2 text-sm text-slate-200/80">
                    {service.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-xs text-white">
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="impact" className="mt-24 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-10 shadow-xl shadow-indigo-900/20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-200/80">
                Impact we deliver
              </p>
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Realigned teams. Rewired funnels. Results that compound quarter after quarter.
              </h2>
              <p className="text-sm text-slate-200/75">
                We measure success on business outcomes. With integrated analytics, experimentation,
                and market intelligence we keep your investments accountable to growth.
              </p>
            </div>
            <div className="grid flex-1 gap-4 md:grid-cols-2">
              {resources.map((resource) => (
                <div
                  key={resource.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-sm text-slate-200/80"
                >
                  <p className="text-base font-semibold text-white">{resource.title}</p>
                  <p className="mt-2">{resource.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/40">
              Trusted by teams scaling globally
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-semibold text-white/60">
              {logos.map((logo) => (
                <span
                  key={logo}
                  className="flex h-12 items-center rounded-full border border-white/10 bg-white/[0.02] px-5 uppercase tracking-[0.25em]"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="mt-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-200/80">
                Our Approach
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Tight collaboration, transparent velocity, measurable impact.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-200/70">
              Every engagement is tailored around your operating model. We embed with key teams,
              implement rituals, and use shared dashboards to keep decisions data-led.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition hover:border-white/20"
              >
                <span className="absolute -top-4 right-8 text-8xl font-black text-white/5">
                  {index + 1}
                </span>
                <div className="flex flex-col gap-4">
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-200/80">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-200/80">
              Voices of our partners
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              We plug into your vision and help teams ship what matters most.
            </h2>
            <div className="mt-10 space-y-10">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-sm text-slate-200/80"
                >
                  <p className="text-lg font-medium text-white/90">&ldquo;{testimonial.quote}&rdquo;</p>
                  <footer className="mt-4 text-xs uppercase tracking-[0.25em] text-white/50">
                    {testimonial.name} · {testimonial.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
          <div
            id="insights"
            className="flex flex-col justify-between rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-10 text-sm text-slate-200/80"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-200/80">
                Advisory snapshot
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white">
                Free 45-minute digital acceleration consult
              </h3>
              <p className="mt-3">
                Audit your funnel, experience, and digital foundations. Walk away with a prioritized
                roadmap and resource alignment plan curated by Nexaurro strategists.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-10 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Claim Your Session
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-base">
                →
              </span>
            </a>
          </div>
        </section>

        <section
          id="contact"
          className="relative mt-24 overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-purple-600/40 via-indigo-600/50 to-slate-900 p-10 shadow-2xl shadow-purple-900/30 lg:p-16"
        >
          <div className="absolute -top-20 left-10 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 translate-y-1/3 rounded-full bg-sky-500/30 blur-[140px]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white/80">
                Let&apos;s design what&apos;s next
              </p>
              <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
                Share your next challenge. We&apos;ll assemble the right squad in under 48 hours.
              </h2>
              <p className="mt-4 text-sm text-white/80">
                hello@nexaurro.com · +1 (415) 555-0199 · Available across EST / GMT / SGT
              </p>
              <div className="mt-8 grid gap-4 text-sm text-white/75 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                    Typical engagement
                  </p>
                  <p className="mt-2 text-base font-semibold text-white">
                    12-week pilot, extendable by sprint
                  </p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                    Kick-off availability
                  </p>
                  <p className="mt-2 text-base font-semibold text-white">
                    New cohorts launching every Monday
                  </p>
                </div>
              </div>
            </div>
            <form className="relative rounded-3xl border border-white/20 bg-white/15 p-8 text-slate-900 backdrop-blur">
              <h3 className="text-xl font-semibold text-white">Tell us about your initiative</h3>
              <p className="mt-2 text-sm text-white/80">
                Our strategists will follow up within one business day.
              </p>
              <div className="mt-6 space-y-4">
                <label className="block text-sm font-medium text-white/80">
                  Name
                  <input
                    required
                    type="text"
                    placeholder="Jordan Mitchell"
                    className="mt-2 w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                  />
                </label>
                <label className="block text-sm font-medium text-white/80">
                  Work Email
                  <input
                    required
                    type="email"
                    placeholder="you@nexaurro.com"
                    className="mt-2 w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                  />
                </label>
                <label className="block text-sm font-medium text-white/80">
                  Priority Focus
                  <select
                    required
                    className="mt-2 w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                    defaultValue=""
                  >
                    <option value="" disabled className="text-slate-950">
                      Select one
                    </option>
                    <option className="text-slate-950">Digital Marketing Acceleration</option>
                    <option className="text-slate-950">Web Platform Transformation</option>
                    <option className="text-slate-950">Experience Design Partnership</option>
                    <option className="text-slate-950">Revenue Operations Alignment</option>
                  </select>
                </label>
                <label className="block text-sm font-medium text-white/80">
                  Project Context
                  <textarea
                    rows={4}
                    placeholder="What outcome are you aiming for this quarter?"
                    className="mt-2 w-full rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-purple-500 via-fuchsia-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/40 transition hover:scale-[1.01]"
              >
                Schedule Strategy Call
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-base text-white">
                  →
                </span>
              </button>
              <p className="mt-4 text-xs text-white/70">
                By submitting this form, you agree to Nexaurro&apos;s privacy policy and to receive
                curated insights. You can unsubscribe anytime.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-white/60 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <p className="text-base font-semibold text-white">Nexaurro</p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/40">
              Digital marketing · Web platforms · Experience design · Business acceleration
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#approach" className="transition hover:text-white">
              Approach
            </a>
            <a href="#impact" className="transition hover:text-white">
              Impact
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Nexaurro. Crafted with intent on every pixel.
          </p>
        </div>
      </footer>
    </div>
  );
}
