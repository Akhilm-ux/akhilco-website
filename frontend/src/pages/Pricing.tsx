import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Info } from "lucide-react";
import { Reveal, Tag, SectionTitle, btnGhostDark, btnPrimary } from "../components/anim";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { COMPARISON, PLANS, PRICING_DISCLAIMER, whatsappLink } from "../content/site";

export default function Pricing() {
  return (
        <>
            <SEO title="Website Design Packages & Pricing from ₹2,999 | Akhil & Co." description="Compare website design packages from ₹2,999, ₹9,999, ₹19,999 and ₹34,999. Choose a website package from Akhil & Co. or request a custom quote." path="/pricing" keywords="website design price India, website development packages, affordable website design, business website cost, website package ₹2999" />
      <section className="page-head bg-ink">
        <div className="shell">
          <Reveal>
            <Tag>Pricing</Tag>
            <h1 className="h-page mt-4 text-bone">
              Simple, honest pricing<span className="text-signal">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/60 lg:text-[15px]">
              Five packages in Indian Rupees – pick a starting point and we tailor the rest to your
              project.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-bone text-ink">
        <div className="shell">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  data-testid={`pricing-card-${plan.id}`}
                  className={`relative flex flex-col rounded-xl p-5 lg:p-6 ${
                    plan.popular
                      ? "border border-signal bg-ink text-bone shadow-xl shadow-signal/10"
                      : "border border-ink/12 bg-white"
                  }`}
                >
                  {plan.popular && (
                    <span
                      data-testid="pricing-badge-popular"
                      className="absolute -top-2.5 left-5 rounded-full bg-signal px-3 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white lg:left-6"
                    >
                      Most Popular
                    </span>
                  )}
                  <p className={`label ${plan.popular ? "text-signal" : "text-ink/40"}`}>Plan {plan.num}</p>
                  <h2 className="mt-2.5 font-display text-base font-extrabold uppercase tracking-tight">
                    {plan.name}
                  </h2>
                  <p className="mt-3 font-display font-extrabold tracking-tight">
                    <span className={`block whitespace-nowrap leading-7 ${plan.price === "Custom Pricing" ? "text-[13px]" : "text-2xl"}`}>
                      {plan.price}
                    </span>
                    <span className={`mt-0.5 block font-sans text-[11px] font-medium ${plan.popular ? "text-bone/50" : "text-ink/45"}`}>
                      {plan.price === "Custom Pricing" ? "quoted per project" : "one-time"}
                    </span>
                  </p>
                  <p className={`mt-2.5 text-[13px] leading-relaxed xl:min-h-[4.9rem] ${plan.popular ? "text-bone/60" : "text-ink/60"}`}>
                    {plan.tagline}
                  </p>
                  <ul className={`mt-4 flex-1 space-y-2 border-t pt-4 ${plan.popular ? "border-white/10" : "border-ink/10"}`}>
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[13px] leading-snug">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/contact?package=${encodeURIComponent(plan.name)}`}
                    data-testid={`pricing-cta-${plan.id}`}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors duration-300 ${
                      plan.popular
                        ? "bg-signal text-white hover:bg-signal-hover"
                        : "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-bone"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
              <div className="hidden rounded-xl border border-dashed border-ink/15 lg:block xl:hidden">
                <div className="flex h-full flex-col items-start justify-end p-6">
                  <p className="font-display text-base font-extrabold uppercase tracking-tight text-ink/70">
                    Every package is a starting point.
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink/55">
                    Mix, match or go fully custom – the quotation follows your project, not the
                    other way round.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* COMPARISON TABLE */}
          <Reveal delay={0.08}>
            <div className="mt-16 lg:mt-20">
              <Tag tone="light">Compare packages</Tag>
              <SectionTitle tone="light">Detailed comparison</SectionTitle>
              <div
                data-testid="pricing-comparison-table"
                className="mt-8 overflow-x-auto rounded-xl border border-ink/12 bg-white"
              >
                <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-ink/10">
                      <th className="label px-4 py-3 font-medium text-ink/45">
                        Feature
                      </th>
                      {COMPARISON.columns.map((col, i) => (
                        <th
                          key={col}
                          className={`px-4 py-3 text-center font-display text-xs font-bold uppercase tracking-tight ${
                            i === 2 ? "bg-signal/5 text-ink" : "text-ink/80"
                          }`}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON.rows.map((row) => (
                      <tr key={row.label} className="border-b border-ink/[0.06] last:border-0">
                        <td className="px-4 py-2.5 text-[13px] font-medium text-ink/80">{row.label}</td>
                        {row.values.map((v, i) => (
                          <td
                            key={i}
                            className={`px-4 py-2.5 text-center text-[13px] ${i === 2 ? "bg-signal/5 font-medium text-ink" : "text-ink/65"} ${
                              v === "—" ? "text-ink/25" : ""
                            }`}
                          >
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-signal/30 bg-signal/5 p-4 lg:p-5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
              <p data-testid="pricing-disclaimer" className="text-[13px] leading-relaxed text-ink/75">
                {PRICING_DISCLAIMER}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink">
        <div className="shell text-center">
          <Reveal>
            <h2 className="h-section text-bone">
              Ready when you are<span className="text-signal">.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[13px] leading-relaxed text-bone/55 lg:text-sm">
              Pick a package or describe your project – we&apos;ll reply with a tailored quotation.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/contact" data-testid="pricing-cta-start" className={btnPrimary}>
                Start a Project
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={whatsappLink("Hello Akhil & Co.! I'd like a quotation for a website. Could you help me pick the right package?")}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="pricing-cta-whatsapp"
                className={btnGhostDark}
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Ask on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
