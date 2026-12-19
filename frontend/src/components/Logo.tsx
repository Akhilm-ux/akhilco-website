import { Link } from "react-router-dom";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
    return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
            <path
                d="M8 33.5 L20 6.5 L32 33.5"
                stroke="currentColor"
                strokeWidth="4.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path d="M13.8 24.5 H26.2" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="33.5" cy="33.5" r="3.4" fill="#1E58E8" />
        </svg>
    );
}

export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
    return (
        <Link
            to="/"
            data-testid="nav-brand-logo"
            aria-label="Akhil & Co. — home"
            className={`flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight ${
                tone === "dark" ? "text-bone" : "text-ink"
            }`}
        >
            <LogoMark className="h-7 w-7" />
            <span>
                AKHIL <span className="text-signal">&amp;</span> CO.
            </span>
        </Link>
    );
}
