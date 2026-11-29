"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import PortfolioImage from "@/components/PortfolioImage";

const NAV_ITEMS = [
    { name: "About", href: "#about", id: "about" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Capabilities", href: "#skills", id: "skills" },
    { name: "Achievements", href: "#achievements", id: "achievements" },
    { name: "Credentials", href: "#certificates", id: "certificates" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Contact", href: "#contact", id: "contact" },
];

const HEADER_OFFSET = 72;

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const router = useRouter();
    const pathname = usePathname();
    const { profile, siteSettings } = useProfile();

    const isProgrammaticScroll = useRef(false);
    const scrollLockTimeout = useRef(null);

    const updateActiveSectionOnScroll = useCallback(() => {
        if (pathname !== "/" || isProgrammaticScroll.current) return;

        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        if (scrollY < 80) {
            setActiveSection("home");
            return;
        }

        if (windowHeight + scrollY >= documentHeight - 60) {
            setActiveSection("contact");
            return;
        }

        const triggerPoint = scrollY + HEADER_OFFSET + 40;
        let currentSection = "home";

        for (const item of NAV_ITEMS) {
            const el = document.getElementById(item.id);
            if (!el) continue;

            const top = el.offsetTop;
            const height = el.offsetHeight;

            if (triggerPoint >= top && triggerPoint < top + height) {
                currentSection = item.id;
                break;
            }
        }

        setActiveSection(currentSection);
    }, [pathname]);

    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            const isScrolledNow = window.scrollY > 24;
            setScrolled((prev) => (prev !== isScrolledNow ? isScrolledNow : prev));

            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateActiveSectionOnScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();

        return () => window.removeEventListener("scroll", onScroll);
    }, [updateActiveSectionOnScroll]);

    useEffect(() => {
        if (pathname !== "/" || typeof window === "undefined") return;

        const hash = window.location.hash.replace("#", "");
        if (hash) {
            const match = NAV_ITEMS.find((item) => item.id === hash);
            if (match) {
                setActiveSection(match.id);
                const timer = setTimeout(() => {
                    const el = document.getElementById(match.id);
                    if (el) {
                        const targetY = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
                        window.scrollTo({ top: targetY, behavior: "smooth" });
                    }
                }, 120);
                return () => clearTimeout(timer);
            }
        }
    }, [pathname]);

    useEffect(() => {
        const handleHashOrPop = () => {
            if (pathname !== "/" || typeof window === "undefined") return;
            const hash = window.location.hash.replace("#", "");
            if (hash) {
                const match = NAV_ITEMS.find((item) => item.id === hash);
                if (match) {
                    setActiveSection(match.id);
                    const el = document.getElementById(match.id);
                    if (el) {
                        const targetY = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
                        window.scrollTo({ top: targetY, behavior: "smooth" });
                    }
                }
            } else if (window.scrollY < 80) {
                setActiveSection("home");
            }
        };

        window.addEventListener("popstate", handleHashOrPop);
        window.addEventListener("hashchange", handleHashOrPop);
        return () => {
            window.removeEventListener("popstate", handleHashOrPop);
            window.removeEventListener("hashchange", handleHashOrPop);
        };
    }, [pathname]);

    const handleNavigation = (item) => {
        setIsOpen(false);

        if (pathname !== "/") {
            router.push(item ? `/${item.href}` : "/");
            return;
        }

        isProgrammaticScroll.current = true;
        if (scrollLockTimeout.current) {
            clearTimeout(scrollLockTimeout.current);
        }
        scrollLockTimeout.current = setTimeout(() => {
            isProgrammaticScroll.current = false;
        }, 850);

        if (!item || item.id === "home") {
            setActiveSection("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
            window.history.pushState(null, "", "/");
            return;
        }

        setActiveSection(item.id);
        const element = document.getElementById(item.id);
        if (element) {
            const targetY = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
            window.scrollTo({ top: targetY, behavior: "smooth" });
            window.history.pushState(null, "", `#${item.id}`);
        }
    };

    const nameParts = (profile?.name || "Kevin Adiputra Mahesa").split(" ");
    const displayBrand = `${nameParts[0] || "Kevin"} ${nameParts[1] || "Adiputra"}`.trim();

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 ${
                scrolled
                    ? "bg-[#0b0d12] border-b border-ink/12"
                    : "bg-primary border-b border-ink/[0.06]"
            }`}
        >
            <div className="section-shell">
                <div className="flex items-center justify-between h-14 sm:h-16 gap-4">
                    <button
                        type="button"
                        onClick={() => handleNavigation({ id: "home", href: "#home" })}
                        className="flex items-center gap-2.5 text-left font-display text-sm sm:text-base font-semibold tracking-tight text-ink hover:text-accent transition-colors shrink-0 min-h-[44px]"
                        aria-label="Return to top of page"
                    >
                        {siteSettings?.logo_url ? (
                            <PortfolioImage
                                src={siteSettings.logo_url}
                                alt={siteSettings.site_name || profile?.name || "Logo"}
                                width={120}
                                height={28}
                                className="h-6 w-auto object-contain"
                            />
                        ) : (
                            <>
                                <span className="font-mono text-[11px] text-accent border border-accent/40 px-1.5 py-0.5 rounded-sm">
                                    KA
                                </span>
                                <span>{displayBrand}</span>
                            </>
                        )}
                    </button>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Primary navigation"
                        className="hidden lg:flex items-center gap-6"
                    >
                        {NAV_ITEMS.map((item) => {
                            const isActive = pathname === "/" && activeSection === item.id;
                            return (
                                <button
                                    type="button"
                                    key={item.id}
                                    onClick={() => handleNavigation(item)}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`relative py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                                        isActive
                                            ? "text-ink"
                                            : "text-ink-muted hover:text-ink"
                                    }`}
                                >
                                    {item.name}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute left-0 right-0 bottom-0.5 h-[2px] transition-opacity duration-150 ${
                                            isActive ? "bg-accent opacity-100" : "opacity-0"
                                        }`}
                                    />
                                </button>
                            );
                        })}
                    </nav>

                    {/* Mobile & Tablet Menu Toggle */}
                    <button
                        type="button"
                        className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-ink/15 bg-secondary text-ink hover:border-accent/50 hover:text-accent transition-colors"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>

                {/* Mobile & Tablet Navigation Drawer */}
                {isOpen && (
                    <div className="lg:hidden border-t border-ink/10 py-3">
                        <nav aria-label="Mobile navigation" className="grid gap-1">
                            {NAV_ITEMS.map((item, idx) => {
                                const isActive = pathname === "/" && activeSection === item.id;
                                return (
                                    <button
                                        type="button"
                                        key={item.id}
                                        onClick={() => handleNavigation(item)}
                                        aria-current={isActive ? "location" : undefined}
                                        className={`flex items-center justify-between px-3 py-3 text-left text-sm font-medium rounded-md transition-colors min-h-[44px] ${
                                            isActive
                                                ? "bg-secondary text-accent border border-accent/30"
                                                : "text-ink-muted hover:bg-secondary/70 hover:text-ink"
                                        }`}
                                    >
                                        <span>{item.name}</span>
                                        <span className="font-mono text-[11px] text-ink-subtle">
                                            0{idx + 1}
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
