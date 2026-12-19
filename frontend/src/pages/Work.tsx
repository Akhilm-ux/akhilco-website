import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProjectRow from "../components/ProjectRow";
import LiveProjectCard from "../components/LiveProjectCard";
import { Reveal, Tag, SectionTitle, btnPrimary } from "../components/anim";
import { LIVE_PROJECTS, PROJECTS } from "../content/site";

export default function Work() {
    return (
        <>
            <section className="page-head bg-ink">
                <div className="shell">
                    <Reveal>
                        <Tag>Portfolio</Tag>
                        <h1 className="h-page mt-4 text-bone">
                            Our Work<span className="text-signal">.</span>
                        </h1>
                        <p data-testid="work-sample-note" className="mt-5 max-w-xl text-sm leading-relaxed text-bone/60 lg:text-[15px]">
                            Live websites we have designed and built come first. Below them you&apos;ll find
                            clearly marked sample concepts that show our style and range across industries.
                        </p>
                    </Reveal>
                </div>
            </section>
            <section className="section bg-bone text-ink">
                <div className="shell">
                    <Reveal>
                        <Tag tone="light">Live projects</Tag>
                        <SectionTitle tone="light">
                            Selected Work<span className="text-signal">.</span>
                        </SectionTitle>
                    </Reveal>
                    <div data-testid="work-live-projects" className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8 lg:mt-12 lg:gap-12">
                        {LIVE_PROJECTS.map((p, i) => (
                            <LiveProjectCard key={p.url} project={p} index={i} />
                        ))}
                    </div>
                </div>
            </section>
            <section className="section border-t border-ink/10 bg-bone text-ink">
                <div className="shell">
                    <Reveal>
                        <Tag tone="light">Sample concepts</Tag>
                        <SectionTitle tone="light">
                            Concept work<span className="text-signal">.</span>
                        </SectionTitle>
                        <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-ink/60 lg:text-sm">
                            Demonstration designs created by the studio — not client work.
                        </p>
                    </Reveal>
                    <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:mt-12 lg:grid-cols-3 lg:gap-x-8">
                        {PROJECTS.map((p, i) => (
                            <ProjectRow key={p.slug} project={p} index={i} />
                        ))}
                    </div>
                </div>
            </section>
            <section className="section bg-ink">
                <div className="shell text-center">
                    <Reveal>
                        <h2 className="h-section text-bone">
                            Your project could be next<span className="text-signal">.</span>
                        </h2>
                        <div className="mt-7">
                            <Link to="/contact" data-testid="work-cta-start-project" className={btnPrimary}>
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
