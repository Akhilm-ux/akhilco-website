import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Instagram, Mail } from "lucide-react";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { NAV_LINKS, SITE, emailLink, whatsappLink } from "../content/site";
import { EASE } from "./anim";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (window as any).__lenis;
    if (open) lenis?.stop?.();
    else lenis?.start?.();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between lg:h-[68px]">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`nav-link-${l.to === "/" ? "home" : l.to.slice(1)}`}
                className={({ isActive }) =>
                  `text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive ? "text-bone" : "text-bone/55 hover:text-bone"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-whatsapp"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-bone transition-colors duration-300 hover:border-[#25D366] hover:text-[#25D366]"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              data-testid="nav-cta-start-project"
              className="hidden items-center gap-1.5 rounded-full bg-signal px-4 py-2 text-xs font-semibold text-white transition-colors duration-300 hover:bg-signal-hover sm:inline-flex"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              data-testid="nav-mobile-menu-button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-bone lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-ink lg:hidden"
          >
            <div className="shell flex flex-1 flex-col justify-center pt-20">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 + i * 0.05 }}
                >
                  <NavLink
                    to={l.to}
                    data-testid={`mobile-nav-link-${l.to === "/" ? "home" : l.to.slice(1)}`}
                    className={({ isActive }) =>
                      `block border-b border-white/10 py-3.5 font-display text-xl font-bold uppercase tracking-tight ${
                        isActive ? "text-signal" : "text-bone"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="shell flex flex-col gap-3 pb-24 text-sm text-bone/65"
            >
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-nav-whatsapp"
                className="inline-flex items-center gap-2.5"
              >
                <WhatsAppIcon className="h-4 w-4 text-signal" />
                {SITE.phoneDisplay}
              </a>
              <a href={emailLink} data-testid="mobile-nav-email" className="inline-flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-signal" />
                {SITE.email}
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-nav-instagram"
                className="inline-flex items-center gap-2.5"
              >
                <Instagram className="h-4 w-4 text-signal" />
                {SITE.instagramHandle}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
