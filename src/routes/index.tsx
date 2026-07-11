import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh">
      {/* Hero Section — warmer, empathetic */}
      <section className="relative overflow-hidden px-6 pb-24 pt-16 sm:pb-32 sm:pt-24 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_60%,rgba(251,191,36,0.08),transparent)] dark:bg-[radial-gradient(45%_40%_at_50%_60%,rgba(251,191,36,0.10),transparent)]" />
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(35%_30%_at_20%_80%,rgba(99,102,241,0.04),transparent)]" />
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-sm font-medium text-amber-700 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300">
            <span className="text-lg">🙌</span>
            We're here to help you find funding
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-white">
            You show up for{" "}
            <span className="gradient-text-warm">your community</span>
            .<br />
            <span className="text-gray-700 dark:text-gray-300">We'll find the funding.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-gray-600 dark:text-gray-400">
            GrantStream scans thousands of federal, state, and foundation grants every day — 
            matching each one to your organization's unique needs. Less searching, more applying.
          </p>

          {/* Pull quote */}
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-amber-100 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/30">
            <svg className="float h-8 w-8 text-amber-400/60" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-sm italic leading-relaxed text-gray-700 dark:text-gray-300">
              "Before GrantStream, we were lucky to find 3–4 relevant grants a year. 
              Last quarter we found 12. It's like having a grants researcher on the team."
            </p>
            <p className="mt-2 text-xs font-medium text-amber-700 dark:text-amber-400">
              — Parks & Rec Director, Oregon
            </p>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              href="/signup"
              className="rounded-lg bg-amber-500 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-amber-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              Start free — no credit card
            </a>
            <a
              href="#how-it-works"
              className="rounded-lg border border-gray-300 px-8 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* Impact Stats Band */}
      <section className="border-y border-amber-100 bg-amber-50/40 px-6 py-12 dark:border-amber-900/30 dark:bg-amber-950/20">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {[
              { value: "12,000+", label: "grants scanned daily", icon: "🔍" },
              { value: "11", label: "federal, state & foundation sources", icon: "🌐" },
              { value: "92%", label: "average match accuracy", icon: "🎯" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <span className="text-2xl mb-1">{stat.icon}</span>
                <span className="text-3xl font-bold text-amber-600 dark:text-amber-400">{stat.value}</span>
                <span className="mt-1 text-sm text-gray-600 dark:text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section — NEW */}
      <section id="how-it-works" className="px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold text-amber-600 dark:text-amber-400">How it works</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Three simple steps to more funding
            </p>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              No complicated setup. No training required. Just better grants, delivered.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-12 sm:grid-cols-3">
            {[
              {
                step: 1,
                title: "Tell us about your org",
                description: "Set up your profile once — industry, location, funding priorities. We'll handle the rest.",
                icon: "📋",
              },
              {
                step: 2,
                title: "We scan everything",
                description: "Federal grants, state programs, private foundations. We check every source, every day.",
                icon: "🛰️",
              },
              {
                step: 3,
                title: "See what fits",
                description: "Grants ranked by relevance with deadlines front and center. Apply with confidence.",
                icon: "✨",
              },
            ].map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center reveal">
                <div className="step-number">{step.step}</div>
                <span className="mt-4 text-3xl">{step.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section — warmer cards */}
      <section id="features" className="warm-gradient px-6 py-24 sm:py-32 lg:px-8 dark:warm-gradient-dark">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">Everything you need</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Grant discovery, automated.
            </p>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              From discovery to submission — one platform for the entire grant lifecycle.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={feature.name}
                className={`card-hover rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 reveal ${i < 3 ? `reveal-delay-${i + 1}` : ""}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950">
                  {feature.icon}
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">{feature.name}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section — NEW */}
      <section className="px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold text-amber-600 dark:text-amber-400">Trusted by public servants</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Real people, real results
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-amber-100 bg-amber-50/40 p-6 dark:border-amber-900/30 dark:bg-amber-950/20">
                <svg className="h-8 w-8 text-amber-300/60" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="mt-3 text-sm italic leading-relaxed text-gray-700 dark:text-gray-300">
                  "{t.quote}"
                </p>
                <div className="mt-4 border-t border-amber-200/60 pt-4 dark:border-amber-800/40">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security Section — warmer tone */}
      <section className="warm-gradient border-t border-amber-100 px-6 py-24 sm:py-32 lg:px-8 dark:warm-gradient-dark dark:border-amber-900/30">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold text-amber-600 dark:text-amber-400">You can trust us</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Your data is protected like it's our own.
            </p>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              We never sell your data, never train AI on your information, and never share with third parties. 
              Your grants are yours.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
            {trustItems.map((item) => (
              <div key={item.title} className="flex gap-4 rounded-xl border border-amber-100 bg-white/80 p-5 dark:border-amber-900/30 dark:bg-gray-900/80">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950">
                  <span className="text-lg">{item.icon}</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t border-gray-200 px-6 py-24 sm:py-32 lg:px-8 dark:border-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">Simple pricing</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Plans for every organization.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-8 card-hover ${
                  tier.featured
                    ? "border-amber-500 bg-white shadow-xl ring-1 ring-amber-500 dark:bg-gray-900"
                    : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{tier.name}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{tier.description}</p>
                <p className="mt-6">
                  <span className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">${tier.price}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">/month</span>
                </p>
                <ul className="mt-8 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <svg className="h-4 w-4 shrink-0 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={tier.ctaLink}
                  className={`mt-8 block rounded-lg px-6 py-3 text-center text-sm font-semibold transition-colors ${
                    tier.featured
                      ? "bg-amber-500 text-white hover:bg-amber-400"
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section — warm */}
      <section className="warm-gradient px-6 py-24 sm:py-32 lg:px-8 dark:warm-gradient-dark">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Ready to find the grants your community needs?
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Join thousands of public service organizations already using GrantStream.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-amber-500 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-amber-400 transition-colors"
          >
            Start free — no credit card needed
          </a>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-500">
            Free tier includes 50 tracked opportunities. No time limit.
          </p>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    name: "Grant Discovery",
    description: "Continuous scanning of grants.gov, state programs, and private foundations. New opportunities delivered daily.",
    icon: <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  },
  {
    name: "Eligibility Matching",
    description: "Smart matching against your organization's profile, history, and funding priorities.",
    icon: <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  {
    name: "Application Tracker",
    description: "Track deadlines, status, and requirements across all your active applications in one place.",
    icon: <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
  },
  {
    name: "Priority Ranking",
    description: "Grants ranked by fit score and award size so you focus on the best opportunities first.",
    icon: <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>,
  },
  {
    name: "Knows Your Business",
    description: "Your org profile, past applications, and funding strategy are saved — no re-entering data.",
    icon: <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  },
  {
    name: "New Opportunity Alerts",
    description: "Weekly email digests and real-time alerts when new grants match your criteria.",
    icon: <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  },
];

const testimonials = [
  {
    quote: "Before GrantStream, we were lucky to find 3–4 relevant grants a year. Last quarter we found 12. It's like having a grants researcher on the team.",
    name: "Marcus Chen",
    role: "Parks & Rec Director, Oregon",
  },
  {
    quote: "We're a small district with no grants office. GrantStream does the searching for us. I can't imagine going back to the old way.",
    name: "Sarah Torres",
    role: "School Superintendent, New Mexico",
  },
  {
    quote: "The matching is uncanny. It surfaces grants I would have never found on my own. We've already submitted three applications this month.",
    name: "James Whitfield",
    role: "Fire Chief, Vermont",
  },
];

const trustItems = [
  {
    title: "Encrypted at Rest",
    description: "AES-256-GCM encryption for all your data. Your org profiles, applications, and strategy are never stored in plaintext.",
    icon: "🔒",
  },
  {
    title: "No AI Training",
    description: "We never use your organization's data to train AI models. Your information stays yours — period.",
    icon: "🤝",
  },
  {
    title: "No Third-Party Sharing",
    description: "We never sell, rent, or share your data. No tracking scripts, no advertising, no data brokers.",
    icon: "🛡️",
  },
  {
    title: "You're in Control",
    description: "Role-based access lets you decide who sees what. Audit logs track every access. Enterprise-grade, human-friendly.",
    icon: "👤",
  },
  {
    title: "SOC 2 & FedRAMP Ready",
    description: "Security architecture designed for government-grade compliance. Independent audit in progress.",
    icon: "✅",
  },
  {
    title: "Data Residency",
    description: "US-based hosting. Your data stays in the United States. Delete it anytime — we'll purge it within 30 days.",
    icon: "📍",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    description: "For small teams getting started.",
    price: 0,
    features: ["Up to 50 tracked opportunities", "1 user", "Basic eligibility matching", "Weekly email alerts"],
    cta: "Start free",
    ctaLink: "/signup",
    featured: false,
  },
  {
    name: "Professional",
    description: "For growing organizations.",
    price: 99,
    features: ["Unlimited tracking", "Multi-user (up to 10)", "Role-based access controls", "Priority alerts & matching", "Application tracker"],
    cta: "Start trial",
    ctaLink: "/signup",
    featured: true,
  },
  {
    name: "Enterprise",
    description: "For large agencies and districts.",
    price: 299,
    features: ["Everything in Professional", "SSO/SAML", "Audit logs", "Dedicated infrastructure", "Custom grant-source integrations", "White-label reports"],
    cta: "Contact sales",
    ctaLink: "/signup",
    featured: false,
  },
];