import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import LiveProjectCard from "../components/LiveProjectCard";
import { Reveal, Tag, SectionTitle, btnPrimary } from "../components/anim";
import { LIVE_PROJECTS, PROJECTS } from "../content/site";

function ConceptCard({ project, index }: { project: typeof PROJECTS[number]; index: number }) {
    const number = String(index + 1).padStart(2, "0");
    const featured = index === 0;

    return (
        <Reveal delay={(index % 3) * 0.06} className={featured ? "lg:col-span-7" : "lg:col-span-5"}>
            <Link
                to={`/work/${project.slug}`}
                data-testid={`project-card-${project.slug}`}
                className="group block h-full"
            >
                <div className="relative overflow-hidden rounded-xl border border-ink/10 bg-[#e9e5dc]">
                    <img
                        src={project.image}
                        alt={`${project.title} — ${project.category} sample concept`}
                        loading="lazy"
                        className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}
                    />
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-ink/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-bone backdrop-blur-md">
                        <Sparkles className="h-3 w-3 text-signal" />
                        Concept direction
                    </div>
                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-bone text-ink transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-signal">
                        <ArrowUpRight className="h-4 w-4" />
                    </div>
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/15 py-5">
                    <div className="min-w-0 flex-1">
                        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-ink/45">
                            <span>{number} / SAMPLE CONCEPT</span>
                            <span className="text-signal">{project.category}</span>
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-ink transition-colors group-hover:text-signal sm:text-3xl">
                            {project.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/60">{project.blurb}</p>
                    </div>
                    <span className="mt-1 hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40 sm:block">
                        {project.industry}
                    </span>
                </div>
            </Link>
        </Reveal>
    );
}

export default function Work() {
    return (
        <>
            <SEO title="Website Design Portfolio & Projects | Akhil & Co." description="Explore live websites and clearly labelled sample concepts by Akhil & Co. for businesses, restaurants, hotels, artists, musicians and personal brands." path="/work" keywords="website design portfolio, web design projects, restaurant website examples, hotel website examples, artist portfolio design, musician website design" />
            <section className="relative overflow-hidden bg-ink pb-16 pt-28 lg:pb-24 lg:pt-36">
                <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-signal/10 blur-[110px]" />
                <div className="shell relative">
                    <Reveal>
                        <div className="grid items-end gap-10 lg:grid-cols-12">
                            <div className="lg:col-span-8">
                                <Tag>Independent creative studio · Portfolio</Tag>
                                <h1 className="h-page mt-5 max-w-5xl text-bone">
                                    Made to be seen.
                                    <br />
                                    <span className="text-signal">Built to make a mark.</span>
                                </h1>
                            </div>
                            <div className="lg:col-span-4 lg:pb-2">
                                <p className="max-w-md text-sm leading-relaxed text-bone/60 lg:text-[15px]">
                                    Digital experiences with a point of view — thoughtfully designed, carefully built
                                    and made to move businesses forward.
                                </p>
                                <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-bone transition-colors hover:text-signal">
                                    Have a project in mind? <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </Reveal>
                    <div className="mt-14 grid grid-cols-2 border-y border-white/15 py-5 sm:grid-cols-3">
                        <div className="py-2">
                            <p className="font-display text-2xl font-bold text-bone">{String(LIVE_PROJECTS.length + PROJECTS.length).padStart(2, "0")}</p>
                            <p className="label mt-1 text-bone/40">Project showcases</p>
                        </div>
                        <div className="border-l border-white/15 py-2 pl-5 sm:pl-8">
                            <p className="font-display text-2xl font-bold text-bone">01—08</p>
                            <p className="label mt-1 text-bone/40">Industries & ideas</p>
                        </div>
                        <div className="col-span-2 border-t border-white/15 py-3 sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-8 sm:py-2">
                            <p className="font-display text-lg font-bold text-bone">Design · Develop · Deliver</p>
                            <p className="label mt-1 text-bone/40">Our approach</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section bg-bone text-ink">
                <div className="shell">
                    <Reveal>
                        <div className="flex flex-wrap items-end justify-between gap-6">
                            <div>
                                <Tag tone="light">01 / In the wild</Tag>
                                <SectionTitle tone="light">Live projects<span className="text-signal">.</span></SectionTitle>
                                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60 lg:text-[15px]">
                                    Websites you can visit today. Explore the live experience behind each project.
                                </p>
                            </div>
                            <span className="label text-ink/40">{String(LIVE_PROJECTS.length).padStart(2, "0")} LIVE SHOWCASES</span>
                        </div>
                    </Reveal>
                    <div data-testid="work-live-projects" className="mt-10 grid gap-12 md:grid-cols-2 md:gap-8 lg:mt-14 lg:gap-12">
                        {LIVE_PROJECTS.map((p, i) => (
                            <LiveProjectCard key={p.url} project={p} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section border-t border-ink/10 bg-[#f0ede6] text-ink">
                <div className="shell">
                    <Reveal>
                        <div className="flex flex-wrap items-end justify-between gap-6">
                            <div>
                                <Tag tone="light">02 / The creative playground</Tag>
                                <SectionTitle tone="light">Concept work<span className="text-signal">.</span></SectionTitle>
                                <p data-testid="work-sample-note" className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60 lg:text-[15px]">
                                    A collection of visual directions and demonstration websites created to explore
                                    what thoughtful digital design can look like across different industries.
                                </p>
                            </div>
                            <span className="label text-ink/40">STUDIO EXPLORATIONS</span>
                        </div>
                    </Reveal>
                    <div className="mt-10 grid gap-x-8 gap-y-12 lg:mt-14 lg:grid-cols-12 lg:gap-y-16">
                        {PROJECTS.map((project, index) => (
                            <ConceptCard key={project.slug} project={project} index={index} />
                        ))}
                    </div>
                    <p className="mt-12 border-t border-ink/15 pt-5 text-xs leading-relaxed text-ink/45">
                        Concept work is presented for creative demonstration and is not represented as commissioned client work.
                    </p>
                </div>
            </section>

            <section className="relative overflow-hidden bg-ink py-20 lg:py-28">
                <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-signal/10 blur-[100px]" />
                <div className="shell relative">
                    <Reveal>
                        <Tag>03 / Your turn</Tag>
                        <div className="mt-5 grid items-end gap-8 lg:grid-cols-12">
                            <h2 className="h-section text-bone lg:col-span-8">
                                Have an idea worth putting out there?
                                <span className="text-signal"> Let&apos;s give it a presence.</span>
                            </h2>
                            <div className="lg:col-span-4 lg:justify-self-end">
                                <Link to="/contact" data-testid="work-cta-start-project" className={btnPrimary}>
                                    Start a Project <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
