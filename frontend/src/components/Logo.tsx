import { Link } from "react-router-dom";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
    return <img src="/favicon.svg" alt="" aria-hidden="true" className={className} />;
}

export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
    return (
        <Link
            to="/"
            data-testid="nav-brand-logo"
            aria-label="Akhil & Co. — home"
            className={`flex items-center rounded-sm transition-opacity hover:opacity-80 ${tone === "dark" ? "text-[#f7edda]" : "text-[#17130d]"}`}
        >
            <img
                src="/brand-logo.svg"
                alt="Akhil & Co. — Digital Design Studio"
                className="h-9 w-auto max-w-[190px] object-contain sm:h-10 sm:max-w-[220px]"
            />
        </Link>
    );
}
