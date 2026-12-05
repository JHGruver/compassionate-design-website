"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";
import { EASE_OUT, EASE_SOFT, SPRING } from "@/lib/motion";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/labs", label: "Labs" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  // The menu is "open for" a specific path, so it closes by itself on navigation
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const isMobileMenuOpen = menuPath === pathname;
  const setIsMobileMenuOpen = (open: boolean | ((o: boolean) => boolean)) => {
    const next = typeof open === "function" ? open(isMobileMenuOpen) : open;
    setMenuPath(next ? pathname : null);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll and allow Escape to close while the menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-3 md:px-6"
      style={{ paddingTop: "max(env(safe-area-inset-top), 0.5rem)" }}
    >
      <nav
        className={cn(
          "max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between rounded-2xl md:rounded-3xl transition-all duration-500",
          isScrolled ? "glass py-2.5 md:py-3 mt-1 md:mt-2" : "py-4 md:py-5"
        )}
        style={{ transitionTimingFunction: "var(--motion-ease)" }}
      >
        {/* Logo */}
        <Link href="/" className="relative z-[60] min-w-0">
          <motion.div
            className="flex items-center gap-2.5 md:gap-3"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING.snappy}
          >
            <div className="relative w-8 h-8 md:w-9 md:h-9 rounded-lg overflow-hidden shrink-0">
              <Image
                src="/images/logos/compassionate-design-icon.png"
                alt="Compassionate Design"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="text-lg sm:text-xl md:text-2xl font-bold gradient-text truncate">
              Compassionate Design
            </span>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-foreground-muted hover:text-foreground transition-colors group py-1"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-accent-cyan transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            </Link>
          ))}
          <a href="https://calendly.com/jgruver/30min" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              Book a Call
            </Button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden relative z-[60] w-11 h-11 rounded-full neo-pill flex flex-col items-center justify-center gap-1.5"
          onClick={() => setIsMobileMenuOpen((o) => !o)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-pressed={isMobileMenuOpen}
        >
          <motion.span
            className="w-5 h-0.5 bg-foreground rounded-full"
            animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 4 : 0 }}
            transition={SPRING.snappy}
          />
          <motion.span
            className="w-5 h-0.5 bg-foreground rounded-full"
            animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -4 : 0 }}
            transition={SPRING.snappy}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-[55] flex flex-col items-center justify-center gap-6 px-6"
            style={{
              background: "radial-gradient(circle at 50% 0%, #1b1b28 0%, var(--background) 70%)",
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4, ease: EASE_SOFT } }}
            exit={{ opacity: 0, transition: { duration: 0.25, ease: EASE_SOFT } }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                className="w-full max-w-xs"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.08 + i * 0.07, duration: 0.6, ease: EASE_OUT } }}
                exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
              >
                <Link
                  href={link.href}
                  className="neo neo-interactive block text-center text-2xl font-bold text-foreground py-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              className="w-full max-w-xs pt-2"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.12 + navLinks.length * 0.07, duration: 0.6, ease: EASE_OUT } }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
            >
              <a
                href="https://calendly.com/jgruver/30min"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Button size="lg" className="w-full">
                  Book a Call
                </Button>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
