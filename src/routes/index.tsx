import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pb-24 pt-16 sm:pb-32 sm:pt-24 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_60%,rgba(99,102,241,0.08),transparent)] dark:bg-[radial-gradient(45%_40%_at_50%_60%,rgba(99,102,241,0.12),transparent)]" />
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
            <span className="flex h-2 w-2 rounded-full bg-green-500" />
            Automated Grant Discovery for Public Service
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-white">
            Never miss a{" "}
            <span className="gradient-text">grant opportunity</span>{" "}
            again.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-gray-600 dark:text-gray-400">
            GrantStream continuously scans thousands of federal, state, and private grant sources — 
            matching every opportunity to your organization's profile. Discover, track, and apply 
            with confidence.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              href="/signup"
              className="rounded-lg bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Start free trial
            </a>
            <a
              href="#features"
              className="rounded-lg border border-gray-300 px-8 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              See features
            </a>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500 dark:text-gray-500">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              SOC 2 Ready
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              AES-256-GCM Encrypted
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Role-Based Access
            </span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-24 sm:py-32 lg:px-8">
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
            {features.map((feature) => (
              <div key={feature.name} className="rounded-xl border border-gray-200 p-6 transition-shadow hover:shadow-md dark:border-gray-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950">
                  {feature.icon}
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">{feature.name}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security Section */}
      <section className="border-t border-gray-200 px-6 py-24 sm:py-32 lg:px-8 dark:border-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">Trusted by public service</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Enterprise-grade security, built in.
            </p>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              Your data is your own. We never train AI models on your information, never share with third parties.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
            {trustItems.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-950">
                  <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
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
      <section id="pricing" className="border-t border-gray-200 bg-gray-50 px-6 py-24 sm:py-32 lg:px-8 dark:border-gray-800 dark:bg-gray-950/50">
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
                className={`rounded-2xl border p-8 ${
                  tier.featured
                    ? "border-indigo-600 bg-white shadow-xl ring-1 ring-indigo-600 dark:bg-gray-900"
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
                      <svg className="h-4 w-4 shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                      ? "bg-indigo-600 text-white hover:bg-indigo-500"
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

      {/* CTA Section */}
      <section className="px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Ready to transform your grant strategy?
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Join thousands of public service organizations already using GrantStream.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
          >
            Get started free
          </a>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    name: "Grant Discovery",
    description: "Continuous scanning of grants.gov, state programs, and private foundations. New opportunities delivered daily.",
    icon: <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  },
  {
    name: "Eligibility Matching",
    description: "AI-powered matching against your organization's profile, history, and funding priorities.",
    icon: <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  {
    name: "Application Tracker",
    description: "Track deadlines, status, and requirements across all your active applications in one place.",
    icon: <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
  },
  {
    name: "Priority Ranking",
    description: "Grants ranked by fit score and award size so you focus on the best opportunities first.",
    icon: <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>,
  },
  {
    name: "Knows Your Business",
    description: "Your org profile, past applications, and funding strategy are saved — no re-entering data.",
    icon: <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  },
  {
    name: "New Opportunity Alerts",
    description: "Weekly email digests and real-time alerts when new grants match your criteria.",
    icon: <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  },
];

const trustItems = [
  {
    title: "Encrypted at Rest",
    description: "All sensitive data encrypted with AES-256-GCM. Your org profiles, applications, and strategy data are never stored in plaintext.",
  },
  {
    title: "Encrypted in Transit",
    description: "TLS 1.3 for all connections. Every API call and page load is fully encrypted end-to-end.",
  },
  {
    title: "Role-Based Access Controls",
    description: "Granular permissions for admin, member, and viewer roles. Audit logs track every access.",
  },
  {
    title: "No AI Training on Your Data",
    description: "We never use your organization's data to train AI models. Your information stays yours — period.",
  },
  {
    title: "SOC 2 Type II Ready",
    description: "Security controls designed for SOC 2 compliance. Independent audit in progress.",
  },
  {
    title: "FedRAMP Ready",
    description: "Architecture designed to meet FedRAMP moderate impact level requirements for federal grant systems.",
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