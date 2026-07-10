import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/security")({
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <div className="min-h-[calc(100dvh-4rem)]">
      {/* Hero */}
      <section className="px-6 pt-16 pb-8 sm:pt-24 sm:pb-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Enterprise-Grade Security
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Security & Compliance
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            GrantStream is built on a zero-trust architecture where security and data confidentiality 
            are foundational design principles — not afterthoughts. Every layer of our platform is 
            designed to protect your organization's sensitive data.
          </p>
        </div>
      </section>

      {/* Encryption Section */}
      <section className="border-t border-gray-200 px-6 py-16 sm:py-20 lg:px-8 dark:border-gray-800">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Encryption Architecture</h2>
          <div className="mt-8 space-y-8">
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950">
                  <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Encryption at Rest</h3>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400">AES-256-GCM</p>
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <p>
                  All sensitive data stored in GrantStream is encrypted using <strong>AES-256-GCM</strong> 
                  (Advanced Encryption Standard with 256-bit keys in Galois/Counter Mode). This includes:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Organizational profiles and financial details</li>
                  <li>Past grant applications and strategy data</li>
                  <li>Funding priorities and internal notes</li>
                  <li>User credentials (hashed with PBKDF2 + SHA-256, 100,000 iterations)</li>
                </ul>
                <p>
                  Each encryption operation uses a <strong>unique random Initialization Vector (IV)</strong> 
                  to ensure that identical plaintext produces different ciphertext. Encryption keys are 
                  derived from a master secret that is stored separately from the data storage layer.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950">
                  <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Encryption in Transit</h3>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400">TLS 1.3</p>
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <p>
                  All data transmitted between your browser and GrantStream servers is encrypted using 
                  <strong>TLS 1.3</strong> — the latest and most secure version of the TLS protocol. This ensures:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>All HTTP traffic is fully encrypted end-to-end</li>
                  <li>API calls and webhook payloads are protected</li>
                  <li>Perfect Forward Secrecy using ephemeral key exchange</li>
                  <li>1-RTT handshake for low-latency connections</li>
                </ul>
                <p>
                  We maintain an <strong>A+ TLS rating</strong> and disable all deprecated protocols 
                  (TLS 1.0, 1.1) and weak cipher suites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Access Controls Section */}
      <section className="border-t border-gray-200 px-6 py-16 sm:py-20 lg:px-8 dark:border-gray-800">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Access Controls</h2>
          <div className="mt-8 space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Role-Based Access Control (RBAC)</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                GrantStream implements granular role-based access controls with three built-in roles:
              </p>
              <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                      <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Capability</th>
                      <th className="px-4 py-3 text-center font-semibold text-indigo-600 dark:text-indigo-400">Admin</th>
                      <th className="px-4 py-3 text-center font-semibold text-gray-900 dark:text-white">Member</th>
                      <th className="px-4 py-3 text-center font-semibold text-gray-900 dark:text-white">Viewer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {[
                      ["View grants", "✓", "✓", "✓"],
                      ["Apply to grants", "✓", "✓", "—"],
                      ["Edit org profile", "✓", "✓", "—"],
                      ["Manage users", "✓", "—", "—"],
                      ["View audit logs", "✓", "—", "—"],
                      ["Billing & plan", "✓", "—", "—"],
                    ].map(([cap, admin, member, viewer]) => (
                      <tr key={cap} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="px-4 py-2.5 text-gray-700 dark:text-gray-300">{cap}</td>
                        <td className={`px-4 py-2.5 text-center ${admin === "✓" ? "text-green-600" : "text-gray-400"}`}>{admin}</td>
                        <td className={`px-4 py-2.5 text-center ${member === "✓" ? "text-green-600" : "text-gray-400"}`}>{member}</td>
                        <td className={`px-4 py-2.5 text-center ${viewer === "✓" ? "text-green-600" : "text-gray-400"}`}>{viewer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Session Management</h3>
              <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>Sessions are managed via <strong>httpOnly, Secure, SameSite=Lax cookies</strong></li>
                <li>Session tokens are encrypted with AES-256-GCM before being sent to the client</li>
                <li>Sessions expire after <strong>7 days</strong> of inactivity</li>
                <li>Users can revoke all active sessions from their profile settings</li>
                <li>Multi-factor authentication is available for Enterprise plans</li>
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Audit Logging</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Enterprise plans include comprehensive audit logging that tracks:
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>All user authentication events (login, logout, failed attempts)</li>
                <li>All data access and modification events</li>
                <li>Role and permission changes</li>
                <li>Grant application submissions and status changes</li>
                <li>API key usage and session activity</li>
              </ul>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Logs are immutable and retained for a minimum of 12 months.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Privacy Section */}
      <section className="border-t border-gray-200 bg-gray-50 px-6 py-16 sm:py-20 lg:px-8 dark:border-gray-800 dark:bg-gray-950/50">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Data Privacy & Protection</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-950">
                <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">No AI Training on Your Data</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                We <strong>never</strong> use your organization's data, grant history, or application 
                content to train AI models or machine learning systems. Your data is used exclusively 
                to provide you with grant matching and tracking services.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-950">
                <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">No Third-Party Sharing</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                We <strong>never</strong> sell, rent, or share your organization's data with third parties. 
                Your data stays yours — period. We do not embed third-party tracking, analytics, or 
                advertising services that process your data.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-950">
                <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">Data Residency</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                All GrantStream data is stored exclusively in <strong>US-based data centers</strong>. 
                We do not transfer data across international borders. Enterprise plans can specify 
                preferred regions and dedicated infrastructure.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-950">
                <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">Data Deletion Policy</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Upon account cancellation, all your data is <strong>permanently deleted within 30 days</strong>. 
                Backup archives are purged within 90 days. You can request an immediate deletion at any time 
                by contacting our privacy team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Roadmap Section */}
      <section className="border-t border-gray-200 px-6 py-16 sm:py-20 lg:px-8 dark:border-gray-800">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Compliance Roadmap</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            GrantStream is designed for public sector compliance from day one. Here's our certification roadmap.
          </p>
          <div className="mt-8 space-y-6">
            {[
              {
                name: "SOC 2 Type II",
                status: "In Progress",
                statusColor: "text-amber-600 bg-amber-50 dark:text-amber-300 dark:bg-amber-950",
                description: "Our security controls, policies, and procedures are designed to meet the AICPA's SOC 2 criteria for Security, Availability, and Confidentiality. We are currently working with a licensed CPA firm to complete the Type II audit, which evaluates the operational effectiveness of our controls over a minimum 6-month period.",
                eta: "Q3 2026",
              },
              {
                name: "FedRAMP Ready",
                status: "Architecture Complete",
                statusColor: "text-green-600 bg-green-50 dark:text-green-300 dark:bg-green-950",
                description: "Our platform architecture is designed to meet FedRAMP Moderate impact level requirements. This includes continuous monitoring, incident response, access control, and system integrity controls aligned with NIST SP 800-53 rev 5.",
                eta: "Q4 2026",
              },
              {
                name: "FedRAMP Authorized",
                status: "Planned",
                statusColor: "text-gray-600 bg-gray-50 dark:text-gray-300 dark:bg-gray-800",
                description: "After achieving FedRAMP Ready designation, we will pursue full FedRAMP Authorization through the Joint Authorization Board (JAB) process. This provides federal agencies with a standardized approach to security assessment and monitoring.",
                eta: "H1 2027",
              },
              {
                name: "StateRAMP",
                status: "Planned",
                statusColor: "text-gray-600 bg-gray-50 dark:text-gray-300 dark:bg-gray-800",
                description: "Following FedRAMP authorization, we will pursue StateRAMP certification to streamline procurement for state and local government entities.",
                eta: "H2 2027",
              },
            ].map((cert) => (
              <div key={cert.name} className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{cert.name}</h3>
                    <span className={`mt-1 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cert.statusColor}`}>
                      {cert.status}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-500">ETA: {cert.eta}</span>
                </div>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Diagram Section */}
      <section className="border-t border-gray-200 bg-gray-50 px-6 py-16 sm:py-20 lg:px-8 dark:border-gray-800 dark:bg-gray-950/50">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Security Architecture Overview</h2>
          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">1</div>
                <div>
                  <strong className="text-gray-900 dark:text-white">Client Browser</strong>
                  <p>TLS 1.3 encrypted connection. No data stored client-side except encrypted session cookie.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">2</div>
                <div>
                  <strong className="text-gray-900 dark:text-white">Application Layer</strong>
                  <p>Server-side rendering. All DB queries execute on server. No database credentials exposed to client.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">3</div>
                <div>
                  <strong className="text-gray-900 dark:text-white">Encryption Layer</strong>
                  <p>AES-256-GCM encrypts sensitive fields before storage. Encryption keys derived from server-side secret.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">4</div>
                <div>
                  <strong className="text-gray-900 dark:text-white">Data Storage</strong>
                  <p>Encrypted at rest. No plaintext sensitive data ever written to disk. US-based data centers only.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclosure Section */}
      <section className="border-t border-gray-200 px-6 py-16 sm:py-20 lg:px-8 dark:border-gray-800">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Responsible Disclosure</h2>
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              If you discover a security vulnerability in GrantStream, we encourage you to report it responsibly:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><strong>Email:</strong> <a href="mailto:security@grantstream.dev" className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">security@grantstream.dev</a></li>
              <li><strong>Response time:</strong> We acknowledge reports within 24 hours</li>
              <li><strong>Resolution:</strong> Validated issues are resolved within 14 days</li>
              <li><strong>Safe harbor:</strong> We won't pursue legal action for vulnerabilities reported in good faith</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}