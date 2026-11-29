"use client";

import { ArrowUp, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";

const Footer = () => {
    const { profile, siteSettings } = useProfile();
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Capabilities", href: "#skills" },
        { name: "Achievements", href: "#achievements" },
        { name: "Credentials", href: "#certificates" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
    ];

    const scrollToSection = (href) => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    const email = profile?.email || "kevinadiputra66@gmail.com";
    const phone = profile?.phone || "+62 821-8185-7340";
    const githubUrl =
        siteSettings?.social_links?.github ||
        profile?.github ||
        "https://github.com/Kevinadiputra";
    const linkedinUrl =
        siteSettings?.social_links?.linkedin ||
        profile?.linkedin ||
        "https://www.linkedin.com/in/kevin-adiputra-mahesa";

    return (
        <footer className="border-t border-ink/10 bg-primary">
            <div className="section-shell">
                <div className="grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
                    <div className="space-y-4">
                        <div className="font-display text-lg font-semibold text-ink">
                            {profile?.name || "Kevin Adiputra Mahesa"}
                        </div>
                        <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                            {siteSettings?.footer_text ||
                                profile?.bio ||
                                "Computer Systems undergraduate at Universitas Sriwijaya building predictive machine learning models, spatial analytics dashboards, and reproducible MLOps workflows."}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-ink-muted pt-1">
                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                            >
                                <Github size={14} />
                                <span>GitHub</span>
                            </a>
                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                            >
                                <Linkedin size={14} />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href={`mailto:${email}`}
                                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                            >
                                <Mail size={14} />
                                <span>Email</span>
                            </a>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                            Navigation
                        </h3>
                        <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                            {quickLinks.map((link) => (
                                <button
                                    type="button"
                                    key={link.name}
                                    onClick={() => scrollToSection(link.href)}
                                    className="text-left text-xs sm:text-sm text-ink-muted transition-colors hover:text-accent py-0.5"
                                >
                                    {link.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                            Contact
                        </h3>
                        <div className="grid gap-2.5 text-xs sm:text-sm text-ink-muted">
                            <a
                                href={`mailto:${email}`}
                                className="flex items-center gap-2.5 hover:text-accent transition-colors min-w-0"
                            >
                                <Mail size={14} className="text-accent shrink-0" />
                                <span className="truncate">{email}</span>
                            </a>
                            <a
                                href={`tel:${phone.replace(/\s|-/g, "")}`}
                                className="flex items-center gap-2.5 hover:text-accent transition-colors"
                            >
                                <Phone size={14} className="text-accent shrink-0" />
                                <span>{phone}</span>
                            </a>
                            <p className="flex items-center gap-2.5">
                                <MapPin size={14} className="text-accent shrink-0" />
                                <span>{profile?.location || "Palembang, Indonesia"}</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-ink/10 py-6">
                    <p className="text-xs text-ink-subtle">
                        © {currentYear} {siteSettings?.site_name || profile?.name || "Kevin Adiputra Mahesa"}.
                    </p>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="inline-flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-accent py-1"
                    >
                        <span>Back to top</span>
                        <ArrowUp size={13} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
