import { ArrowUpRight } from "lucide-react";
import type { LiveProject } from "../content/site";
import { Reveal } from "./anim";

const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default function LiveProjectCard({ project, index }: { project: LiveProject; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const id = slugOf(project.name);
  const linkProps = { href: project.url, target: "_blank", rel: "noopener noreferrer" };

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article data-testid={`live-project-card-${id}`} className="group flex h-full flex-col">
        <a
          {...linkProps}
          data-testid={`live-project-preview-${id}`}
          aria-label={`Open ${project.name} live website in a new tab`}
          className="block overflow-hidden rounded-lg border border-ink/10 bg-ink shadow-lg shadow-ink/10 transition-shadow duration-500 group-hover:shadow-xl group-hover:shadow-ink/20"
        >
          <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#14161c] px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="ml-2.5 flex h-4 min-w-0 max-w-[220px] flex-1 items-center gap-1.5 rounded-full bg-white/[0.07] px-2.5 font-mono text-[9px] text-white/55">
              <span className="h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
              <span className="truncate">{hostOf(project.url)}</span>
            </span>
          </div>
          <div className="overflow-hidden">
            <img
              src={project.image}
              alt={
                project.isScreenshot
                  ? `Screenshot of the live ${project.name} website`
                  : `Temporary preview mockup for ${project.name}`
              }
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </a>

        <div className="flex flex-1 flex-col pt-6">
          <p className="label flex flex-wrap gap-x-3 gap-y-1">
            <span className="text-ink/40">
              {num} — Live website{!project.isScreenshot && " · Preview mockup"}
            </span>
            <span data-testid={`live-project-category-${id}`} className="text-signal">
              {project.category}
            </span>
          </p>
          <h3 data-testid={`live-project-name-${id}`} className="h-project mt-3 text-ink">
            {project.name}
          </h3>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink/65 lg:text-[15px]">{project.description}</p>
          {project.technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5" data-testid={`live-project-tech-${id}`}>
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-ink/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-ink/60"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
          <div className="mt-auto pt-6">
            <a
              {...linkProps}
              data-testid={`live-project-visit-${id}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-bone transition-colors duration-300 hover:bg-signal"
            >
              Visit Live Website
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
