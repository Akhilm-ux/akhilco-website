import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, Tag, btnPrimary } from "../components/anim";

const PRINCIPLES = [
  {
    num: "01",
    title: "Thoughtful Design",
    desc: "Clear hierarchy, generous whitespace and typography that gives your brand a voice – design that guides visitors instead of decorating pages.",
  },
  {
    num: "02",
    title: "Modern Development",
    desc: "Fast, responsive and accessible websites built with current web technology, tested across devices and easy to maintain.",
  },
  {
    num: "03",
    title: "Business-Focused Thinking",
    desc: "Every layout decision serves a goal: more enquiries, more bookings, more recognition. A website should work as hard as you do.",
  },
];

export default function About() {
  return (
        <>
            <SEO title="About Akhil & Co. | Independent Web Design Studio in India" description="Get to know Akhil & Co., an independent web design and development studio in India creating strategic websites for businesses, artists, singers, musicians and creative professionals worldwide." path="/about" keywords="about Akhil and Co, independent web design studio India, website designer India, creative web development studio, artist website designer, musician website designer" />
      <section className="page-head bg-ink">
        <div className="shell">
          <Reveal>
            <Tag>About the studio</Tag>
            <h1 className="h-page mt-4 max-w-4xl text-bone">
              Good design is more than how it looks.{" "}
              <span className="text-signal">It&apos;s how it works.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section bg-bone text-ink">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <div className="max-w-xl space-y-4 text-sm leading-relaxed text-ink/70 lg:text-[15px]">
                <p>
                  Akhil &amp; Co. is a creative digital studio that designs and develops beautiful,
                  high-performing websites for businesses, restaurants, hotels, artists,
                  professionals and individuals – serving Indian and international clients.
                </p>
                <p>
                  We combine thoughtful design, modern development and business-focused thinking.
                  That means your website isn&apos;t just a pretty page: it loads fast, reads clearly,
                  works on every device and gives visitors an obvious next step.
                </p>
                <p>
                  Whether it&apos;s a restaurant that needs reservations, a hotel that deserves a
                  proper showcase, or a professional who wants one link that says it all – we build
                  the website your work has earned.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200"
                alt="Calm, minimal studio workspace"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              <p className="label mt-3 text-ink/40">
                The studio – design with intent
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 md:grid-cols-3 lg:mt-16">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.num} delay={i * 0.07} className="h-full">
                <div className="h-full bg-bone p-6 lg:p-7" data-testid={`about-principle-${p.num}`}>
                  <span className="font-mono text-[11px] text-signal">{p.num}</span>
                  <h3 className="h-service mt-8 lg:mt-12">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink/60 lg:text-sm">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink">
        <div className="shell text-center">
          <Reveal>
            <h2 className="h-section text-bone">
              Let&apos;s build something worth sharing<span className="text-signal">.</span>
            </h2>
            <div className="mt-7">
              <Link to="/contact" data-testid="about-cta-start" className={btnPrimary}>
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
