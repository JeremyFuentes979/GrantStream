import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-[calc(100dvh-4rem)]">
      {/* Hero */}
      <section className="px-6 pt-16 pb-8 sm:pt-24 sm:pb-12 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Start free. Upgrade when you need more. No hidden fees or surprise charges.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 pb-24 sm:pb-32 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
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

      {/* FAQ */}
      <section className="border-t border-gray-200 px-6 py-16 sm:py-24 lg:px-8 dark:border-gray-800">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">Frequently asked questions</h2>
          <div className="mt-12 space-y-8">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const pricingTiers = [
  {
    name: "Starter",
    description: "For small teams getting started.",
    price: 0,
    features: [
      "Up to 50 tracked opportunities",
      "1 user",
      "Basic eligibility matching",
      "Weekly email alerts",
    ],
    cta: "Start free",
    ctaLink: "/signup",
    featured: false,
  },
  {
    name: "Professional",
    description: "For growing organizations.",
    price: 99,
    features: [
      "Unlimited tracking",
      "Multi-user (up to 10)",
      "Role-based access controls",
      "Priority alerts & matching",
      "Application tracker",
    ],
    cta: "Start trial",
    ctaLink: "/signup",
    featured: true,
  },
  {
    name: "Enterprise",
    description: "For large agencies and districts.",
    price: 299,
    features: [
      "Everything in Professional",
      "SSO/SAML",
      "Audit logs",
      "Dedicated infrastructure",
      "Custom grant-source integrations",
      "White-label reports",
    ],
    cta: "Contact sales",
    ctaLink: "/signup",
    featured: false,
  },
];

const faqs = [
  {
    q: "Can I upgrade from Starter to Professional at any time?",
    a: "Yes. You can upgrade at any time. Your billing prorates for the remainder of the month.",
  },
  {
    q: "Is my data secure?",
    a: "Absolutely. All data is encrypted at rest with AES-256-GCM and in transit with TLS 1.3. We never share your data with third parties or use it for AI training.",
  },
  {
    q: "What grant sources do you scan?",
    a: "We scan grants.gov, all 50 state grant portals, and thousands of private foundation opportunities. Enterprise plans can add custom sources.",
  },
  {
    q: "Do you offer discounts for nonprofits?",
    a: "Yes. We offer discounted pricing for 501(c)(3) organizations. Contact our sales team for details.",
  },
];