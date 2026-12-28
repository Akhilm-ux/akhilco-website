import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { Reveal, Tag, SectionTitle, EASE, btnPrimary, btnGhostDark, btnGhostLight } from "../components/anim";
import MarqueeBand from "../components/MarqueeBand";
import ProjectRow from "../components/ProjectRow";
import LiveProjectCard from "../components/LiveProjectCard";
import { INDUSTRIES, LIVE_PROJECTS, PROCESS, PROJECTS, SERVICES, emailLink, whatsappLink } from "../content/site";

const HERO_LINES = ["WE BUILD", "DIGITAL", "EXPERIENCES", "THAT MAKE", "BRANDS", "STAND OUT"];

function HeroVisual() {
    const { scrollY } = useScroll();
    const yDesk = useTransform(scrollY, [0, 900], [0, -70]);
    const yTab = useTransform(scrollY, [0, 900], [0, 55]);
    const yPho = useTransform(scrollY, [0, 900], [0, -30]);

    return (
        <div data-testid="hero-mockup-wrapper" className="relative mx-auto aspect-[10/8.6] w-full max-w-xl sm:aspect-[10/7.6] lg:max-w-none">
            <div className="absolute -inset-10 bg-[radial-gradient(closest-side,rgba(30,88,232,0.16),transparent)] blur-2xl" />
            <div className="absolute left-0 top-0 w-[86%] sm:w-[82%]">
                <motion.div style={{ y: yDesk }}>
                    <motion.div
                        initial={{ opacity: 0, y: 70 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, ease: EASE, delay: 0.75 }}
                        className="overflow-hidden rounded-xl border border-white/10 bg-ink2 shadow-2xl shadow-black/60"
                    >
                        <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-[#14161c] px-3">
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="ml-3 hidden h-4 max-w-[240px] flex-1 items-center rounded-full bg-white/[0.07] px-2.5 font-mono text-[9px] leading-4 text-white/40 sm:flex">
                                akhilco.in — sample project
                            </span>
                        </div>
                        <img
                            src="/images/hero-screen-desktop.jpg"
                            alt="Restaurant website sample shown on a desktop browser"
                            className="aspect-[16/10] w-full object-cover"
                        />
                    </motion.div>
                </motion.div>
            </div>
            <div className="absolute bottom-4 right-0 w-[40%] sm:bottom-8">
                <motion.div style={{ y: yTab }}>
                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
                    >
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                            className="overflow-hidden rounded-[1.5rem] border-[10px] border-[#1a1c22] bg-[#1a1c22] shadow-2xl shadow-black/60"
                        >
                            <img
                                src="/images/hero-screen-tablet.jpg"
                                alt="Hotel website sample shown on a tablet"
                                className="aspect-[3/4] w-full rounded-[0.85rem] object-cover object-top"
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
            <div className="absolute bottom-0 left-1 w-[24%] sm:left-5">
                <motion.div style={{ y: yPho }}>
                    <motion.div
                        initial={{ opacity: 0, y: 90 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, ease: EASE, delay: 1.05 }}
                    >
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                            className="overflow-hidden rounded-[1.6rem] border-[5px] border-[#1a1c22] bg-[#1a1c22] shadow-2xl shadow-black/70"
                        >
                            <img
                                src="/images/hero-screen-phone.jpg"
                                alt="Artist portfolio sample shown on a phone"
                                className="aspect-[9/19] w-full rounded-[1.2rem] object-cover object-top"
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}

export default function Home() {
    return (
        <>
            <SEO title="Website Design & Development Studio in India | Akhil & Co." description="Akhil & Co. designs and develops professional websites for businesses, restaurants, hotels, singers, musicians and creators. Explore website packages starting at ₹2,999." path="/" keywords="website design company India, web development studio, business website design, restaurant website design, hotel website design, artist portfolio website, musician website, singer website" />
            {/* HERO */}
            <section className="relative overflow-hidden bg-ink pb-16 pt-28 lg:pb-24 lg:pt-36">
                <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-7">
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="label flex items-center gap-2.5 text-signal"
                        >
                            <span className="inline-block h-1.5 w-1.5 bg-signal" />
                            Creative Web Design &amp; Development Studio
                        </motion.p>
                        <h1 data-testid="hero-heading" className="h-hero mt-6 text-bone">
                            {HERO_LINES.map((line, i) => (
                                <span key={line} className="block overflow-hidden pb-[0.06em]">
                                    <motion.span
                                        className="block"
                                        initial={{ y: "112%" }}
                                        animate={{ y: "0%" }}
                                        transition={{ duration: 1.05, ease: EASE, delay: 0.18 + i * 0.07 }}
                                    >
                                        {line}
                                        {i === HERO_LINES.length - 1 && <span className="text-signal">.</span>}
                                    </motion.span>
                                </span>
                            ))}
                        </h1>
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
                        >
                            <p className="mt-6 max-w-md text-sm leading-relaxed text-bone/65 lg:text-[15px]">
                                From ambitious startups to established businesses, we design and develop websites
                                that turn ideas into impactful digital experiences.
                            </p>
                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <Link to="/work" data-testid="hero-cta-explore-work" className={btnPrimary}>
                                    Explore Our Work
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                                <Link to="/contact" data-testid="hero-cta-start-project" className={btnGhostDark}>
                                    Start a Project
                                </Link>
                            </div>
                            <div className="mt-12 hidden items-center gap-4 lg:flex" aria-hidden="true">
                                <span className="label text-bone/45">Scroll to explore</span>
                                <span className="relative block h-px w-16 overflow-hidden bg-white/20">
                                    <motion.span
                                        className="absolute inset-0 bg-signal"
                                        animate={{ x: ["-100%", "100%"] }}
                                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                                    />
                                </span>
                            </div>
                        </motion.div>
                    </div>
                    <div className="lg:col-span-5">
                        <HeroVisual />
                    </div>
                </div>
            </section>

            <MarqueeBand />

            {/* SELECTED WORK */}
            <section className="section bg-bone text-ink">
                <div className="shell">
                    <Reveal>
                        <div className="flex flex-wrap items-end justify-between gap-6">
                            <div>
                                <Tag tone="light">Selected Work</Tag>
                                <SectionTitle tone="light">
                                    Work that works
                                    <span className="text-signal">.</span>
                                </SectionTitle>
                            </div>
                            <Link
                                to="/work"
                                data-testid="home-link-all-work"
                                className="group inline-flex items-center gap-2 border-b border-ink/25 pb-0.5 text-[13px] font-semibold text-ink transition-colors hover:border-signal hover:text-signal"
                            >
                                Explore All Projects
                                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                        </div>
                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/65 lg:text-[15px]">
                            Real websites, live right now — designed and built for clients in India and abroad.
                        </p>
                    </Reveal>
                    <div data-testid="home-live-projects" className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8 lg:mt-12 lg:gap-12">
                        {LIVE_PROJECTS.map((p, i) => (
                            <LiveProjectCard key={p.url} project={p} index={i} />
                        ))}
                    </div>
                    <Reveal>
                        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-ink/10 pt-8 lg:mt-16">
                            <div>
                                <Tag tone="light">Sample concepts</Tag>
                                <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-ink/60">
                                    Demonstration designs that show our range across industries — not client work.
                                </p>
                            </div>
                            <Link to="/work" data-testid="home-cta-explore-all-projects" className={btnGhostLight}>
                                Explore All Projects
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </Reveal>
                    <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
                        {PROJECTS.slice(0, 3).map((p, i) => (
                            <ProjectRow key={p.slug} project={p} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* SERVICES */}
            <section className="section bg-ink">
                <div className="shell">
                    <Reveal>
                        <div className="flex flex-wrap items-end justify-between gap-6">
                            <div>
                                <Tag>What we do</Tag>
                                <SectionTitle>Services</SectionTitle>
                            </div>
                            <Link
                                to="/services"
                                data-testid="home-link-all-services"
                                className="group inline-flex items-center gap-2 border-b border-white/25 pb-0.5 text-[13px] font-semibold text-bone transition-colors hover:border-signal hover:text-signal"
                            >
                                All services
                                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                        </div>
                    </Reveal>
                    <div className="mt-10 border-t border-white/10 lg:mt-12">
                        {SERVICES.map((s, i) => (
                            <Reveal key={s.num} delay={i * 0.03}>
                                <Link
                                    to="/services"
                                    data-testid={`home-service-row-${s.num}`}
                                    className="group grid grid-cols-[2rem_1fr_auto] items-center gap-x-4 border-b border-white/10 py-4 transition-colors duration-300 hover:bg-white/[0.03] md:grid-cols-[3rem_minmax(0,5fr)_minmax(0,6fr)_auto] md:gap-x-8 lg:py-5"
                                >
                                    <span className="font-mono text-[11px] text-signal">{s.num}</span>
                                    <h3 className="h-service text-bone transition-transform duration-500 group-hover:translate-x-1.5">
                                        {s.title}
                                    </h3>
                                    <p className="hidden text-[13px] leading-relaxed text-bone/50 md:block lg:text-sm">
                                        {s.desc}
                                    </p>
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-signal group-hover:bg-signal">
                                        <ArrowUpRight className="h-3.5 w-3.5 text-bone" />
                                    </span>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* INDUSTRIES */}
            <section className="section bg-bone text-ink">
                <div className="shell">
                    <Reveal>
                        <Tag tone="light">Industries we work with</Tag>
                        <SectionTitle tone="light">
                            Built for every ambition
                            <span className="text-signal">.</span>
                        </SectionTitle>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:mt-12 lg:grid-cols-4">
                            {INDUSTRIES.map((ind) => (
                                <div
                                    key={ind.name}
                                    data-testid={`industry-card-${ind.name.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                                    className="group bg-bone"
                                >
                                    <div className="overflow-hidden">
                                        <img
                                            src={ind.image}
                                            alt={ind.name === "Artists & Creators" ? "Singer-songwriter recording vocals and guitar in a studio" : ind.name}
                                            loading="lazy"
                                            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                                        />
                                    </div>
                                    <div className="p-3.5 sm:p-5">
                                        <p className="font-display text-[11px] font-bold uppercase tracking-tight min-[400px]:text-[13px] sm:text-sm">
                                            {ind.name}
                                        </p>
                                        <p className="mt-1.5 text-xs leading-relaxed text-ink/55">{ind.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* PROCESS */}
            <section className="section bg-ink">
                <div className="shell">
                    <Reveal>
                        <Tag>Our process</Tag>
                        <SectionTitle>How it works</SectionTitle>
                    </Reveal>
                    <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                        {PROCESS.map((step, i) => (
                            <Reveal key={step.num} delay={i * 0.07} className="h-full">
                                <div className="flex h-full flex-col bg-ink p-6 lg:p-7" data-testid={`process-step-${step.num}`}>
                                    <span className="font-mono text-[11px] text-signal">{step.num}</span>
                                    <h3 className="h-service mt-10 text-bone lg:mt-14">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2 text-[13px] leading-relaxed text-bone/55 lg:text-sm">{step.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ABOUT TEASER */}
            <section className="section bg-bone text-ink">
                <div className="shell">
                    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                            <Reveal>
                                <Tag tone="light">The studio</Tag>
                                <h2 className="h-section mt-4">
                                    Good design is more than how it looks.{" "}
                                    <span className="text-signal">It&apos;s how it works.</span>
                                </h2>
                                <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/65 lg:text-[15px]">
                                    Akhil &amp; Co. is a creative digital studio combining thoughtful design, modern
                                    development and business-focused thinking — building websites that look
                                    exceptional and perform even better.
                                </p>
                                <Link
                                    to="/about"
                                    data-testid="home-link-about"
                                    className="group mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-0.5 text-[13px] font-semibold text-ink transition-colors hover:border-signal hover:text-signal"
                                >
                                    About the studio
                                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </Link>
                            </Reveal>
                        </div>
                        <Reveal delay={0.12} className="lg:col-span-5">
                            <img
                                src="https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200"
                                alt="Minimal editorial studio interior"
                                loading="lazy"
                                className="aspect-[4/3] w-full rounded-lg object-cover"
                            />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* CTA BAND */}
            <section className="section border-t border-white/10 bg-ink">
                <div className="shell">
                    <Reveal>
                        <Tag>Next step</Tag>
                        <h2 className="h-section mt-4 text-bone">
                            Have a project in mind?
                            <br />
                            <span className="text-signal">Let&apos;s make it happen.</span>
                        </h2>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href={emailLink} data-testid="home-cta-email" className={btnPrimary}>
                                <Mail className="h-3.5 w-3.5" />
                                Let&apos;s Discuss Your Project
                            </a>
                            <Link to="/contact" data-testid="home-cta-start-project" className={btnGhostDark}>
                                Start a Project
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            <a
                                href={whatsappLink()}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="home-cta-whatsapp"
                                className={btnGhostDark}
                            >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                                WhatsApp us
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
