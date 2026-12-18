import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, Code2, Gauge, Info, KeyRound, ShieldCheck, Terminal, Webhook } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Developers",
  description:
    "HireAI REST API and MCP server: Bearer-token API keys, 240+ endpoints, rate limits and a Model Context Protocol server for Claude and other AI agents. Included on every plan.",
};

const mcpUrl = "https://hiresolution.ai/api/v1/mcp";
const mcpSupportEmail = "support@rooman.net";

const overviewCards = [
  {
    id: "rest-api-card",
    href: "#rest-api",
    icon: Code2,
    bg: "bg-[#F9D460]",
    title: "REST API",
    badge: "240+ ENDPOINTS",
    description:
      "Programmatic access to jobs, candidates, interviews, assessments and 240+ other resources.",
    points: [
      "Same auth model on every endpoint",
      "RBAC and tenant scoping enforced server-side",
      "60 requests per minute per key on most endpoints",
    ],
  },
  {
    id: "mcp-server-card",
    href: "#mcp-server",
    icon: Terminal,
    bg: "bg-[#7DCA86]",
    title: "MCP Server",
    badge: "AI AGENTS",
    description:
      "Let Claude and any other MCP-aware agent drive HireAI through tool calls. Same API key, two transports.",
    points: [
      "Remote HTTP endpoint or local stdio",
      "~30 curated tools plus a hireai_request escape hatch",
      "Every tool call is audit-logged",
    ],
  },
  {
    id: "api-keys-card",
    href: "#api-keys",
    icon: KeyRound,
    bg: "bg-[#EB9288]",
    title: "API Keys & Access Control",
    badge: "SECURITY",
    description:
      "Super-admins mint keys at Admin → API Keys. Keys are shown once, argon2-hashed at rest and can be revoked instantly.",
    points: [
      "Optional IP allowlist and expiry on every key",
      "Instant revocation, no caching",
      "Audit-log entry on every use",
    ],
  },
  {
    id: "webhooks",
    href: undefined,
    icon: Webhook,
    bg: "bg-[#F4F6FA]",
    title: "Webhooks",
    badge: "EVENTS",
    description:
      "Receive notifications in your own systems when recruitment events happen, such as a completed interview or a ready evaluation.",
    points: [
      "Event notifications for interviews and evaluations",
      "Keep your ATS or HR system in step with HireAI",
      "Event list shared with your API documentation",
    ],
  },
];

const endpoints = [
  { method: "GET", path: "/api/v1/jobs", desc: "List job openings" },
  { method: "POST", path: "/api/v1/candidates", desc: "Create a candidate" },
  { method: "POST", path: "/api/v1/sessions/invite", desc: "Send an AI interview invite" },
  { method: "POST", path: "/api/v1/assessments/invite", desc: "Send an assessment invite" },
  { method: "GET", path: "/api/v1/sessions/:id/details", desc: "Retrieve a scored interview" },
  { method: "GET", path: "/api/v1/talent-match", desc: "Match candidates by domain or skill" },
  { method: "POST", path: "/api/v1/campaigns", desc: "Create email or WhatsApp outreach" },
];

const curlExample = `curl -H "Authorization: Bearer hai_live_xxxxxxxx..." \\
  https://hiresolution.ai/api/v1/candidates`;

const remoteConfig = `{
  "mcpServers": {
    "hireai": {
      "transport": {
        "type": "http",
        "url": "${mcpUrl}",
        "headers": {
          "Authorization": "Bearer hai_live_xxxxxxxxxxxxxxxx"
        }
      }
    }
  }
}`;

const localInstall = `pip install -e mcp-server/`;

const localConfig = `# claude_desktop_config.json
{
  "mcpServers": {
    "hireai": {
      "command": "hireai-mcp",
      "env": {
        "HIREAI_URL":     "https://hiresolution.ai",
        "HIREAI_API_KEY": "hai_live_xxxxxxxxxxxxxxxx"
      }
    }
  }
}`;

const examplePrompts = [
  "List the top 5 candidates for the Senior Backend role.",
  "Send a WhatsApp template invite to every shortlisted candidate.",
  "Generate an offer letter for candidate ID 42.",
  "Show me messaging-health stats for the last 7 days.",
];

const mcpSecurity = [
  "Every tool call is audit-logged with the key owner's email as the actor.",
  "RBAC and tenant scoping run on the underlying REST layer, so agents can't escape the key's permissions.",
  "Revoking a key from /app/api-keys takes effect on the next call (no caching).",
  "Optional IP allowlist and expiry on every key.",
  "Keys are argon2-hashed at rest, so even a database leak doesn't reveal raw tokens.",
];

function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <pre
      aria-label={label}
      className="mt-4 overflow-x-auto rounded-2xl bg-[#1A1C1E] p-5 text-xs leading-relaxed text-white sm:text-sm"
    >
      <code>{code}</code>
    </pre>
  );
}

function InlineCode({ children }: { children: ReactNode }) {
  return <code className="rounded bg-[#F4F6FA] px-1.5 py-0.5 text-[0.85em] text-[#1A1C1E]">{children}</code>;
}

