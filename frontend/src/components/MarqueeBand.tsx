import Marquee from "react-fast-marquee";

const ITEMS = [
    "Business Websites",
    "Restaurant & Cafe",
    "Hotels & Resorts",
    "Artist Portfolios",
    "Landing Pages",
    "Custom Development",
];

export default function MarqueeBand() {
    return (
        <div className="overflow-hidden border-y border-white/10 bg-ink py-4 sm:py-5" aria-hidden="true">
            <Marquee speed={40} gradient={false} pauseOnHover>
                {ITEMS.map((item) => (
                    <span
                        key={item}
                        className="mx-5 flex items-center gap-10 font-display text-base font-bold uppercase tracking-tight text-bone/80 sm:text-lg lg:text-xl"
                    >
                        {item}
                        <span className="inline-block h-1.5 w-1.5 bg-signal" />
                    </span>
                ))}
            </Marquee>
        </div>
    );
}
