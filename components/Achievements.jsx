"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    Trophy,
    ExternalLink,
    Medal,
    Calendar,
    Building2,
    X,
    Eye,
    FileText,
    Image as ImageIcon,
    ArrowUpRight,
} from "lucide-react";
import { useProfile } from "@/context/ProfileContext";

const LEVEL_STYLES = {
    International: "border-white/20 text-white/90 bg-white/[0.05]",
    National: "border-accent/40 text-accent bg-accent/10",
    Regional: "border-white/15 text-white/80 bg-white/[0.04]",
    University: "border-white/15 text-white/75 bg-white/[0.03]",
};

function stripQueryAndHash(url) {
    return String(url || "").split(/[?#]/)[0].toLowerCase();
}

function isPdfUrl(url) {
    if (!url || typeof url !== "string") return false;
    return stripQueryAndHash(url).endsWith(".pdf");
}

function isLikelyImageUrl(url) {
    if (!url || typeof url !== "string") return false;
    const clean = stripQueryAndHash(url);
    if (clean.endsWith(".pdf")) return false;
    if (/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(clean)) return true;
    // Allow Next.js / Supabase storage URLs without explicit extension unless known non-image
    return clean.startsWith("http") || clean.startsWith("/");
}

function parseNarrativePoints(text) {
    if (!text || typeof text !== "string") return [];
    return text
        .split(/\r?\n/)
        .map((line) => line.replace(/^[•\-\*]\s*/, "").trim())
        .filter(Boolean);
}

function buildMediaItems(item) {
    const certUrl = item.certificateImageUrl || item.certificate_image_url || "";
    const evidenceUrl = item.evidenceImageUrl || item.evidence_image_url || "";
    const media = [];

    if (certUrl) {
        media.push({
            id: "certificate",
            label: isPdfUrl(certUrl) ? "Certificate (PDF)" : "Certificate",
            shortLabel: isPdfUrl(certUrl) ? "PDF Cert" : "Certificate",
            url: certUrl,
            kind: isPdfUrl(certUrl) ? "pdf" : isLikelyImageUrl(certUrl) ? "image" : "document",
            fit: "contain",
        });
    }

    if (evidenceUrl && evidenceUrl !== certUrl) {
        media.push({
            id: "evidence",
            label: "Documentation Photo",
            shortLabel: "Photo",
            url: evidenceUrl,
            kind: isPdfUrl(evidenceUrl) ? "pdf" : isLikelyImageUrl(evidenceUrl) ? "image" : "document",
            fit: "cover",
        });
    }

    return media;
}

export default function Achievements() {
    const { achievements } = useProfile();
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [modalState, setModalState] = useState(null);
    const lastTriggerRef = useRef(null);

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

    const closeModal = useCallback(() => {
        setModalState(null);
        if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === "function") {
            lastTriggerRef.current.focus();
            lastTriggerRef.current = null;
        }
    }, []);

    const openModal = useCallback((achievement, initialIndex = 0, triggerEl = null) => {
        const mediaItems = buildMediaItems(achievement);
        if (mediaItems.length === 0) return;
        lastTriggerRef.current = triggerEl;
        setModalState({
            title: achievement.title,
            subtitle: [achievement.eventName || achievement.event_name, achievement.year]
                .filter(Boolean)
                .join(" · "),
            mediaItems,
            activeIndex: Math.min(initialIndex, mediaItems.length - 1),
        });
    }, []);

    useEffect(() => {
        if (!modalState) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e) => {
            if (e.key === "Escape") closeModal();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [modalState, closeModal]);

    if (!publishedAchievements || publishedAchievements.length === 0) {
        return null;
    }

    const isSingleVisible = filtered.length === 1;

    return (
        <section
            id="achievements"
            className="relative bg-secondary/40 py-20 sm:py-24 text-white border-b border-white/[0.08]"
        >
            <div className="section-shell relative z-10">
                {/* Section Header */}
                <div className="mb-10 sm:mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-accent mb-2 block font-semibold">
                            03 / Honors &amp; Recognitions
                        </span>
                        <h2 className="h2 text-white">Achievements &amp; Awards</h2>
                    </div>
                    <p className="text-white/65 font-body text-sm sm:text-base leading-relaxed max-w-xl">
                        Competitive data mining awards, technology challenges, and academic distinctions with verified certificates and documentation.
                    </p>
                </div>

                {/* Category Filters */}
                {categories.length > 2 && (
                    <div
                        role="tablist"
                        aria-label="Filter achievements by category"
                        className="mb-8 sm:mb-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4"
                    >
                        {categories.map((cat) => {
                            const isActive = selectedCategory === cat;
                            const count =
                                cat === "all"
                                    ? publishedAchievements.length
                                    : publishedAchievements.filter((a) => a.category === cat).length;

                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider rounded-lg border transition-colors duration-150 ${
                                        isActive
                                            ? "border-accent/40 bg-accent/15 text-accent font-semibold"
                                            : "border-white/10 bg-primary/70 text-white/70 hover:border-white/25 hover:text-white"
                                    }`}
                                >
                                    <span>{cat === "all" ? "All Achievements" : cat}</span>
                                    <span
                                        className={`ml-1.5 text-[10px] ${
                                            isActive ? "text-accent/90" : "text-white/45"
                                        }`}
                                    >
                                        ({count})
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Adaptive Achievements Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {filtered.map((item, index) => (
                        <AchievementCard
                            key={item.id || index}
                            item={item}
                            spanFull={isSingleVisible}
                            onOpenPreview={(idx, trigger) => openModal(item, idx, trigger)}
                        />
                    ))}
                </div>
            </div>

            {/* Lightbox / Document Modal */}
            {modalState && (
                <AchievementPreviewModal
                    modalState={modalState}
                    onClose={closeModal}
                    onSelectMedia={(nextIdx) =>
                        setModalState((prev) => (prev ? { ...prev, activeIndex: nextIdx } : prev))
                    }
                />
            )}
        </section>
    );
}

function AchievementCard({ item, spanFull, onOpenPreview }) {
    const mediaItems = useMemo(() => buildMediaItems(item), [item]);
    const hasMedia = mediaItems.length > 0;
    const [activeMediaIdx, setActiveMediaIdx] = useState(0);
    const [failedUrls, setFailedUrls] = useState({});

    const safeIdx = Math.min(activeMediaIdx, Math.max(mediaItems.length - 1, 0));
    const currentMedia = mediaItems[safeIdx] || null;
    const currentFailed = currentMedia ? Boolean(failedUrls[currentMedia.url]) : false;

    const levelClass =
        LEVEL_STYLES[item.level] || "border-white/10 text-white/75 bg-white/[0.04]";
    const eventName = item.eventName || item.event_name;
    const credentialUrl = item.credentialUrl || item.credential_url;
    const projectUrl = item.projectUrl || item.project_url;
    const narrativePoints = useMemo(
        () => parseNarrativePoints(item.shortDescription || item.short_description),
        [item.shortDescription, item.short_description]
    );

    const cardSpanClass = hasMedia || spanFull ? "md:col-span-2" : "md:col-span-1";

    return (
        <article
            className={`rounded-xl border transition-colors duration-200 ${cardSpanClass} ${
                item.isFeatured || item.featured
                    ? "border-accent/35 bg-primary/80"
                    : "border-white/[0.08] bg-primary/60 hover:border-white/20"
            }`}
        >
            <div
                className={`p-5 sm:p-6 md:p-7 ${
                    hasMedia
                        ? "grid gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(240px,0.85fr)] lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)] md:items-start"
                        : "flex flex-col justify-between h-full"
                }`}
            >
                {/* Primary Text & Proof Metadata Column */}
                <div className="flex flex-col justify-between gap-5 min-w-0">
                    <div>
                        {/* Metadata Badges */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                            <div className="flex flex-wrap items-center gap-2">
                                <span
                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono font-medium border ${levelClass}`}
                                >
                                    <Medal size={11} aria-hidden="true" />
                                    <span>{item.level || "Award"}</span>
                                </span>

                                {item.award && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono text-amber-300 border border-amber-400/30 bg-amber-400/10">
                                        <Trophy size={11} aria-hidden="true" />
                                        <span>{item.award}</span>
                                    </span>
                                )}

                                {(item.isFeatured || item.featured) && (
                                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider font-semibold">
                                        Featured
                                    </span>
                                )}
                            </div>

                            <span className="text-xs font-mono text-white/55 inline-flex items-center gap-1">
                                <Calendar size={12} aria-hidden="true" />
                                <span>{item.year || "2024"}</span>
                            </span>
                        </div>

                        {/* Achievement Title */}
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                            {item.title}
                        </h3>

                        {/* Event & Organizer */}
                        {(eventName || item.organizer) && (
                            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-accent/90">
                                {eventName && <span>{eventName}</span>}
                                {item.organizer && (
                                    <>
                                        {eventName && <span className="hidden sm:inline text-white/30">·</span>}
                                        <span className="text-white/65 inline-flex items-center gap-1">
                                            <Building2 size={11} aria-hidden="true" />
                                            <span>{item.organizer}</span>
                                        </span>
                                    </>
                                )}
                            </div>
                        )}

                        {/* Narrative / Key Points */}
                        {narrativePoints.length > 1 ? (
                            <ul className="mt-4 space-y-2 text-sm text-white/75 leading-relaxed font-body">
                                {narrativePoints.map((point, pIdx) => (
                                    <li key={pIdx} className="flex items-start gap-2.5">
                                        <span
                                            aria-hidden="true"
                                            className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2"
                                        />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : narrativePoints.length === 1 ? (
                            <p className="mt-3.5 text-sm text-white/75 leading-relaxed font-body">
                                {narrativePoints[0]}
                            </p>
                        ) : null}
                    </div>

                    {/* Action Bar (Rendered only if actions exist) */}
                    {(hasMedia || credentialUrl || projectUrl) && (
                        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                            <div className="flex flex-wrap items-center gap-3">
                                {mediaItems.map((m, mIdx) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={(e) => onOpenPreview(mIdx, e.currentTarget)}
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/10 bg-secondary/70 text-white/80 hover:border-accent/50 hover:text-accent transition-colors"
                                    >
                                        {m.kind === "pdf" ? (
                                            <FileText size={12} aria-hidden="true" />
                                        ) : (
                                            <Eye size={12} aria-hidden="true" />
                                        )}
                                        <span>View {m.shortLabel}</span>
                                    </button>
                                ))}

                                {credentialUrl && (
                                    <a
                                        href={credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-accent hover:underline py-1"
                                    >
                                        <span>Verify Credential</span>
                                        <ExternalLink size={12} aria-hidden="true" />
                                    </a>
                                )}
                            </div>

                            {projectUrl && (
                                <a
                                    href={projectUrl}
                                    className="text-white/65 hover:text-accent transition-colors inline-flex items-center gap-1 py-1"
                                >
                                    <span>Related Project</span>
                                    <ArrowUpRight size={13} aria-hidden="true" />
                                </a>
                            )}
                        </div>
                    )}
                </div>

                {/* Adaptive Inline Documentation Preview (Rendered ONLY when media exists) */}
                {hasMedia && currentMedia && (
                    <div className="flex flex-col gap-2.5 w-full min-w-0">
                        {/* Switcher Tabs when both Certificate and Photo exist */}
                        {mediaItems.length > 1 && (
                            <div
                                role="tablist"
                                aria-label="Switch documentation preview"
                                className="flex items-center gap-1.5 self-start rounded-md border border-white/10 bg-secondary/80 p-1"
                            >
                                {mediaItems.map((m, idx) => {
                                    const isSelected = idx === safeIdx;
                                    return (
                                        <button
                                            key={m.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isSelected}
                                            onClick={() => setActiveMediaIdx(idx)}
                                            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                                                isSelected
                                                    ? "bg-accent/15 text-accent font-semibold"
                                                    : "text-white/60 hover:text-white"
                                            }`}
                                        >
                                            {m.shortLabel}
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        {currentMedia.kind === "image" && !currentFailed ? (
                            <button
                                type="button"
                                onClick={(e) => onOpenPreview(safeIdx, e.currentTarget)}
                                className="group relative w-full overflow-hidden rounded-lg border border-white/[0.1] bg-[#090a0f] hover:border-accent/50 transition-colors focus-visible:outline-accent text-left"
                                aria-label={`Enlarge ${currentMedia.label} for ${item.title}`}
                            >
                                <div className="flex items-center justify-center w-full max-h-[220px] sm:max-h-[240px] md:max-h-[230px] overflow-hidden">
                                    <img
                                        src={currentMedia.url}
                                        alt={`${item.title} — ${currentMedia.label}`}
                                        loading="lazy"
                                        onError={() =>
                                            setFailedUrls((prev) => ({
                                                ...prev,
                                                [currentMedia.url]: true,
                                            }))
                                        }
                                        className={
                                            currentMedia.fit === "contain"
                                                ? "w-full h-auto max-h-[220px] sm:max-h-[240px] md:max-h-[230px] object-contain p-2 transition-transform duration-200 group-hover:scale-[1.015]"
                                                : "w-full aspect-[4/3] max-h-[230px] object-cover object-[center_25%] transition-transform duration-200 group-hover:scale-[1.015]"
                                        }
                                    />
                                </div>
                                <div className="flex items-center justify-between px-3 py-2 border-t border-white/[0.07] bg-secondary/70 text-[11px] font-mono text-white/60 group-hover:text-accent transition-colors">
                                    <span className="inline-flex items-center gap-1.5 truncate">
                                        <ImageIcon size={12} aria-hidden="true" />
                                        <span className="truncate">{currentMedia.label}</span>
                                    </span>
                                    <span className="shrink-0">Expand</span>
                                </div>
                            </button>
                        ) : (
                            /* Compact Document / PDF Card when preview is PDF or fallback */
                            <div className="rounded-lg border border-white/[0.1] bg-secondary/70 p-4 flex flex-col justify-between gap-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-md border border-accent/30 bg-accent/10 text-accent flex items-center justify-center shrink-0">
                                        <FileText size={18} aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="font-mono text-[10px] uppercase tracking-wider text-accent block">
                                            {currentMedia.kind === "pdf" ? "PDF Document" : "Document File"}
                                        </span>
                                        <p className="text-xs sm:text-sm font-medium text-white mt-0.5 leading-snug">
                                            {currentMedia.label}
                                        </p>
                                        <p className="text-[11px] text-white/55 mt-1">
                                            Open in preview viewer or view original file directly.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.07]">
                                    {currentMedia.kind === "pdf" && (
                                        <button
                                            type="button"
                                            onClick={(e) => onOpenPreview(safeIdx, e.currentTarget)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-accent/40 bg-accent/15 text-accent hover:bg-accent/25 text-xs font-mono font-medium transition-colors"
                                        >
                                            <Eye size={13} aria-hidden="true" />
                                            <span>Preview PDF</span>
                                        </button>
                                    )}
                                    <a
                                        href={currentMedia.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 bg-primary/80 text-white/80 hover:border-accent hover:text-accent text-xs font-mono transition-colors"
                                    >
                                        <span>Open Document</span>
                                        <ExternalLink size={12} aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

function AchievementPreviewModal({ modalState, onClose, onSelectMedia }) {
    const { title, subtitle, mediaItems, activeIndex } = modalState;
    const activeItem = mediaItems[activeIndex] || mediaItems[0];
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        setImgError(false);
    }, [activeItem?.url]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-modal-title"
        >
            <div
                className="relative max-w-3xl w-full rounded-xl bg-secondary border border-white/[0.12] p-4 sm:p-6 max-h-[92vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Top Bar */}
                <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-3 mb-4 shrink-0">
                    <div className="min-w-0">
                        <span className="font-mono text-[11px] text-accent uppercase tracking-wider block">
                            {activeItem?.label || "Achievement Documentation"}
                        </span>
                        <h4
                            id="achievement-modal-title"
                            className="font-display font-semibold text-white text-sm sm:text-base mt-0.5 leading-snug"
                        >
                            {title}
                        </h4>
                        {subtitle && (
                            <p className="font-mono text-[11px] text-white/50 mt-0.5 truncate">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg border border-white/10 text-white/70 hover:text-white hover:border-white/25 transition-colors shrink-0"
                        aria-label="Close documentation preview"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Switcher when multiple media files exist */}
                {mediaItems.length > 1 && (
                    <div className="flex flex-wrap items-center gap-2 mb-3 shrink-0">
                        {mediaItems.map((m, idx) => {
                            const isSelected = idx === activeIndex;
                            return (
                                <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => onSelectMedia(idx)}
                                    className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                                        isSelected
                                            ? "border-accent/50 bg-accent/15 text-accent font-semibold"
                                            : "border-white/10 bg-primary/70 text-white/70 hover:text-white"
                                    }`}
                                >
                                    {m.label}
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Document / Image Viewport */}
                <div className="relative flex-1 min-h-[240px] w-full overflow-hidden rounded-lg bg-primary border border-white/[0.08] flex items-center justify-center">
                    {activeItem?.kind === "pdf" ? (
                        <div className="w-full h-[65vh] sm:h-[70vh] flex flex-col">
                            <iframe
                                src={activeItem.url}
                                title={`${title} — ${activeItem.label}`}
                                className="w-full flex-1 border-0 bg-white"
                            />
                        </div>
                    ) : activeItem?.kind === "image" && !imgError ? (
                        <img
                            src={activeItem.url}
                            alt={`${title} — ${activeItem.label}`}
                            onError={() => setImgError(true)}
                            className="max-h-[70vh] w-auto max-w-full object-contain"
                        />
                    ) : (
                        <div className="p-8 text-center space-y-3">
                            <FileText size={28} className="text-accent mx-auto" />
                            <p className="text-sm text-white/75">
                                Preview cannot be embedded directly on this device.
                            </p>
                            <a
                                href={activeItem?.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-accent bg-accent text-primary font-mono text-xs font-semibold"
                            >
                                <span>Open Original File</span>
                                <ExternalLink size={13} />
                            </a>
                        </div>
                    )}
                </div>

                {/* Modal Footer with External Open Option */}
                <div className="mt-4 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono shrink-0">
                    <span className="text-white/45">Press Esc or click outside to close</span>
                    {activeItem?.url && (
                        <a
                            href={activeItem.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-accent hover:underline"
                        >
                            <span>Open in New Tab</span>
                            <ExternalLink size={12} />
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
