import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../content/site";
import { Reveal } from "./anim";

/** Sample-concept card: image on top, text below. Used in 2/3-column grids. */
export default function ProjectRow({ project, index }: { project: Project; index: number }) {
    const num = String(index + 1).padStart(2, "0");
    return (
        <Reveal delay={(index % 3) * 0.06} className="h-full">
            <Link to={`/work/${project.slug}`} data-testid={`project-card-${project.slug}`} className="group flex h-full flex-col">
                <div className="overflow-hidden rounded-lg border border-ink/10">
                    <img
                        src={project.image}
                        alt={`${project.title} — ${project.category} sample concept`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                </div>
                <div className="flex flex-1 flex-col pt-5">
                    <p className="label flex flex-wrap gap-x-3 gap-y-1">
                        <span className="text-ink/40">{num} — Sample concept</span>
                        <span className="text-signal">{project.category}</span>
                    </p>
                    <h3 className="mt-2.5 font-display text-lg font-extrabold uppercase leading-tight tracking-tight text-ink lg:text-xl">
                        {project.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink/60 lg:text-sm">{project.blurb}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-ink transition-colors group-hover:text-signal">
                        View Project
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                </div>
            </Link>
        </Reveal>
    );
}
