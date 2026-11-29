"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Briefcase,
    Calendar,
    MapPin,
    ExternalLink,
    ChevronRight,
    X,
    ChevronLeft,
    CheckCircle2,
    GraduationCap,
    Building2,
    ArrowUpRight,
} from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import PortfolioImage from "@/components/PortfolioImage";

export default function Experience() {
    const { experiences, education } = useProfile();
    const [selectedExp, setSelectedExp] = useState(null);
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const publishedExperiences = useMemo(
        () => (experiences || []).filter((e) => e.isPublished !== false),
        [experiences]
    );

    useEffect(() => {
        if (typeof window === "undefined") return;
        const params = new URLSearchParams(window.location.search);
        const expSlug = params.get("exp");
        if (expSlug && publishedExperiences.length > 0) {
            const found = publishedExperiences.find(
                (e) => e.slug === expSlug || String(e.id) === expSlug
            );
            if (found) {
                setSelectedExp(found);
            }
        }
    }, [publishedExperiences]);

    function openExperienceDetail(exp) {
        setSelectedExp(exp);
        if (typeof window !== "undefined") {
            const url = new URL(window.location.href);
            url.searchParams.set("exp", exp.slug || exp.id);
            window.history.pushState({}, "", url.toString());
        }
    }

    function closeExperienceDetail() {
        setSelectedExp(null);
        setLightboxIndex(null);
        if (typeof window !== "undefined") {
            const url = new URL(window.location.href);
            url.searchParams.delete("exp");
            window.history.pushState({}, "", url.toString());
        }
    }

    return (
        <section
            id="experience"
            className="relative bg-primary py-20 sm:py-24 text-ink border-b border-ink/10"
        >
            <div className="section-shell">
                {/* Section Header */}
                <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="section-kicker mb-2.5">06 / Experience & Education</p>
                        <h2 className="h2">Industry, Community & Academic Record</h2>
                    </div>
                    <p className="section-copy">
                        Engineering internship work, developer community leadership, and formal Computer Systems training at Universitas Sriwijaya.
                    </p>
                </div>

                {/* Chronological Experience Ledger */}
                <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
                    {publishedExperiences.map((exp, index) => {
                        const isCurrent = Boolean(exp.isCurrent || exp.is_current);
                        const logo = exp.logoUrl || exp.logo_url;
                        const achievementsList = Array.isArray(exp.achievements) ? exp.achievements : [];

                        return (
                            <article
                                key={exp.id || index}
                                className="py-8 sm:py-10 grid gap-5 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr] md:gap-10 items-start"
                            >
                                {/* Left Margin Column: Logo, Tenure, Location */}
                                <div className="flex items-start gap-3.5 md:flex-col md:gap-3">
                                    <div className="w-11 h-11 shrink-0 rounded-md border border-ink/15 bg-secondary flex items-center justify-center p-1.5 overflow-hidden">
                                        {logo ? (
                                            <PortfolioImage
                                                src={logo}
                                                alt={exp.organization || exp.company}
                                                width={40}
                                                height={40}
                                                className="w-full h-full object-contain"
                                            />
                                        ) : (
                                            <Briefcase size={18} className="text-accent" />
                                        )}
                                    </div>

                                    <div className="space-y-1 min-w-0">
                                        <div className="font-mono text-xs text-ink font-medium">
                                            {exp.period}
                                        </div>
                                        <div className="text-xs text-ink-muted">
                                            {exp.organizationType || exp.employmentType || "Organization"}
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-subtle">
                                            {exp.location && <span>{exp.location}</span>}
                                            {isCurrent && (
                                                <span className="font-mono text-[11px] text-accent">
                                                    · Active
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Right Content Column: Role, Outcomes, Stack */}
                                <div className="space-y-4 min-w-0">
                                    <div>
                                        <h3 className="font-display text-lg sm:text-xl font-semibold text-ink leading-snug">
                                            {exp.position || exp.role}
                                        </h3>
                                        <p className="text-sm font-medium text-accent mt-0.5">
                                            {exp.organization || exp.company}
                                        </p>
                                    </div>

                                    {(exp.description || exp.overview) && (
                                        <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.65] max-w-[64ch]">
                                            {exp.description || exp.overview}
                                        </p>
                                    )}

                                    {achievementsList.length > 0 && (
                                        <ul className="space-y-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                                            {achievementsList.map((item, aIdx) => (
                                                <li key={aIdx} className="flex items-start gap-2.5">
                                                    <span
                                                        aria-hidden="true"
                                                        className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5"
                                                    />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                                        {exp.technologies && exp.technologies.length > 0 ? (
                                            <div className="flex flex-wrap gap-1.5">
                                                {exp.technologies.slice(0, 6).map((tech, tIdx) => (
                                                    <span key={tIdx} className="chip">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span />
                                        )}

                                        <div className="flex items-center gap-4 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => openExperienceDetail(exp)}
                                                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-accent hover:underline py-1.5"
                                            >
                                                <span>Details</span>
                                                <ChevronRight size={14} />
                                            </button>
                                            {exp.slug && (
                                                <Link
                                                    href={`/experience/${exp.slug}`}
                                                    className="inline-flex items-center gap-1 text-xs text-ink-subtle hover:text-ink transition-colors py-1.5"
                                                >
                                                    <span>Full Page</span>
                                                    <ArrowUpRight size={13} />
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Academic Education Block */}
                {education && education.length > 0 && (
                    <div className="mt-14 pt-10 border-t border-ink/10">
                        <div className="flex items-center gap-2.5 mb-6">
                            <GraduationCap size={18} className="text-accent shrink-0" />
                            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                                Academic Education
                            </h3>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            {education.map((edu, idx) => (
                                <article
                                    key={edu.id || idx}
                                    className="rounded-md border border-ink/12 bg-secondary/70 p-6 space-y-3"
                                >
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-mono">
                                        <span className="text-accent font-medium">{edu.institution}</span>
                                        <span className="text-ink-subtle">{edu.period}</span>
                                    </div>
                                    <h4 className="font-display text-lg font-semibold text-ink">
                                        {edu.degree}
                                    </h4>
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                                        {edu.fieldOfStudy && <span>{edu.fieldOfStudy}</span>}
                                        {edu.gpa && (
                                            <span className="font-mono text-accent font-medium">
                                                · GPA {edu.gpa} / 4.00
                                            </span>
                                        )}
                                    </div>
                                    {edu.location && (
                                        <p className="flex items-center gap-1.5 text-xs text-ink-subtle">
                                            <MapPin size={12} className="text-accent shrink-0" />
                                            <span>{edu.location}</span>
                                        </p>
                                    )}
                                    {edu.description && (
                                        <p className="text-sm text-ink-muted leading-relaxed pt-2 border-t border-ink/10">
                                            {edu.description}
                                        </p>
                                    )}
                                </article>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Experience Detail Drawer */}
            {selectedExp && (
                <ExperienceDetailModal
                    exp={selectedExp}
                    onClose={closeExperienceDetail}
                    onOpenLightbox={(idx) => setLightboxIndex(idx)}
                />
            )}

            {/* Lightbox Modal */}
            {selectedExp && lightboxIndex !== null && selectedExp.gallery?.[lightboxIndex] && (
                <LightboxModal
                    gallery={selectedExp.gallery}
                    currentIndex={lightboxIndex}
                    onClose={() => setLightboxIndex(null)}
                    onNavigate={(newIdx) => setLightboxIndex(newIdx)}
                />
            )}
        </section>
    );
}

function ExperienceDetailModal({ exp, onClose, onOpenLightbox }) {
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === "Escape") onClose();
        }
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    const roles = exp.roles && exp.roles.length > 0 ? exp.roles : [];
    const gallery = exp.gallery || [];
    const links = exp.links || [];
    const isCurrent = Boolean(exp.isCurrent || exp.is_current);
    const logo = exp.logoUrl || exp.logo_url;

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end bg-black/80"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl bg-secondary border-l border-ink/15 h-full flex flex-col overflow-hidden"
            >
                <div className="flex items-center justify-between p-4 sm:px-6 border-b border-ink/10 bg-primary shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-ink hover:text-accent border border-ink/15 hover:border-accent/50 rounded-md px-3 min-h-[40px] bg-secondary transition-colors"
                    >
                        <ChevronLeft size={15} className="text-accent" />
                        <span>Back to Experience</span>
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-md border border-ink/15 text-ink-muted hover:text-ink transition-colors"
                        aria-label="Close modal"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8">
                    <div className="rounded-md border border-ink/12 bg-primary p-5 sm:p-6 space-y-4">
                        <div className="flex items-start gap-3.5">
                            <div className="w-12 h-12 rounded-md border border-ink/15 bg-secondary flex items-center justify-center shrink-0 p-1.5 overflow-hidden">
                                {logo ? (
                                    <PortfolioImage
                                        src={logo}
                                        alt={exp.organization || exp.company}
                                        width={44}
                                        height={44}
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <Building2 size={22} className="text-accent" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <h2
                                    id="experience-modal-title"
                                    className="font-display text-xl font-semibold text-ink leading-tight"
                                >
                                    {exp.organization || exp.company}
                                </h2>
                                <p className="text-sm text-accent mt-1">
                                    {exp.position || exp.role}
                                </p>
                            </div>
                        </div>

                        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-ink/10 text-xs">
                            <div>
                                <dt className="text-ink-subtle uppercase font-mono text-[10px]">Period</dt>
                                <dd className="text-ink font-medium mt-0.5 flex items-center gap-1.5">
                                    <Calendar size={12} className="text-accent" />
                                    <span>{exp.period}</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-ink-subtle uppercase font-mono text-[10px]">Location</dt>
                                <dd className="text-ink font-medium mt-0.5 flex items-center gap-1.5">
                                    <MapPin size={12} className="text-accent" />
                                    <span>{exp.location || "Indonesia"}</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-ink-subtle uppercase font-mono text-[10px]">Status</dt>
                                <dd className={`mt-0.5 font-medium ${isCurrent ? "text-accent" : "text-ink-muted"}`}>
                                    {isCurrent ? "Currently Active" : "Completed"}
                                </dd>
                            </div>
                        </dl>

                        {(exp.websiteUrl || exp.linkedinUrl) && (
                            <div className="flex flex-wrap gap-3 pt-3 border-t border-ink/10 text-xs">
                                {exp.websiteUrl && (
                                    <a
                                        href={exp.websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-accent hover:underline py-1"
                                    >
                                        <span>Organization Website</span>
                                        <ArrowUpRight size={13} />
                                    </a>
                                )}
                                {exp.linkedinUrl && (
                                    <a
                                        href={exp.linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-ink-muted hover:text-accent py-1"
                                    >
                                        <span>LinkedIn</span>
                                        <ArrowUpRight size={13} />
                                    </a>
                                )}
                            </div>
                        )}
                    </div>

                    {(exp.overview || exp.description) && (
                        <div className="space-y-2">
                            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                                Context & Scope
                            </h3>
                            <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                {exp.overview || exp.description}
                            </p>
                        </div>
                    )}

                    {roles.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                                Responsibilities & Outcomes
                            </h3>
                            <div className="space-y-4">
                                {roles.map((role, idx) => (
                                    <div
                                        key={role.id || idx}
                                        className="rounded-md border border-ink/10 bg-primary p-5 space-y-3"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h4 className="font-display text-base font-semibold text-ink">
                                                {role.position}
                                            </h4>
                                            <span className="font-mono text-xs text-ink-subtle">
                                                {role.period}
                                            </span>
                                        </div>

                                        {role.description && (
                                            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                                {role.description}
                                            </p>
                                        )}

                                        {role.responsibilities && role.responsibilities.length > 0 && (
                                            <ul className="space-y-1.5 pt-2 border-t border-ink/10 text-xs sm:text-sm text-ink-muted">
                                                {role.responsibilities.map((resp, rIdx) => (
                                                    <li key={rIdx} className="flex items-start gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                                                        <span>{resp}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {role.achievements && role.achievements.length > 0 && (
                                            <ul className="space-y-1.5 pt-2 border-t border-ink/10 text-xs sm:text-sm text-accent">
                                                {role.achievements.map((ach, aIdx) => (
                                                    <li key={aIdx} className="flex items-start gap-2">
                                                        <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                                                        <span>{ach}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {gallery.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                                Documentation ({gallery.length})
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {gallery.map((item, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => onOpenLightbox(idx)}
                                        className="group relative aspect-video bg-primary rounded-md border border-ink/12 overflow-hidden hover:border-accent transition-colors text-left"
                                    >
                                        <PortfolioImage
                                            src={item.url}
                                            alt={item.caption || "Activity documentation"}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 300px"
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {links.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                                References
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {links.map((link, idx) => (
                                    <a
                                        key={idx}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-ink/15 bg-primary hover:border-accent text-xs font-medium text-ink hover:text-accent transition-colors"
                                    >
                                        <ExternalLink size={13} />
                                        <span>{link.title || link.url}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function LightboxModal({ gallery = [], currentIndex = 0, onClose, onNavigate }) {
    const item = gallery[currentIndex] || {};

    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft" && currentIndex > 0) onNavigate(currentIndex - 1);
            if (e.key === "ArrowRight" && currentIndex < gallery.length - 1) onNavigate(currentIndex + 1);
        }
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [currentIndex, gallery.length, onClose, onNavigate]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
        >
            <div
                className="relative max-w-4xl w-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="w-full flex items-center justify-between text-xs font-mono text-ink-muted mb-3">
                    <span>
                        {currentIndex + 1} / {gallery.length}
                    </span>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-md border border-ink/20 text-ink hover:border-accent transition-colors"
                        aria-label="Close Lightbox"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="relative h-[65vh] w-full overflow-hidden rounded-md border border-ink/15 bg-primary">
                    <PortfolioImage
                        src={item.url}
                        alt={item.caption || "Enlarged view"}
                        fill
                        sizes="100vw"
                        className="object-contain"
                    />

                    {currentIndex > 0 && (
                        <button
                            type="button"
                            onClick={() => onNavigate(currentIndex - 1)}
                            className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md bg-primary/90 border border-ink/20 text-ink hover:border-accent transition-colors"
                            aria-label="Previous photo"
                        >
                            <ChevronLeft size={20} />
                        </button>
                    )}

                    {currentIndex < gallery.length - 1 && (
                        <button
                            type="button"
                            onClick={() => onNavigate(currentIndex + 1)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md bg-primary/90 border border-ink/20 text-ink hover:border-accent transition-colors"
                            aria-label="Next photo"
                        >
                            <ChevronRight size={20} />
                        </button>
                    )}
                </div>

                {item.caption && (
                    <p className="w-full mt-3 text-center text-xs sm:text-sm text-ink-muted">
                        {item.caption}
                    </p>
                )}
            </div>
        </div>
    );
}
