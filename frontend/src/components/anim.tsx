import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const staggerParent: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export function Reveal({
    children,
    delay = 0,
    y = 28,
    className,
}: {
    children: ReactNode;
    delay?: number;
    y?: number;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: EASE, delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function Tag({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
    return (
        <p
            className={`label ${tone === "dark" ? "text-signal" : "text-signal"}`}
        >
            <span className="mr-2.5 inline-block h-1.5 w-1.5 bg-signal align-middle" />
            {children}
        </p>
    );
}

export function SectionTitle({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
    return (
        <h2
            className={`h-section mt-4 ${tone === "dark" ? "text-bone" : "text-ink"}`}
        >
            {children}
        </h2>
    );
}

export const btnPrimary =
    "inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-signal-hover";
export const btnGhostDark =
    "inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-semibold text-bone transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink";
export const btnGhostLight =
    "inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-bone hover:border-ink";
