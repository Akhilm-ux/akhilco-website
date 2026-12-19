import { Link } from "react-router-dom";
import { Instagram, Mail, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { NAV_LINKS, SERVICES, SITE, emailLink, whatsappLink } from "../content/site";

const headCls = "label text-bone/40";
const linkCls = "text-[13px] text-bone/70 transition-colors hover:text-signal";

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="border-t border-white/10 bg-ink text-bone">
            <div className="shell">
                <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-14">
                    <div className="sm:col-span-2 lg:col-span-4">
                        <Logo />
                        <p data-testid="footer-studio-label" className="label mt-3 text-bone/50">
                            {SITE.studioLabel}
                        </p>
                        <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-bone/55">
                            Websites designed and developed for businesses, restaurants, hotels, artists and
                            professionals — in India and worldwide.
                        </p>
                        <a
                            href={emailLink}
                            data-testid="footer-email-cta"
                            className="group mt-5 inline-flex items-center gap-1.5 border-b border-white/25 pb-0.5 text-[13px] font-semibold text-bone transition-colors hover:border-signal hover:text-signal"
                        >
                            Let&apos;s Discuss Your Project
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                    <div className="lg:col-span-2">
                        <p className={headCls}>Navigate</p>
                        <ul className="mt-4 space-y-2">
                            {NAV_LINKS.map((l) => (
                                <li key={l.to}>
                                    <Link to={l.to} data-testid={`footer-link-${l.to === "/" ? "home" : l.to.slice(1)}`} className={linkCls}>
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:col-span-3">
                        <p className={headCls}>Services</p>
                        <ul className="mt-4 space-y-2">
                            {SERVICES.map((s) => (
                                <li key={s.num}>
                                    <Link to="/services" data-testid={`footer-link-service-${s.num}`} className={linkCls}>
                                        {s.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                        <p className={headCls}>Get in touch</p>
                        <ul className="mt-4 space-y-2.5">
                            <li>
                                <a href={emailLink} data-testid="footer-email" className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                                    <Mail className="h-4 w-4 text-signal" />
                                    {SITE.email}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={whatsappLink()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="footer-whatsapp"
                                    className={`inline-flex items-center gap-2.5 ${linkCls}`}
                                >
                                    <WhatsAppIcon className="h-4 w-4 text-signal" />
                                    {SITE.phoneDisplay}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={SITE.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="footer-instagram"
                                    aria-label="Akhil & Co. on Instagram"
                                    className={`inline-flex items-center gap-2.5 ${linkCls}`}
                                >
                                    <Instagram className="h-4 w-4 text-signal" />
                                    {SITE.instagramHandle}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-5 pr-14 sm:flex-row sm:items-center">
                    <p className="text-xs text-bone/45">
                        © {year} {SITE.name} All rights reserved.
                    </p>
                    <div className="flex items-center gap-5">
                        <Link to="/privacy" data-testid="footer-link-privacy" className="text-xs text-bone/45 transition-colors hover:text-signal">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" data-testid="footer-link-terms" className="text-xs text-bone/45 transition-colors hover:text-signal">
                            Terms &amp; Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
