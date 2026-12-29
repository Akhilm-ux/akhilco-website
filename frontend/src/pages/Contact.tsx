import SEO from "../components/SEO";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight, CheckCircle2, ChevronDown, Instagram, Loader2, Mail, Send } from "lucide-react";
import { Reveal, Tag } from "../components/anim";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { PACKAGE_OPTIONS, SITE, WEBSITE_TYPES, emailLink, whatsappLink } from "../content/site";

const schema = z.object({
    fullName: z.string().min(2, "Please enter your name"),
    email: z.email("Please enter a valid email address"),
    phone: z.string().min(7, "Please enter a valid WhatsApp number"),
    businessName: z.string().optional(),
    websiteType: z.string().min(1, "Please choose a website type"),
    selectedPackage: z.string().min(1, "Please choose a package"),
    description: z.string().min(10, "Tell us a little more — at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

const inputCls =
    "w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-bone placeholder:text-bone/30 transition-colors focus:border-signal focus:outline-none";
const labelCls = "label text-bone/50";

const CONTACT_OPTIONS = [
    { id: "email", label: "Email", value: SITE.email, href: emailLink, external: false, Icon: Mail },
    { id: "whatsapp", label: "WhatsApp", value: SITE.phoneDisplay, href: whatsappLink(), external: true, Icon: WhatsAppIcon },
    { id: "instagram", label: "Instagram", value: SITE.instagramHandle, href: SITE.instagramUrl, external: true, Icon: Instagram },
];

/** Builds a prefilled WhatsApp enquiry from whatever the visitor has typed so far. */
function whatsappEnquiry(v: FormValues) {
    const lines = [
        "Hello Akhil & Co.! I'd like to discuss a website project.",
        v.fullName && `Name: ${v.fullName}`,
        v.businessName && `Business: ${v.businessName}`,
        v.websiteType && `Website type: ${v.websiteType}`,
        v.selectedPackage && `Package: ${v.selectedPackage}`,
        v.description && `Details: ${v.description}`,
    ].filter(Boolean);
    return whatsappLink(lines.join("\n"));
}

export default function Contact() {
    const [searchParams] = useSearchParams();
    const [submitted, setSubmitted] = useState<string | null>(null);

    const pkgParam = searchParams.get("package") ?? "";
    const matchedPackage = !pkgParam ? "" : PACKAGE_OPTIONS.find((p) => p.toLowerCase().startsWith(pkgParam.toLowerCase())) ?? "";

    const {
        register,
        handleSubmit,
        reset,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            fullName: "",
            email: "",
            phone: "",
            businessName: "",
            websiteType: "",
            selectedPackage: matchedPackage,
            description: "",
        },
    });

const onSubmit = async (values: FormValues) => {
    try {
        const response = await fetch("/api/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: values.fullName,
                email: values.email,
                phone: values.phone,
                business: values.businessName || "",
                websiteType: values.websiteType,
                package: values.selectedPackage,
                message: values.description,
                consent: "yes"
            })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Unable to submit your enquiry.");

        setSubmitted(values.fullName);
        reset();
        toast.success("Enquiry received!");
    } catch (error: unknown) {
        console.error("Enquiry error:", error);
        toast.error(error instanceof Error ? error.message : "Unable to submit your enquiry.");
    }
};

    const err = (msg?: string, testid?: string) =>
        msg ? (
            <p data-testid={testid} className="mt-1.5 text-xs text-red-400">
                {msg}
            </p>
        ) : null;

    return (
        <>
        <SEO title="Contact Akhil & Co. | Start a Website Project" description="Discuss your website with Akhil & Co. Get a quote for business websites, restaurant and hotel websites, artist portfolios, singer and musician websites, or custom web development." path="/contact" keywords="contact web designer India, website design quote, hire website developer, artist portfolio website quote, musician website design quote, business website enquiry" />
        <section className="page-head bg-ink !pb-20">
            <div className="shell">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <Tag>Contact</Tag>
                            <h1 data-testid="contact-heading" className="h-section mt-4 text-bone">
                                Let&apos;s build something meaningful<span className="text-signal">.</span>
                            </h1>
                            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/60 lg:text-[15px]">
                                Have an idea, a business or a project in mind? Let&apos;s turn it into a digital
                                experience.
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div data-testid="contact-studio-card" className="mt-8 border-t border-white/10">
                                {CONTACT_OPTIONS.map(({ id, label, value, href, external, Icon }) => (
                                    <a
                                        key={id}
                                        href={href}
                                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        data-testid={`contact-option-${id}`}
                                        className="group flex items-center gap-4 border-b border-white/10 py-4 transition-colors duration-300 hover:bg-white/[0.03]"
                                    >
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-signal transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
                                            <Icon className="h-4 w-4" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="label block text-bone/45">{label}</span>
                                            <span className="mt-1 block truncate text-sm font-semibold text-bone lg:text-[15px]">
                                                {value}
                                            </span>
                                        </span>
                                        <ArrowUpRight className="h-4 w-4 shrink-0 text-bone/35 transition-colors duration-300 group-hover:text-signal" />
                                    </a>
                                ))}
                            </div>
                            <p className="mt-6 text-[13px] leading-relaxed text-bone/50">
                                {SITE.name.replace(/\.$/, "")} — {SITE.studioLabel}. {SITE.location}.
                            </p>
                            <p className="label mt-3 text-bone/35">We usually reply within 1–2 business days</p>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-7">
                        <Reveal delay={0.08}>
                            <div className="rounded-xl border border-white/10 bg-ink2 p-5 sm:p-8">
                                {submitted ? (
                                    <div
                                        data-testid="contact-success-panel"
                                        className="flex min-h-[360px] flex-col items-center justify-center text-center"
                                    >
                                        <CheckCircle2 className="h-9 w-9 text-signal" />
                                        <h2 className="mt-5 font-display text-lg font-extrabold uppercase tracking-tight text-bone">
                                            Enquiry received
                                        </h2>
                                        <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-bone/60">
                                            Thanks{submitted ? `, ${submitted.split(" ")[0]}` : ""} — your brief is
                                            with the studio. We&apos;ll get back to you shortly.
                                        </p>
                                        <button
                                            type="button"
                                            data-testid="contact-success-reset"
                                            onClick={() => setSubmitted(null)}
                                            className="mt-6 rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-semibold text-bone transition-colors hover:border-signal hover:bg-signal"
                                        >
                                            Send another enquiry
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit(onSubmit)} noValidate data-testid="contact-form">
                                        <p className="label text-bone/45">Project enquiry</p>
                                        <div className="mt-6 grid gap-x-6 gap-y-6 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="fullName" className={labelCls}>
                                                    Name *
                                                </label>
                                                <input
                                                    id="fullName"
                                                    type="text"
                                                    placeholder="Your name"
                                                    data-testid="form-input-name"
                                                    className={inputCls}
                                                    {...register("fullName")}
                                                />
                                                {err(errors.fullName?.message, "form-error-name")}
                                            </div>
                                            <div>
                                                <label htmlFor="email" className={labelCls}>
                                                    Email *
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    placeholder="you@example.com"
                                                    data-testid="form-input-email"
                                                    className={inputCls}
                                                    {...register("email")}
                                                />
                                                {err(errors.email?.message, "form-error-email")}
                                            </div>
                                            <div>
                                                <label htmlFor="phone" className={labelCls}>
                                                    WhatsApp number *
                                                </label>
                                                <input
                                                    id="phone"
                                                    type="tel"
                                                    placeholder="+91 00000 00000"
                                                    data-testid="form-input-phone"
                                                    className={inputCls}
                                                    {...register("phone")}
                                                />
                                                {err(errors.phone?.message, "form-error-phone")}
                                            </div>
                                            <div>
                                                <label htmlFor="businessName" className={labelCls}>
                                                    Business name
                                                </label>
                                                <input
                                                    id="businessName"
                                                    type="text"
                                                    placeholder="Your business or brand"
                                                    data-testid="form-input-business"
                                                    className={inputCls}
                                                    {...register("businessName")}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="websiteType" className={labelCls}>
                                                    Website type *
                                                </label>
                                                <div className="relative">
                                                    <select
                                                        id="websiteType"
                                                        data-testid="form-select-type"
                                                        className={`${inputCls} appearance-none bg-ink2 pr-8`}
                                                        style={{ colorScheme: "dark", backgroundColor: "#17191f", color: "#faf9f6" }}
                                                        {...register("websiteType")}
                                                    >
                                                        <option value="" style={{ backgroundColor: "#17191f", color: "#faf9f6" }}>Select a type…</option>
                                                        {WEBSITE_TYPES.map((t) => (
                                                            <option key={t} value={t} style={{ backgroundColor: "#17191f", color: "#faf9f6" }}>
                                                                {t}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <ChevronDown className="pointer-events-none absolute right-1 top-3 h-4 w-4 text-bone/40" />
                                                </div>
                                                {err(errors.websiteType?.message, "form-error-type")}
                                            </div>
                                            <div>
                                                <label htmlFor="selectedPackage" className={labelCls}>
                                                    Selected package *
                                                </label>
                                                <div className="relative">
                                                    <select
                                                        id="selectedPackage"
                                                        data-testid="form-select-package"
                                                        className={`${inputCls} appearance-none bg-ink2 pr-8`}
                                                        style={{ colorScheme: "dark", backgroundColor: "#17191f", color: "#faf9f6" }}
                                                        {...register("selectedPackage")}
                                                    >
                                                        <option value="" style={{ backgroundColor: "#17191f", color: "#faf9f6" }}>Select a package…</option>
                                                        {PACKAGE_OPTIONS.map((p) => (
                                                            <option key={p} value={p} style={{ backgroundColor: "#17191f", color: "#faf9f6" }}>
                                                                {p}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <ChevronDown className="pointer-events-none absolute right-1 top-3 h-4 w-4 text-bone/40" />
                                                </div>
                                                {err(errors.selectedPackage?.message, "form-error-package")}
                                            </div>
                                            <div className="sm:col-span-2">
                                                <label htmlFor="description" className={labelCls}>
                                                    Project details *
                                                </label>
                                                <textarea
                                                    id="description"
                                                    rows={4}
                                                    placeholder="What are you building, who is it for, any references or deadlines…"
                                                    data-testid="form-textarea-details"
                                                    className={`${inputCls} resize-none`}
                                                    {...register("description")}
                                                />
                                                {err(errors.description?.message, "form-error-description")}
                                            </div>
                                        </div>
                                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                data-testid="contact-form-submit-button"
                                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-signal-hover disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                        Sending…
                                                    </>
                                                ) : (
                                                    <>
                                                        Submit Enquiry
                                                        <Send className="h-3.5 w-3.5" />
                                                    </>
                                                )}
                                            </button>
                                            <button
                                                type="button"
                                                data-testid="contact-whatsapp-enquiry-button"
                                                onClick={() =>
                                                    window.open(whatsappEnquiry(getValues()), "_blank", "noopener,noreferrer")
                                                }
                                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[13px] font-semibold text-bone transition-colors duration-300 hover:border-[#25D366] hover:text-[#25D366]"
                                            >
                                                <WhatsAppIcon className="h-4 w-4" />
                                                Send via WhatsApp
                                            </button>
                                        </div>
                                        <p className="mt-4 text-center text-[11px] leading-relaxed text-bone/35">
                                            Your details are used only to reply to this enquiry.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}
