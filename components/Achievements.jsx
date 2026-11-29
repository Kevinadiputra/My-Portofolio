"use client";

import { useEffect, useMemo, useState } from "react";
import { Award, ExternalLink, X, Eye, Calendar, Building2 } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import PortfolioImage from "@/components/PortfolioImage";

function parseBulletPoints(text) {
    if (!text) return [];
    const lines = String(text)
        .split(/\r?\n/)
        .map((line) => line.replace(/^[•\-\*]\s*/, "").trim())
        .filter(Boolean);
    return lines;
}

export default function Achievements() {
    const { achievements } = useProfile();
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [previewDoc, setPreviewDoc] = useState(null);

    const publishedAchievements = useMemo(
        () => (achievements || []).filter((a) => a.isPublished !== false),
        [achievements]
    );

    const categories = useMemo(() => {
        const unique = Array.from(
            new Set(publishedAchievements.map((a) => a.category).filter(Boolean))
        );
        return ["all", ...unique];
    }, [publishedAchievements]);

    const filtered = useMemo(() => {
        if (selectedCategory === "all") return publishedAchievements;
        return publishedAchievements.filter((a) => a.category === selectedCategory);
    }, [publishedAchievements, selectedCategory]);

    useEffect(() => {
        if (!previewDoc) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") setPreviewDoc(null);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [previewDoc]);

    if (!publishedAchievements || publishedAchievements.length === 0) {
        return null;
    }

    const isSingle = filtered.length === 1;

    return (
        <section
            id="achievements"
            className="relative bg-primary py-20 sm:py-24 text-ink border-b border-ink/10"
        >
            <div className="section-shell">
                {/* Section Header */}
                <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="section-kicker mb-2.5">04 / Honors & Recognition</p>
                        <h2 className="h2">Competitive & Academic Distinctions</h2>
                    </div>
                    <p className="section-copy">
                        Peer-reviewed outcomes from national data mining competitions and applied technical challenges.
                    </p>
                </div>

                {/* Category Filters (only when multiple categories exist) */}
                {categories.length > 2 && (
                    <div
                        role="tablist"
                        aria-label="Filter achievements by category"
                        className="mb-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-ink/10 pb-3"
                    >
                        {categories.map((cat) => {
                            const isActive = selectedCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`py-1.5 text-sm font-medium border-b-2 transition-colors min-h-[40px] ${
                                        isActive
                                            ? "border-accent text-ink"
                                            : "border-transparent text-ink-muted hover:text-ink"
                                    }`}
                                >
                                    {cat === "all" ? "All Honors" : cat}
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Single Featured Achievement Spread vs. Multi-Item List */}
                <div className={isSingle ? "space-y-8" : "grid gap-8 md:grid-cols-2"}>
                    {filtered.map((item, index) => {
                        const certImage = item.certificateImageUrl || item.certificate_image_url;
                        const evidenceImage = item.evidenceImageUrl || item.evidence_image_url;
                        const credentialUrl = item.credentialUrl || item.credential_url;
                        const projectUrl = item.projectUrl || item.project_url;
                        const eventName = item.eventName || item.event_name;
                        const bulletPoints = parseBulletPoints(
                            item.shortDescription || item.short_description
                        );
                        const displayMedia = evidenceImage || certImage;

                        if (isSingle) {
                            return (
                                <article
                                    key={item.id || index}
                                    className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start border-t border-b border-ink/10 py-8 sm:py-10"
                                >
                                    <div className={displayMedia ? "lg:col-span-7 space-y-5" : "lg:col-span-12 space-y-5"}>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
                                            <span className="inline-flex items-center gap-1.5 text-accent font-medium">
                                                <Award size={14} />
                                                <span>{item.award || "Award"}</span>
                                            </span>
                                            <span className="text-ink-subtle">·</span>
                                            <span className="text-ink-muted">{item.level || "National"}</span>
                                            <span className="text-ink-subtle">·</span>
                                            <span className="inline-flex items-center gap-1 text-ink-subtle">
                                                <Calendar size={12} />
                                                <span>{item.year || "2026"}</span>
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
                                                {item.title}
                                            </h3>
                                            {(eventName || item.organizer) && (
                                                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-ink-muted">
                                                    {eventName && (
                                                        <span className="font-medium text-ink">{eventName}</span>
                                                    )}
                                                    {item.organizer && (
                                                        <span className="inline-flex items-center gap-1.5 text-ink-subtle">
                                                            <Building2 size={13} />
                                                            <span>{item.organizer}</span>
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {bulletPoints.length > 1 ? (
                                            <ul className="space-y-2.5 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                                {bulletPoints.map((point, pIdx) => (
                                                    <li key={pIdx} className="flex items-start gap-2.5">
                                                        <span
                                                            aria-hidden="true"
                                                            className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2"
                                                        />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                                                {bulletPoints[0] || item.detailedDescription}
                                            </p>
                                        )}

                                        {/* Actions */}
                                        <div className="pt-2 flex flex-wrap items-center gap-3">
                                            {certImage && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setPreviewDoc({
                                                            title: item.title,
                                                            image: certImage,
                                                        })
                                                    }
                                                    className="btn btn-sm btn-tertiary"
                                                >
                                                    <Eye size={14} />
                                                    <span>View Certificate</span>
                                                </button>
                                            )}
                                            {credentialUrl && (
                                                <a
                                                    href={credentialUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-accent hover:underline py-1.5"
                                                >
                                                    <span>Verify Credential</span>
                                                    <ExternalLink size={13} />
                                                </a>
                                            )}
                                            {projectUrl && (
                                                <a
                                                    href={projectUrl}
                                                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-ink-muted hover:text-accent transition-colors py-1.5"
                                                >
                                                    <span>Related Case Study &rarr;</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    {displayMedia && (
                                        <div className="lg:col-span-5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setPreviewDoc({
                                                        title: item.title,
                                                        image: displayMedia,
                                                    })
                                                }
                                                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md bg-secondary border border-ink/12 hover:border-accent/50 transition-colors text-left"
                                                aria-label={`Inspect documentation image for ${item.title}`}
                                            >
                                                <PortfolioImage
                                                    src={displayMedia}
                                                    alt={`${item.title} documentation`}
                                                    fill
                                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                                                />
                                            </button>
                                            <div className="mt-2 flex items-center justify-between text-xs text-ink-subtle font-mono">
                                                <span>{evidenceImage ? "Competition documentation" : "Certificate record"}</span>
                                                <span>Click to enlarge</span>
                                            </div>
                                        </div>
                                    )}
                                </article>
                            );
                        }

                        return (
                            <article
                                key={item.id || index}
                                className="flex flex-col justify-between rounded-md border border-ink/12 bg-secondary/70 p-6"
                            >
                                <div className="space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                        <span className="text-accent font-medium">
                                            {item.award || "Award"} · {item.level || "National"}
                                        </span>
                                        <span className="text-ink-subtle">{item.year || "2026"}</span>
                                    </div>

                                    <h3 className="font-display text-lg font-semibold text-ink leading-snug">
                                        {item.title}
                                    </h3>

                                    {eventName && (
                                        <p className="text-xs text-ink-muted font-medium">
                                            {eventName}
                                            {item.organizer ? ` — ${item.organizer}` : ""}
                                        </p>
                                    )}

                                    {bulletPoints.length > 1 ? (
                                        <ul className="space-y-1.5 text-sm text-ink-muted leading-relaxed pt-1">
                                            {bulletPoints.map((point, pIdx) => (
                                                <li key={pIdx} className="flex items-start gap-2">
                                                    <span
                                                        aria-hidden="true"
                                                        className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2"
                                                    />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {bulletPoints[0]}
                                        </p>
                                    )}
                                </div>

                                {(certImage || credentialUrl || projectUrl) && (
                                    <div className="mt-5 pt-4 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                                        <div className="flex items-center gap-4">
                                            {certImage && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setPreviewDoc({
                                                            title: item.title,
                                                            image: certImage,
                                                        })
                                                    }
                                                    className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors py-1 font-medium"
                                                >
                                                    <Eye size={13} />
                                                    <span>Certificate</span>
                                                </button>
                                            )}
                                            {credentialUrl && (
                                                <a
                                                    href={credentialUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 text-accent hover:underline py-1 font-medium"
                                                >
                                                    <span>Verify</span>
                                                    <ExternalLink size={12} />
                                                </a>
                                            )}
                                        </div>
                                        {projectUrl && (
                                            <a
                                                href={projectUrl}
                                                className="text-ink-muted hover:text-accent transition-colors py-1"
                                            >
                                                Case Study &rarr;
                                            </a>
                                        )}
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>

            {/* Certificate / Documentation Modal */}
            {previewDoc && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
                    onClick={() => setPreviewDoc(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={previewDoc.title}
                >
                    <div
                        className="relative max-w-3xl w-full rounded-md bg-secondary border border-ink/15 p-4 sm:p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-ink/10 pb-3 mb-4 gap-4">
                            <span className="font-mono text-xs text-accent uppercase tracking-wider">
                                Documentation Preview
                            </span>
                            <button
                                type="button"
                                onClick={() => setPreviewDoc(null)}
                                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] text-ink-muted hover:text-ink rounded-md border border-ink/10 transition-colors"
                                aria-label="Close preview"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <h4 className="font-display font-semibold text-ink text-base mb-3">
                            {previewDoc.title}
                        </h4>
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-primary border border-ink/10 flex items-center justify-center">
                            {previewDoc.image?.endsWith(".pdf") ? (
                                <iframe
                                    src={previewDoc.image}
                                    title={previewDoc.title}
                                    className="w-full h-full border-0"
                                />
                            ) : (
                                <PortfolioImage
                                    src={previewDoc.image}
                                    alt={previewDoc.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 768px"
                                    className="object-contain"
                                />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
