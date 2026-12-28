import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, Tag, btnGhostDark } from "../components/anim";
import { SERVICES } from "../content/site";

export default function Services() {
    return (
        <>
            <SEO title="Website Design & Development Services | Akhil & Co." description="Business, restaurant, cafe, hotel, artist, singer and musician website design, landing pages and custom web development by Akhil & Co." path="/services" keywords="website design services, business website development, restaurant website, cafe website, hotel website, singer portfolio website, musician website, artist website" />
            <section className="page-head bg-ink">
                <div className="shell">
                    <Reveal>
                        <Tag>What we do</Tag>
                        <h1 className="h-page mt-4 text-bone">
                            Services<span className="text-signal">.</span>
                        </h1>
                        <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/60 lg:text-[15px]">
                            From a first single-page site to fully custom web development — every engagement is
                            designed, built and launched by the studio.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="section bg-ink !pt-0">
                <div className="shell">
                    <div className="border-t border-white/10">
                        {SERVICES.map((s, i) => (
                            <Reveal key={s.num} delay={i * 0.03}>
                                <div
                                    data-testid={`services-block-${s.num}`}
                                    className="group grid gap-x-10 gap-y-3 border-b border-white/10 py-6 transition-colors duration-300 hover:bg-white/[0.025] md:grid-cols-2 lg:py-8"
                                >
                                    <div className="flex items-baseline gap-5">
                                        <span className="w-6 shrink-0 font-mono text-[11px] text-signal">{s.num}</span>
                                        <h2 className="h-service text-bone transition-transform duration-500 group-hover:translate-x-1.5">
                                            {s.title}
                                        </h2>
                                    </div>
                                    <div className="pl-11 md:pl-0">
                                        <p className="max-w-md text-sm leading-relaxed text-bone/60 lg:text-[15px]">{s.desc}</p>
                                        <ul className="mt-3.5 flex flex-wrap gap-1.5">
                                            {s.points.map((pt) => (
                                                <li
                                                    key={pt}
                                                    className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/60"
                                                >
                                                    {pt}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal>
                        <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
                            <p className="max-w-md text-[13px] leading-relaxed text-bone/55 lg:text-sm">
                                Not sure which service fits? Send a short brief and we&apos;ll suggest the right
                                starting point.
                            </p>
                            <Link to="/contact" data-testid="services-cta-start" className={btnGhostDark}>
                                Start a Project
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
