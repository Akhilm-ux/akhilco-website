import SEO from "../components/SEO";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal, Tag, btnPrimary } from "../components/anim";
import { PROJECTS } from "../content/site";

export default function ProjectDetail() {
    const { slug } = useParams();
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project) return <Navigate to="/work" replace />;

    return (
        <>
            <SEO title={`${project.title} Website Concept | Akhil & Co.`} description={`${project.blurb} Explore this ${project.category.toLowerCase()} sample concept by Akhil & Co.`} path={`/work/${project.slug}`} keywords={`${project.category}, website design concept, ${project.industry}, Akhil & Co.`} />
            <section className="page-head bg-ink">
                <div className="shell">
                    <Reveal>
                        <Link
                            to="/work"
                            data-testid="project-back-link"
                            className="inline-flex items-center gap-2 label text-bone/50 transition-colors hover:text-signal"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            All work
                        </Link>
                        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
                            <div className="lg:col-span-7">
                                <Tag>{project.category} — Sample concept</Tag>
                                <h1 className="h-page mt-4 text-[clamp(1.5rem,7.4vw,3.5rem)] text-bone lg:text-[clamp(1.75rem,4.2vw,3.5rem)]">
                                    {project.title}
                                </h1>
                            </div>
                            <p className="max-w-md text-sm leading-relaxed text-bone/60 lg:col-span-5 lg:text-[15px]">
                                {project.blurb}
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="section bg-bone text-ink">
                <div className="shell">
                    <Reveal>
                        <img
                            src={project.image}
                            alt={`${project.title} — ${project.category} sample concept`}
                            className="aspect-[16/9] w-full rounded-lg object-cover"
                        />
                    </Reveal>
                    <Reveal delay={0.08}>
                        <div className="mt-10 grid gap-8 border-t border-ink/10 pt-8 lg:grid-cols-12 lg:gap-10">
                            <div className="lg:col-span-3">
                                <p className="label text-ink/40">Industry</p>
                                <p className="mt-3 text-sm font-semibold">{project.industry}</p>
                                <p className="mt-8 label text-ink/40">Delivered as</p>
                                <p className="mt-3 text-sm font-semibold">{project.device} — sample concept</p>
                            </div>
                            <div className="lg:col-span-4">
                                <p className="label text-ink/40">Services provided</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {project.services.map((s) => (
                                        <span
                                            key={s}
                                            className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink/60"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-5 lg:col-span-5">
                                {project.description.map((para, i) => (
                                    <p key={i} className="text-sm leading-relaxed text-ink/70 lg:text-[15px]">
                                        {para}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="section bg-ink">
                <div className="shell">
                    <Reveal>
                        <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl border border-white/10 bg-ink2 p-6 lg:p-10">
                            <div>
                                <h2 className="h-project text-bone">
                                    Want a website like this?
                                </h2>
                                <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/55">
                                    Tell us about your project and we&apos;ll shape it around your business, your
                                    audience and your budget.
                                </p>
                            </div>
                            <Link to="/contact" data-testid="project-cta-start" className={btnPrimary}>
                                Start a Project
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
