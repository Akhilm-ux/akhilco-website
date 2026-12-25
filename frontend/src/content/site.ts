/**
 * AKHIL & CO. — SITE CONTENT
 * --------------------------
 * Every editable string on the website lives in this single file:
 * contact details, portfolio projects, services, pricing, process, footer links.
 * Replace PLACEHOLDER values with real details when available.
 */

export const SITE = {
    name: "Akhil & Co.",
    domain: "akhilco.in",
    tagline: "Creative Web Design & Development Studio",
    studioLabel: "Creative Digital Studio",
    // Official business email
    email: "info@akhilco.in",
    // WhatsApp number: country code + digits only
    whatsappNumber: "918055058662",
    phoneDisplay: "+91 80550 58662",
    instagramUrl: "https://www.instagram.com/akhilco.in/",
    instagramHandle: "@akhilco.in",
    whatsappMessage: "Hello Akhil & Co.! I'd like to discuss a website project.",
    location: "India — working with clients worldwide",
    description:
        "A creative digital studio designing and developing beautiful, high-performing websites for businesses, restaurants, hotels, artists, professionals and individuals.",
};

export const whatsappLink = (message: string = SITE.whatsappMessage) =>
    `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const emailLink = `mailto:${SITE.email}`;

export const NAV_LINKS = [
    { label: "Home", to: "/" },
    { label: "Our Work", to: "/work" },
    { label: "Services", to: "/services" },
    { label: "Pricing", to: "/pricing" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
];

/**
 * LIVE PROJECTS — real websites that are online right now.
 * To add a project: copy one block, fill it in, and drop a preview image
 * into /public/images. `technologies` is shown only when it is not empty,
 * so leave it as [] unless the stack is confirmed.
 */
export type LiveProject = {
    name: string;
    url: string;
    category: string;
    description: string;
    image: string;
    // true = real screenshot of the live site, false = temporary mockup (labelled as such)
    isScreenshot: boolean;
    technologies: string[];
};

export const LIVE_PROJECTS: LiveProject[] = [
    {
        name: "Bhaveshhh",
        url: "https://bhaveshhh.in/",
        category: "Personal Branding / Portfolio Website",
        description:
            "A modern personal website designed to establish a professional digital identity and showcase an individual's online presence.",
        image: "/images/live-bhaveshhh-in.jpg",
        isScreenshot: true,
        technologies: [],
    },
    {
        name: "Bhaveshhh Online",
        url: "https://bhaveshhh.online/",
        category: "Personal Website / Digital Experience",
        description:
            "A personal digital platform with a modern web presence and dedicated online identity.",
        image: "/images/live-bhaveshhh-online.jpg",
        isScreenshot: true,
        technologies: [],
    },
];

/** SAMPLE CONCEPTS — demonstration designs, not client work. */
export type Project = {
    slug: string;
    title: string;
    category: string;
    industry: string;
    blurb: string;
    description: string[];
    services: string[];
    image: string;
    device: string;
};

export const PROJECTS: Project[] = [
    {
        slug: "savor-restaurant",
        title: "Savor",
        category: "Restaurant Website",
        industry: "Restaurants & Cafes",
        blurb:
            "A dark, moody website concept for a fine dining restaurant — menu, story and reservation enquiries in one seamless scroll.",
        description: [
            "Savor is a sample concept built for a fine dining restaurant that wants its website to feel like the room itself: dark, warm and quietly confident. Typography does the heavy lifting while a full-width hero photograph sets the mood.",
            "The flow covers the menu, the story, private dining and location, with reservation enquiries handled through a simple form and a direct WhatsApp link — no booking app required to start taking tables.",
        ],
        services: ["Menu pages", "Reservation enquiries", "Story & gallery", "WhatsApp integration"],
        image: "/images/work-restaurant.jpg",
        device: "Laptop",
    },
    {
        slug: "la-maison-hotel",
        title: "La Maison du Soleil",
        category: "Hotel Website",
        industry: "Hotels & Resorts",
        blurb:
            "A light, editorial website concept for a boutique hotel — rooms, experiences and booking enquiries front and centre.",
        description: [
            "La Maison du Soleil is a sample concept for a boutique hotel that sells calm. A warm off-white canvas and generous whitespace let the photography breathe, while a restrained serif voice carries the property's character.",
            "Rooms and suites get their own showcase, experiences and dining follow the same rhythm, and every page ends in a booking enquiry — direct, commission-free and easy to answer.",
        ],
        services: ["Room showcases", "Booking enquiries", "Photo-first layouts", "Location & concierge info"],
        image: "/images/work-hotel.jpg",
        device: "Tablet",
    },
    {
        slug: "studio-of-sophie-lund",
        title: "Studio of Sophie Lund",
        category: "Artist Portfolio",
        industry: "Artists & Creators",
        blurb:
            "A gallery-quiet portfolio concept for a visual artist — the work leads, the interface steps back.",
        description: [
            "This sample concept is built for an artist whose work needs space. Oversized typography announces the name once; after that, the interface disappears and the pieces speak for themselves.",
            "A clean archive grid, an about page and a private enquiry route for collectors and galleries keep the site practical without ever getting loud.",
        ],
        services: ["Gallery & work archive", "About & press page", "Collector enquiries", "Social links"],
        image: "/images/work-artist.jpg",
        device: "Phone",
    },
    {
        slug: "meridian-business",
        title: "Meridian",
        category: "Business Website",
        industry: "Small Businesses",
        blurb:
            "A clear, credible business website concept — services, proof and enquiry paths built for decision-makers.",
        description: [
            "Meridian is a sample concept for a growing company that needs its website to build trust fast. A structured grid, confident headline and calm blue accents make the offer legible in seconds.",
            "Services, process and contact all sit one click deep, with enquiry forms and WhatsApp keeping the path to a first conversation as short as possible.",
        ],
        services: ["Multi-page structure", "Custom design", "Contact & enquiry forms", "SEO foundations"],
        image: "/images/work-business.jpg",
        device: "Desktop",
    },
    {
        slug: "olivia-pemberton-resume",
        title: "Olivia Pemberton",
        category: "Personal Resume Website",
        industry: "Professionals",
        blurb:
            "A personal resume website concept — experience, work and speaking enquiries on one polished page.",
        description: [
            "A personal site should read like a good CV: structured, confident and quick to scan. This sample concept puts the name up front, follows with experience and selected work, and ends with a simple way to get in touch.",
            "It's built for professionals who want one link that does everything — sent before interviews, talks or client meetings.",
        ],
        services: ["CV & experience", "Selected work", "Speaking enquiries", "Contact section"],
        image: "/images/work-resume.jpg",
        device: "Laptop",
    },
    {
        slug: "bold-landing",
        title: "Bold One",
        category: "Landing Page",
        industry: "Startups",
        blurb:
            "A single-minded landing page concept — one product, one promise, one call to action.",
        description: [
            "Bold One is a sample landing page concept for a product launch. Everything on the page exists to move a visitor toward a single action — no menus, no detours, no dead ends.",
            "Big type, a strong product shot and repeated calls to action make it conversion-focused, while the single-page structure keeps it fast on any connection.",
        ],
        services: ["Single-page conversion flow", "Fast load times", "Clear call-to-action", "Analytics hookup"],
        image: "/images/work-landing.jpg",
        device: "Phone",
    },
];

export type Service = {
    num: string;
    title: string;
    desc: string;
    points: string[];
};

export const SERVICES: Service[] = [
    {
        num: "01",
        title: "Business Websites",
        desc: "Professional websites for startups, small businesses and established companies.",
        points: ["Multi-page structure", "Custom design", "Contact & enquiry forms", "SEO foundations"],
    },
    {
        num: "02",
        title: "Restaurant & Cafe Websites",
        desc: "Beautiful restaurant websites with menus, reservation enquiries and location information.",
        points: ["Digital menus", "Reservation enquiries", "WhatsApp ordering link", "Location & hours"],
    },
    {
        num: "03",
        title: "Hotel & Hospitality Websites",
        desc: "Hotel, resort and hospitality websites with room showcases and booking enquiries.",
        points: ["Room showcases", "Booking enquiries", "Photo-first layouts", "Location & concierge info"],
    },
    {
        num: "04",
        title: "Artist & Personal Portfolio",
        desc: "Creative portfolios and personal branding websites.",
        points: ["Gallery & work archive", "About & press page", "Enquiry form", "Social links"],
    },
    {
        num: "05",
        title: "Landing Pages",
        desc: "Conversion-focused single-page websites for products, campaigns and businesses.",
        points: ["Single-page conversion flow", "Fast load times", "Clear call-to-action", "Analytics hookup"],
    },
    {
        num: "06",
        title: "Custom Web Development",
        desc: "Tailored website development and advanced functionality.",
        points: ["Advanced functionality", "Integrations & APIs", "Performance optimization", "Scalable architecture"],
    },
];

export const INDUSTRIES = [
    {
        name: "Restaurants & Cafes",
        desc: "Menus, reservations and stories that fill tables.",
        image:
            "https://images.unsplash.com/photo-1773333155314-cbfb5f6d4dba?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200",
    },
    {
        name: "Hotels & Resorts",
        desc: "Room showcases and booking enquiries for stays worth remembering.",
        image:
            "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200",
    },
    {
        name: "Artists & Creators",
        desc: "Portfolio websites for singers, musicians and creators — showcase your work, music and booking enquiries.",
        image: "https://images.unsplash.com/photo-1546884786-f1d85d7894d3?auto=format&fit=crop&w=1200&q=85",
    },
    {
        name: "Startups",
        desc: "Launch pages and brand sites that earn a first yes.",
        image: "https://images.pexels.com/photos/33685861/pexels-photo-33685861.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
        name: "Small Businesses",
        desc: "Clear, credible websites that turn visits into enquiries.",
        image:
            "https://images.unsplash.com/photo-1760072513367-55182245e76c?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200",
    },
    {
        name: "Professionals",
        desc: "Personal sites that carry your name with confidence.",
        image:
            "https://images.unsplash.com/photo-1772112334845-86016056137b?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200",
    },
    {
        name: "Personal Brands",
        desc: "Portfolios and profiles built around a point of view.",
        image:
            "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200",
    },
    {
        name: "Other Industries",
        desc: "If it deserves good design, we'll build it a home.",
        image:
            "https://images.unsplash.com/photo-1758565811176-ccd94357a844?crop=entropy&cs=srgb&fm=jpg&q=80&w=1200",
    },
];

export const PROCESS = [
    { num: "01", title: "Discover", desc: "We understand your business, goals and audience." },
    { num: "02", title: "Design", desc: "We create the visual direction and website experience." },
    { num: "03", title: "Develop", desc: "We build, test and optimize your website." },
    { num: "04", title: "Launch", desc: "Your website goes live, ready to reach customers." },
];

export type Plan = {
    id: string;
    num: string;
    name: string;
    price: string;
    tagline: string;
    features: string[];
    cta: string;
    popular?: boolean;
};

export const PLANS: Plan[] = [
    {
        id: "essential",
        num: "01",
        name: "Essential",
        price: "₹2,999",
        tagline: "For individuals and small businesses starting online.",
        features: [
            "Single-page website",
            "Responsive design",
            "Basic contact section",
            "WhatsApp integration",
            "Basic SEO setup",
        ],
        cta: "Choose Essential",
    },
    {
        id: "business",
        num: "02",
        name: "Business",
        price: "₹9,999",
        tagline: "For growing businesses that need a professional online presence.",
        features: [
            "Up to 5 pages",
            "Custom website design",
            "Contact form",
            "WhatsApp integration",
            "Basic SEO",
            "Social media integration",
        ],
        cta: "Choose Business",
    },
    {
        id: "premium",
        num: "03",
        name: "Premium",
        price: "₹19,999",
        tagline: "For established brands looking for an advanced digital presence.",
        features: [
            "Up to 10 pages",
            "Premium UI/UX design",
            "Advanced animations",
            "SEO optimization",
            "Blog or portfolio functionality",
            "Analytics integration",
        ],
        cta: "Choose Premium",
        popular: true,
    },
    {
        id: "elite",
        num: "04",
        name: "Elite",
        price: "₹34,999",
        tagline: "For businesses requiring a comprehensive digital experience.",
        features: [
            "Up to 15 pages",
            "Bespoke website design",
            "Advanced functionality",
            "Custom integrations",
            "Performance optimization",
            "Priority support",
        ],
        cta: "Choose Elite",
    },
    {
        id: "bespoke",
        num: "05",
        name: "Bespoke",
        price: "Custom Pricing",
        tagline: "For unique projects with specific requirements.",
        features: [
            "Fully customized scope",
            "Custom functionality",
            "Dedicated project planning",
            "Advanced integrations",
            "Tailored development",
        ],
        cta: "Discuss Your Project",
    },
];

export const COMPARISON = {
    columns: ["Essential", "Business", "Premium", "Elite", "Bespoke"],
    rows: [
        {
            label: "Pages included",
            values: ["Single-page site", "Up to 5 pages", "Up to 10 pages", "Up to 15 pages", "Fully custom scope"],
        },
        {
            label: "Custom design",
            values: ["Essential layout", "Custom design", "Premium UI/UX", "Bespoke design", "Fully bespoke"],
        },
        { label: "Responsive design", values: ["Yes", "Yes", "Yes", "Yes", "Yes"] },
        {
            label: "Contact section / form",
            values: ["Basic contact section", "Contact form", "Contact form", "Contact form", "Custom enquiry flow"],
        },
        { label: "WhatsApp integration", values: ["Yes", "Yes", "Yes", "Yes", "On request"] },
        { label: "SEO setup", values: ["Basic", "Basic", "Full optimization", "Advanced", "Tailored"] },
        { label: "Social media integration", values: ["—", "Yes", "Yes", "On request", "On request"] },
        { label: "Advanced animations", values: ["—", "—", "Yes", "Yes", "On request"] },
        { label: "Blog or portfolio", values: ["—", "—", "Yes", "Yes", "On request"] },
        { label: "Analytics integration", values: ["—", "—", "Yes", "On request", "On request"] },
        { label: "Custom integrations", values: ["—", "—", "—", "Yes", "Yes"] },
        { label: "Performance optimization", values: ["—", "—", "—", "Yes", "On request"] },
        { label: "Priority support", values: ["—", "—", "—", "Yes", "Dedicated planning"] },
    ],
};

export const PRICING_DISCLAIMER =
    "Package inclusions are proposed defaults and can be tailored to your project. Domain, hosting, maintenance and applicable taxes are subject to the final quotation unless explicitly confirmed as included.";

export const WEBSITE_TYPES = [
    "Business Website",
    "Restaurant & Cafe Website",
    "Hotel & Hospitality Website",
    "Artist / Personal Portfolio",
    "Landing Page",
    "Custom Web Development",
    "Not sure yet",
];

export const PACKAGE_OPTIONS = [
    "Essential — ₹2,999",
    "Business — ₹9,999",
    "Premium — ₹19,999",
    "Elite — ₹34,999",
    "Bespoke — Custom Pricing",
    "Not sure yet",
];

export const BUDGET_OPTIONS = [
    "Under ₹10,000",
    "₹10,000 – ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 or more",
];

export const SOCIALS = [{ name: "Instagram", href: SITE.instagramUrl }];