function SectionHeading({ eyebrow, prefix, highlight }: { eyebrow: string; prefix: string; highlight: string }) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display mt-3 text-3xl text-[#1A1C1E] sm:text-4xl">
        {prefix} <span className="text-[#F49426]">{highlight}</span>
      </h2>
    </>
  );
}

export default function DevelopersPage() {
  return (
    <>
      <PageHeader
        eyebrow="DEVELOPERS"
        titlePrefix="BUILD WITH THE"
        titleHighlight="HIREAI"
        titleSuffix="PLATFORM."
        description="HireAI exposes a REST API and an MCP server for programmatic access to jobs, candidates, interviews, assessments and 240+ other resources. API and MCP are included on every plan."
        breadcrumbLabel="Developers"
        actions={
          <>
            {siteConfig.routes.developerPortal && (
              <ActionLink href={siteConfig.routes.developerPortal} external variant="primary">
                <span>Open API documentation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            )}
            <ActionLink href="/contact?intent=api" variant={siteConfig.routes.developerPortal ? "secondary" : "primary"}>
              <span>Request API documentation &amp; access</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          </>
        }
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-[1160px] space-y-8">
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-[#E4E4E4] bg-[#F4F6FA] p-4 text-xs sm:text-sm text-[#444748]"
          >
            <Info className="h-4 w-4 shrink-0 text-[#272B69] mt-0.5" aria-hidden="true" />
            <p>
              <strong>API + MCP are included on every plan.</strong> Contact{" "}
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="font-semibold text-[#272B69] underline underline-offset-4"
              >
                {siteConfig.brand.contactEmail}
              </a>{" "}
              for Enterprise quotas or custom integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {overviewCards.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-28 rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-8 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${item.bg} text-[#1A1C1E]`}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#8A8B8C]">
                      {item.badge}
                    </span>
                  </div>

                  <h2 className="mt-6 text-xl font-bold text-[#1A1C1E]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#444748] leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#E4E4E4] space-y-2 text-xs sm:text-sm text-[#444748]">
                    {item.points.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>

                  {item.href && (
                    <a
                      href={item.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#272B69] underline-offset-4 hover:underline"
                    >
                      Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Authentication / API keys */}
      <section id="api-keys" className="scroll-mt-28 px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-[1160px] rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-10">
          <SectionHeading eyebrow="Authentication" prefix="API" highlight="KEYS." />
          <div className="mt-5 max-w-[75ch] space-y-4 text-base leading-relaxed text-[#444748]">
            <p>
              Every API request needs a Bearer token in the <InlineCode>Authorization</InlineCode> header. As a
              super-admin, mint one at <strong className="text-[#1A1C1E]">Admin → API Keys</strong> in the dashboard.
            </p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>
                The raw key is shown <strong className="text-[#1A1C1E]">once</strong> on creation (format:{" "}
                <InlineCode>hai_live_…</InlineCode>). Copy it and store it in a password manager.
              </li>
              <li>Keys are argon2-hashed at rest.</li>
              <li>Optional IP allowlists and expiry on every key.</li>
              <li>Keys can be revoked instantly.</li>
              <li>Every use of a key is recorded in the audit log.</li>
            </ul>
          </div>
          <CodeBlock code={curlExample} label="Example authenticated request with curl" />
        </div>
      </section>

      {/* REST API */}
      <section id="rest-api" className="scroll-mt-28 px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto grid max-w-[1160px] gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-10">
            <SectionHeading eyebrow="REST API" prefix="KEY" highlight="ENDPOINTS." />
            <ul className="mt-6 divide-y divide-[#E4E4E4] border-y border-[#E4E4E4]">
              {endpoints.map((ep) => (
                <li key={`${ep.method} ${ep.path}`} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-4">
                  <code className="shrink-0 text-xs sm:text-sm text-[#1A1C1E]">
                    <span className={`mr-2 inline-block w-12 font-bold ${ep.method === "GET" ? "text-[#272B69]" : "text-[#F49426]"}`}>
                      {ep.method}
                    </span>
                    {ep.path}
                  </code>
                  <span className="text-sm text-[#444748] sm:ml-auto sm:text-right">{ep.desc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#444748]">
              The full surface is <strong className="text-[#1A1C1E]">240+ endpoints</strong>. The same auth model applies
              to every one: pass your Bearer token, and RBAC and tenant scoping are enforced server-side.
            </p>
          </div>

          <aside
            id="rate-limits"
            className="scroll-mt-28 rounded-[30px] border border-[#E4E4E4] bg-[#F4F6FA] p-7 sm:p-8"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F9D460] text-[#1A1C1E]" aria-hidden="true">
              <Gauge className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#1A1C1E]">Rate limits</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#444748]">
              <li>• 60 requests per minute per key on most endpoints.</li>
              <li>• AI-backed routes (scoring, generation) have tighter caps.</li>
              <li>
                • Hitting a limit returns <InlineCode>429</InlineCode> with a <InlineCode>Retry-After</InlineCode> header.
              </li>
              <li>• Higher quotas are available on Enterprise. Contact us to discuss.</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* MCP server */}
      <section id="mcp-server" className="scroll-mt-28 px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-[1160px] space-y-6">
          <div className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-10">
            <SectionHeading eyebrow="MCP server" prefix="LET AGENTS DRIVE" highlight="HIREAI." />
            <div className="mt-5 max-w-[75ch] space-y-4 text-base leading-relaxed text-[#444748]">
              <p>
                The Model Context Protocol (MCP) is an open standard for connecting AI agents to tools and data. The HireAI
                MCP server exposes our 240+ REST endpoints as MCP tools, so Claude (Desktop, Code, web) and any other
                MCP-aware agent can list candidates, send WhatsApps, schedule interviews, generate offers and score
                assessments through natural-language tool calls. Same API key, two transports.
              </p>
            </div>

            <ol className="mt-8 grid gap-6 lg:grid-cols-3">
              <li className="rounded-[24px] border border-[#E4E4E4] p-6">
                <p className="font-display text-3xl text-[#F49426]">1</p>
                <h3 className="mt-2 text-lg font-bold text-[#1A1C1E]">Mint an API key</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#444748]">
                  Sign in as super-admin and open <strong className="text-[#1A1C1E]">Admin → API Keys</strong>. Click{" "}
                  <strong className="text-[#1A1C1E]">New API Key</strong>, tick{" "}
                  <strong className="text-[#1A1C1E]">Super-admin (full access)</strong> if the agent needs full
                  permissions, choose an expiry (default 90 days) and create. Copy the <InlineCode>hai_live_…</InlineCode>{" "}
                  value: it is shown once.
                </p>
              </li>
              <li className="rounded-[24px] border border-[#E4E4E4] p-6">
                <p className="font-display text-3xl text-[#F49426]">2</p>
                <h3 className="mt-2 text-lg font-bold text-[#1A1C1E]">Pick a transport</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#444748]">
                  Use the remote HTTP endpoint (recommended for Claude.ai web and Claude Desktop) or run the local stdio
                  server (for Claude Code and advanced set-ups). Both are shown below.
                </p>
              </li>
              <li className="rounded-[24px] border border-[#E4E4E4] p-6">
                <p className="font-display text-3xl text-[#F49426]">3</p>
                <h3 className="mt-2 text-lg font-bold text-[#1A1C1E]">Restart and try it</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#444748]">
                  After saving the config, restart Claude Desktop or Claude Code. HireAI tools appear under the wrench
                  icon.
                </p>
              </li>
            </ol>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A8B8C]">Option A · Recommended</p>
              <h3 className="mt-2 text-xl font-bold text-[#1A1C1E]">Remote HTTP</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#444748]">
                A single HTTPS endpoint at <InlineCode>{mcpUrl}</InlineCode> speaking Streamable-HTTP / JSON-RPC 2.0.
                Nothing to install locally: point your client at the URL and pass the key.
              </p>
              <CodeBlock code={remoteConfig} label="Remote HTTP MCP client configuration" />
            </article>

            <article className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A8B8C]">Option B · Advanced</p>
              <h3 className="mt-2 text-xl font-bold text-[#1A1C1E]">Local stdio</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#444748]">
                Clone the repo, install the local server and point Claude at the binary. Useful when you want to run the
                bridge inside your own network or talk to a self-hosted HireAI.
              </p>
              <CodeBlock code={localInstall} label="Install the local MCP server" />
              <CodeBlock code={localConfig} label="Local stdio MCP client configuration" />
            </article>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-8">
              <h3 className="text-xl font-bold text-[#1A1C1E]">Try prompts like</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#444748]">
                {examplePrompts.map((p) => (
                  <li key={p}>“{p}”</li>
                ))}
              </ul>
            </article>

            <article className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-8">
              <h3 className="text-xl font-bold text-[#1A1C1E]">Tool catalogue</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#444748]">
                ~30 curated tools (list, create, invite and score for the most common surfaces) plus a{" "}
                <InlineCode>hireai_request</InlineCode> escape hatch that proxies to <em>any</em> REST endpoint, so even
                brand-new routes are usable without re-publishing the MCP server.
              </p>
            </article>

            <article className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#F49426]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#1A1C1E]">Security</h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#444748]">
                {mcpSecurity.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </article>
          </div>

          <p className="text-sm text-[#444748]">
            Need help with MCP? Email{" "}
            <a href={`mailto:${mcpSupportEmail}`} className="font-semibold text-[#272B69] underline underline-offset-4">
              {mcpSupportEmail}
            </a>{" "}
            or check the README in <InlineCode>mcp-server/</InlineCode> for troubleshooting (port conflicts, certificate
            issues on corporate proxies, custom HireAI URLs).
          </p>
        </div>
      </section>

      {/* Get access */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start gap-5 rounded-[30px] bg-[#272B69] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="text-2xl font-bold">Get API access</h2>
            <p className="mt-2 max-w-[60ch] text-sm sm:text-base text-white/80">
              API + MCP are included on every plan. Contact {siteConfig.brand.contactEmail} for Enterprise quotas or
              custom integrations.
            </p>
          </div>
          <ActionLink href="/contact?intent=api" variant="primary">
            <span>Request API access</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </section>
    </>
  );
}
