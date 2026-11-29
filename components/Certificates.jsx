"use client";

import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { useCertificates } from "@/context/CertificatesContext";
import PortfolioImage from "@/components/PortfolioImage";

const Certificates = () => {
    const { certificates, loading } = useCertificates();
    const [activeFilter, setActiveFilter] = useState("all");

    const categories = useMemo(() => {
        const set = new Set();
        (certificates || []).forEach((c) => {
            if (c.category) set.add(c.category);
        });
        return ["all", "featured", ...Array.from(set)];
    }, [certificates]);

    const sortedCertificates = useMemo(() => {
        const list = [...(certificates || [])].sort((a, b) => {
            if (
                a.displayOrder !== undefined &&
                b.displayOrder !== undefined &&
                a.displayOrder !== b.displayOrder
            ) {
                return a.displayOrder - b.displayOrder;
            }
            const dateA = parseInt(a.date, 10) || 0;
            const dateB = parseInt(b.date, 10) || 0;
            return dateB - dateA;
        });

        if (activeFilter === "all") return list;
        if (activeFilter === "featured") return list.filter((c) => c.featured);
        return list.filter((c) => c.category === activeFilter);
    }, [certificates, activeFilter]);

    const featuredCertificates = useMemo(() => {
        if (activeFilter !== "all") return [];
        return sortedCertificates.filter((c) => c.featured);
    }, [sortedCertificates, activeFilter]);

    const directoryCertificates = useMemo(() => {
        if (activeFilter !== "all") return sortedCertificates;
        return sortedCertificates.filter((c) => !c.featured);
    }, [sortedCertificates, activeFilter]);

    if (loading) {
        return (
            <section id="certificates" className="relative bg-secondary py-20 sm:py-24 text-ink border-b border-ink/10">
                <div className="section-shell grid gap-6 md:grid-cols-3">
                    {[0, 1, 2].map((item) => (
                        <div key={item} className="skeleton h-56" />
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section id="certificates" className="relative bg-secondary py-20 sm:py-24 text-ink border-b border-ink/10">
            <div className="section-shell">
                {/* Section Header */}
                <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="section-kicker mb-2.5">05 / Credentials</p>
                        <h2 className="h2">Verified Certifications & Training</h2>
                    </div>
                    <p className="section-copy">
                        Industry and technical credentials covering Apache Airflow orchestration, machine learning systems, data processing, and SQL.
                    </p>
                </div>

                {/* Hairline Filter Bar */}
                <div
                    role="tablist"
                    aria-label="Filter certificates by domain"
                    className="mb-10 flex flex-wrap gap-x-5 gap-y-2 border-b border-ink/10 pb-3"
                >
                    {categories.map((cat) => {
                        const isActive = activeFilter === cat;
                        const label =
                            cat === "all"
                                ? `All Credentials (${certificates?.length || 0})`
                                : cat === "featured"
                                ? "Core Highlights"
                                : cat;
                        return (
                            <button
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`py-1.5 text-sm font-medium border-b-2 transition-colors min-h-[40px] ${
                                    isActive
                                        ? "border-accent text-ink"
                                        : "border-transparent text-ink-muted hover:text-ink"
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>

                {/* Featured Highlights (3-column editorial cards) */}
                {featuredCertificates.length > 0 && (
                    <div className="mb-12">
                        <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle mb-5">
                            Primary Certifications
                        </h3>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {featuredCertificates.map((certificate) => {
                                const hasUrl = Boolean(certificate.credentialUrl);
                                const hasImage =
                                    certificate.image &&
                                    !String(certificate.image).startsWith("/api/placeholder");

                                return (
                                    <article
                                        key={certificate.id || certificate.title}
                                        className="flex flex-col justify-between p-5 sm:p-6 rounded-md bg-primary border border-ink/12 hover:border-accent/45 transition-colors"
                                    >
                                        <div>
                                            {hasImage && (
                                                <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-sm border border-ink/10 bg-secondary">
                                                    <PortfolioImage
                                                        src={certificate.image}
                                                        alt={certificate.title}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 33vw"
                                                        className="object-cover object-top"
                                                    />
                                                </div>
                                            )}

                                            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-subtle mb-2.5">
                                                <span className="text-accent">
                                                    {certificate.category || "Credential"}
                                                </span>
                                                <span>{certificate.issued}</span>
                                            </div>

                                            <h4 className="font-display text-base sm:text-lg font-semibold text-ink leading-snug">
                                                {certificate.title}
                                            </h4>

                                            <p className="text-xs sm:text-sm text-ink-muted mt-1">
                                                {certificate.issuer}
                                            </p>

                                            {certificate.description && (
                                                <p className="text-xs sm:text-[13px] leading-relaxed text-ink-muted mt-3 line-clamp-3">
                                                    {certificate.description}
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-5 pt-3.5 border-t border-ink/10 flex items-center justify-between gap-3 text-xs">
                                            {certificate.credentialId ? (
                                                <span className="font-mono text-ink-subtle truncate max-w-[140px]">
                                                    ID: {certificate.credentialId}
                                                </span>
                                            ) : (
                                                <span className="font-mono text-ink-subtle">Verified</span>
                                            )}

                                            {hasUrl && (
                                                <a
                                                    href={certificate.credentialUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-accent hover:underline font-medium shrink-0 py-1"
                                                >
                                                    <span>Verify</span>
                                                    <ExternalLink size={12} />
                                                </a>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Scannable Credential Ledger */}
                {directoryCertificates.length > 0 && (
                    <div>
                        {featuredCertificates.length > 0 && (
                            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle mb-4">
                                Complete Credential Archive
                            </h3>
                        )}
                        <div className="grid md:grid-cols-2 gap-x-10 divide-y divide-ink/10 border-t border-b border-ink/10 md:border-t-0 md:divide-y-0">
                            {directoryCertificates.map((certificate) => {
                                const hasUrl = Boolean(certificate.credentialUrl);
                                return (
                                    <div
                                        key={certificate.id || certificate.title}
                                        className="py-4 md:border-t md:border-ink/10 flex items-start justify-between gap-4"
                                    >
                                        <div className="min-w-0 space-y-1">
                                            <h4 className="font-display text-sm sm:text-base font-medium text-ink leading-snug">
                                                {certificate.title}
                                            </h4>
                                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-ink-muted">
                                                <span>{certificate.issuer}</span>
                                                <span className="text-ink-subtle">·</span>
                                                <span className="font-mono text-ink-subtle">
                                                    {certificate.issued}
                                                </span>
                                                {certificate.credentialId && (
                                                    <>
                                                        <span className="text-ink-subtle hidden sm:inline">·</span>
                                                        <span className="font-mono text-[11px] text-ink-subtle hidden sm:inline">
                                                            {certificate.credentialId}
                                                        </span>
                                                    </>
                                                )}
                                            </div>
                                        </div>

                                        {hasUrl ? (
                                            <a
                                                href={certificate.credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline shrink-0 py-1.5"
                                                aria-label={`Verify ${certificate.title}`}
                                            >
                                                <span>Verify</span>
                                                <ExternalLink size={12} />
                                            </a>
                                        ) : (
                                            <span className="font-mono text-[11px] text-ink-subtle shrink-0 py-1.5">
                                                Archived
                                            </span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Certificates;
