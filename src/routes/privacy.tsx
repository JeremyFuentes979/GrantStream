import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-[calc(100dvh-4rem)] px-6 py-16 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          Trust & Security
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          GrantStream is built with security and data confidentiality as foundational design principles.
        </p>

        <div className="mt-12 space-y-12">
          {/* Security Overview */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Security Architecture</h2>
            <div className="mt-4 space-y-4 text-gray-600 dark:text-gray-400">
              <p>
                GrantStream uses a zero-trust architecture. All sensitive data — organizational profiles, 
                past applications, financial details, and internal grant strategy — is encrypted at rest 
                using AES-256-GCM. All data in transit uses TLS 1.3.
              </p>
              <p>
                Access is controlled by role (admin, member, viewer) with granular permissions. 
                Every access is logged for audit purposes. We never share data with third parties 
                and never use your organization's data to train AI models.
              </p>
            </div>
          </section>

          {/* Data Protection */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Data Protection</h2>
            <div className="mt-4 space-y-4 text-gray-600 dark:text-gray-400">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Encryption at rest:</strong> AES-256-GCM encryption for all stored data</li>
                <li><strong>Encryption in transit:</strong> TLS 1.3 for all connections</li>
                <li><strong>Key management:</strong> Encryption keys are separate from data storage</li>
                <li><strong>No AI training:</strong> We never use customer data to train models</li>
                <li><strong>No third-party sharing:</strong> Your data stays yours</li>
              </ul>
            </div>
          </section>

          {/* Compliance */}
          <section id="compliance">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Compliance & Certifications</h2>
            <div className="mt-4 space-y-4 text-gray-600 dark:text-gray-400">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>SOC 2 Type II</strong> — Audit in progress. Controls designed to meet SOC 2 criteria for security, availability, and confidentiality.</li>
                <li><strong>FedRAMP Ready</strong> — Architecture designed to meet FedRAMP moderate impact level requirements.</li>
                <li><strong>Data Residency</strong> — US-based hosting with data stored in US regions.</li>
              </ul>
            </div>
          </section>

          {/* Privacy Policy */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Privacy Policy</h2>
            <div className="mt-4 space-y-4 text-sm text-gray-600 dark:text-gray-400">
              <p>
                <strong>Information We Collect.</strong> We collect only the information necessary to provide 
                our grant discovery service: organization name, contact details, organizational profile 
                (industry, size, location), and grant application history.
              </p>
              <p>
                <strong>How We Use Information.</strong> We use your information solely to match grant 
                opportunities to your organization, track applications, and send alerts. We do not sell, 
                share, or use your data for AI training.
              </p>
              <p>
                <strong>Data Retention.</strong> We retain your data for as long as your account is active. 
                Upon cancellation, all data is deleted within 30 days. Backups are purged within 90 days.
              </p>
              <p>
                <strong>Contact.</strong> For privacy inquiries, contact privacy@grantstream.dev.
              </p>
            </div>
          </section>

          {/* Security.txt equivalent */}
          <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-950">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Responsible Disclosure</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              If you discover a security vulnerability, please disclose it responsibly to 
              security@grantstream.dev. We aim to acknowledge reports within 24 hours and 
              resolve validated issues within 14 days.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}