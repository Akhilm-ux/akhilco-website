import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "../components/anim";
import { SITE } from "../content/site";

function LegalShell({
    title,
    children,
    testid,
}: {
    title: string;
    children: React.ReactNode;
    testid: string;
}) {
    const updated = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    return (
        <section className="page-head bg-ink !pb-20">
            <div className="shell">
            <div className="max-w-3xl">
                <Reveal>
                    <Link
                        to="/"
                        data-testid={`${testid}-back-home`}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-bone/50 transition-colors hover:text-signal"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Home
                    </Link>
                    <h1
                        data-testid={testid}
                        className="h-section mt-6 text-bone"
                    >
                        {title}
                    </h1>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/40">
                        Last updated — {updated}
                    </p>
                    <p className="mt-6 border-l-2 border-signal/50 pl-4 text-xs leading-relaxed text-bone/45">
                        Working draft — have it reviewed and replaced with final legal copy before publishing.
                    </p>
                    <div className="mt-8 space-y-7 text-sm leading-relaxed text-bone/70 lg:text-[15px]">{children}</div>
                </Reveal>
            </div>
            </div>
        </section>
    );
}

function H({ children }: { children: React.ReactNode }) {
    return <h2 className="font-display text-base font-bold uppercase tracking-tight text-bone">{children}</h2>;
}

export function Privacy() {
    return (
        <LegalShell title="Privacy Policy" testid="privacy-page">
            <div>
                <H>What we collect</H>
                <p className="mt-3">
                    When you submit the project enquiry form, we collect the details you provide: your name, email
                    address, WhatsApp number, business name, website type, selected package and
                    your project description.
                </p>
            </div>
            <div>
                <H>How we use it</H>
                <p className="mt-3">
                    Your details are used for one thing only: understanding and replying to your enquiry. We do not
                    sell, rent or share your information with third parties for marketing purposes.
                </p>
            </div>
            <div>
                <H>Storage</H>
                <p className="mt-3">
                    Enquiries are stored securely in the studio's database and are visible only to Akhil &amp; Co.
                    You can ask us to delete your enquiry at any time.
                </p>
            </div>
            <div>
                <H>Contact</H>
                <p className="mt-3">
                    Questions about this policy? Email{" "}
                    <a href={`mailto:${SITE.email}`} className="text-signal underline underline-offset-4">
                        {SITE.email}
                    </a>
                    .
                </p>
            </div>
        </LegalShell>
    );
}

export function Terms() {
    return (
        <LegalShell title="Terms & Conditions" testid="terms-page">
            <div>
                <H>Services</H>
                <p className="mt-3">
                    Akhil &amp; Co. provides website design and development services. The packages shown on the
                    pricing page are proposed default inclusions; the final scope for every project is defined in a
                    written quotation.
                </p>
            </div>
            <div>
                <H>Quotations &amp; inclusions</H>
                <p className="mt-3">
                    Domain registration, hosting, ongoing maintenance and applicable taxes are subject to the final
                    quotation unless explicitly confirmed as included in your package.
                </p>
            </div>
            <div>
                <H>Payment</H>
                <p className="mt-3">
                    Projects begin after the agreed advance payment and are delivered as described in the quotation.
                    Milestone and staged payment schedules, where applicable, are confirmed in writing before work
                    starts.
                </p>
            </div>
            <div>
                <H>Intellectual property</H>
                <p className="mt-3">
                    Upon final settlement, the finished website deliverables are handed over to the client. The
                    studio retains the right to display completed work as portfolio case studies unless otherwise
                    agreed in writing.
                </p>
            </div>
            <div>
                <H>Timelines</H>
                <p className="mt-3">
                    Delivery timelines are indicative and depend on timely feedback and content from the client. Both
                    parties will agree a realistic schedule before the project begins.
                </p>
            </div>
            <div>
                <H>Contact</H>
                <p className="mt-3">
                    For any questions about these terms, email{" "}
                    <a href={`mailto:${SITE.email}`} className="text-signal underline underline-offset-4">
                        {SITE.email}
                    </a>
                    .
                </p>
            </div>
        </LegalShell>
    );
}
